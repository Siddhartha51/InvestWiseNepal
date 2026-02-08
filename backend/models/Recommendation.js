import mongoose from 'mongoose';

const recommendationSchema = new mongoose.Schema({
  symbol: String,
  recommendation: String, // Buy, Sell, Hold
  date: String,
});

export default mongoose.model('Recommendation', recommendationSchema);
