import express from "express";
import { addTransaction, getPortfolio } from "../controllers/portfolioController.js";
import authUser from "../middlewares/authUser.js";

const portfolioRouter = express.Router();

portfolioRouter.post("/add-transaction", authUser, addTransaction);
portfolioRouter.post("/get-portfolio", authUser, getPortfolio);

export default portfolioRouter;
