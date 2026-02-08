import express from 'express';
import { runDailyPrediction, getRecommendations } from '../controllers/aiController.js';

const router = express.Router();

router.post('/predict', runDailyPrediction);

router.get('/recommendations', getRecommendations);

export default router;
