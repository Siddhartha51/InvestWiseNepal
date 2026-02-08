import express from "express";
import {  allMcq, loginAdmin } from "../controllers/adminController.js";
import {addMcq, mcqList, deleteMcq} from "../controllers/mcqController.js"
import authAdmin from "../middlewares/authAdmin.js";

const adminRouter = express.Router();

adminRouter.post("/add-mcq", authAdmin, addMcq);
adminRouter.post("/login", loginAdmin);
adminRouter.post("/all-mcq", authAdmin, allMcq);
adminRouter.post("/delete-mcq", authAdmin, deleteMcq);

export default adminRouter;
