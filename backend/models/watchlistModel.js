import mongoose from "mongoose";

const watchListSchema = new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref:"user", required: true},
    stocks: [
        {
            symbol: { type: String, required: true },
            sector: {type: String, required: true}
        },
    ],
});

const watchListModel = mongoose.models.watchlist || mongoose.model("watchlist", watchListSchema);

export default watchListModel;
