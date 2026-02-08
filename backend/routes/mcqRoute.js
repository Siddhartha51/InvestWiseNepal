import express from "express";
import { addMcq, mcqList, deleteMcq } from "../controllers/mcqController.js";
import authAdmin from "../middlewares/authAdmin.js";


const mcqRouter = express.Router();

mcqRouter.post("/add-mcq", authAdmin, addMcq);

mcqRouter.get('/list',mcqList)

mcqRouter.post("/delete-mcq", authAdmin, deleteMcq);

export default mcqRouter;
