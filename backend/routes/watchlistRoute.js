import express from "express";
import { getUser, addStock, removeStock } from "../controllers/watchlistController.js";
import authUser from "../middlewares/authUser.js";

const watchlistRouter = express.Router();

watchlistRouter.get("/get-watchlist", authUser, getUser);
watchlistRouter.post("/add-watchlist", authUser, addStock);
watchlistRouter.post("/remove-watchlist", authUser, removeStock);

export default watchlistRouter;
