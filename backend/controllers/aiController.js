import Recommendation from '../models/Recommendation.js';
import { spawn } from 'child_process';

export const runDailyPrediction = async (req, res) => {
  try {
    const python = spawn('python', ['./ml_models/predict_all.py']);

    let output = '';
    python.stdout.on('data', data => output += data.toString());
    python.stderr.on('data', err => {
      const errorMessage = err.toString();
      if (errorMessage.includes('Now predicting')) {
        console.log(errorMessage.trim());
      }
    });

    python.on('close', async () => {
      try {
        const cleanedOutput = output.substring(output.indexOf('['));
        const results = JSON.parse(cleanedOutput);

        if (!Array.isArray(results)) throw new Error('Invalid result structure');

        await Recommendation.insertMany(results);
        res.json({ success: true, message: `Saved ${results.length} recommendations.` });
      } catch (parseErr) {
        console.error("Error parsing Python output");
        res.status(500).json({ error: 'Prediction failed or invalid result' });
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Prediction failed' });
  }
};

export const getRecommendations = async (req, res) => {
  try {
    const { date } = req.query;

    let filter = {};
    if (date) {
      filter.date = date;
    }

    const data = await Recommendation.find(filter).sort({ date: -1, symbol: 1 }); 

    const categorized = {
      buy: data.filter(item => item.recommendation === 'Buy'),
      sell: data.filter(item => item.recommendation === 'Sell'),
      hold: data.filter(item => item.recommendation === 'Hold'),
      availableDates: [...new Set((await Recommendation.find().distinct('date')))].sort((a, b) => b.localeCompare(a)) 
    };

    res.json(categorized);
  } catch (err) {
    console.error("Error fetching recommendations:", err);
    res.status(500).json({ error: 'Could not fetch recommendations' });
  }
};