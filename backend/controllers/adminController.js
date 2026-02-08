import mcqModel from "../models/mcqModel.js";
import jwt from "jsonwebtoken";

//Api for adding mcq
const addMcq = async (req, res) => {
  try {
    const { question, options, correctAnswer } = req.body;

    if (!question || !options || options.length !== 4 || !correctAnswer) {
      return res.json({
        success: false,
        message: "Please provide question, 4 options, and the correct answer.",
      });
    }

    const newMcq = new mcqModel({
      question,
      options,
      correctAnswer,
    });

    await newMcq.save();

    res.json({ success: true, message: "MCQ added successfully!" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//Api for admin login
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(email + password, process.env.JWT_SECRET);
      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: "Invalid Credentials" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//Api for getting all mcq questions list
const allMcq = async (req,res) => {
  try {
    const mcq = await mcqModel.find({})
    res.json({success:true,mcq})
  } catch (error) {
    console.log(error);
    res.json({success:false,message:error.message})
  }
}

export { addMcq, loginAdmin, allMcq };
