import mcqModel from "../models/mcqModel.js";

// Api for Adding MCQ
const addMcq = async (req, res) => {
  try {
    const { question, options, correctAnswer } = req.body;

    if (!question || !options || options.length !== 4 || !correctAnswer) {
      return res.json({ success: false, message: "Please provide a question, 4 options, and the correct answer." });
    }

    const newMcq = new mcqModel({ question, options, correctAnswer });
    await newMcq.save();

    res.json({ success: true, message: "MCQ added successfully!" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Api for Getting all MCQs
const mcqList = async (req, res) => {
  try {
    const mcqs = await mcqModel.find({});
    res.json({ success: true, mcq: mcqs });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Api for Deleting MCQ
const deleteMcq = async (req, res) => {
  try {
    const { mcqId } = req.body;

    if (!mcqId) {
      return res.json({ success: false, message: "MCQ ID missing." });
    }

    await mcqModel.findByIdAndDelete(mcqId);

    res.json({ success: true, message: "MCQ deleted successfully." });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addMcq, mcqList, deleteMcq };
