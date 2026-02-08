import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import adminRouter from "./routes/adminRoute.js";
import mcqRouter from "./routes/mcqRoute.js";
import userRouter from "./routes/userRoute.js";
import watchlistRouter from "./routes/watchlistRoute.js";
import portfolioRouter from "./routes/portfolioRoute.js";
import aiRoutes from "./routes/aiRoutes.js";



//app config
const app = express();
const port = process.env.port || 4000;
connectDB();

//middlewares
app.use(express.json());
app.use(cors());

//api endpoints
app.use("/api/admin", adminRouter);
app.use("/api/mcq", mcqRouter);
app.use("/api/user", userRouter);
app.use("/api/watchlist", watchlistRouter);
app.use("/api/portfolio", portfolioRouter);
app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
  res.send("API WORKING");
});

app.listen(port, () => console.log("Server Started", port));
