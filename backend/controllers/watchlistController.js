import watchListModel from "../models/watchlistModel.js";

// Api for Geting user watchlist
const getUser = async (req, res) => {
    try {
        const {userId} = req.body;

        const watchlist = await watchListModel.findOne({userId});

        res.json({success: true, stocks: watchlist ? watchlist.stocks : []});

    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message});
        
    }
}


//Api for Adding stock to watchlist
const addStock = async (req, res) => {
    try {
        const {userId, stock} = req.body;
        if (!userId || !stock || !stock.symbol) {
            return res.json({success: false, message: "Misssing stock data"});
        }

        let watchlist = await watchListModel.findOne({userId});

        if (!watchlist) {
            watchlist = new watchListModel({userId, stocks: [] });
        }

        const alreadyExists = watchlist.stocks.find(
            (s) => s.symbol === stock.symbol
        );
        
        if(alreadyExists) {
            return res.json({success: false, message: "Stock already in watchlist"});
        }

        watchlist.stocks.push(stock);

        await watchlist.save();

        res.json({success: true, message: "Stock added to watchlist"});
    } catch (error) {
        console.log(error);
        res.json({success: false, message:error.message});
        
    }
}

//Api to Remove stock from watchlist
const removeStock = async (req, res) => {
    try {
        const {userId, symbol} = req.body;

        if (!userId || !symbol) {
            return res.json({success: false, message:"Missing details"});
        }

        const watchlist = await watchListModel.findOne({userId});

        if (!watchlist) {
            return res.json({success: false, message:"Watchlist not found"});
        }

        watchlist.stocks = watchlist.stocks.filter((s) => s.symbol !== symbol);

        await watchlist.save();

        res.json({success:true, message:"Stock removed from watchlist"});
    } catch (error) {
        res.json({success:false, message:error.message});
    }
}

export {getUser, addStock, removeStock}