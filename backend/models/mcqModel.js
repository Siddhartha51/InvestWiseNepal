import mongoose from "mongoose";

const mcqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctAnswer: { type: String, required: true },
  });

const mcqModel = mongoose.models.mcq || mongoose.model("mcq", mcqSchema);

export default mcqModel;
