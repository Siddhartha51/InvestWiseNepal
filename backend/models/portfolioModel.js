import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
  symbol: { type: String, required: true },
  quantity: { type: Number, required: true },
  buyPrice: { type: Number, required: true },
});

const portfolioModel =
  mongoose.models.portfolio || mongoose.model("portfolio", portfolioSchema);

export default portfolioModel;
