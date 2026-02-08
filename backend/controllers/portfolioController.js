import portfolioModel from "../models/portfolioModel.js";

//Api for adding transaction in portfolio
const addTransaction = async (req, res) => {
  try {
    const { userId, symbol, quantity, price, type } = req.body;

    if (!userId || !symbol || !quantity || !price || !type) {
      return res.json({ success: false, message: "Missing details" });
    }

    let portfolio = await portfolioModel.findOne({ userId, symbol });

    if (type === "buy") {
      const sebonRate = 0.0036;   
      const brokerRate = 0.0033;  
      const dpCharge = 25;       

      const baseAmount = price * quantity;
      const sebon = baseAmount * sebonRate;
      const broker = baseAmount * brokerRate;
      const total = baseAmount + sebon + broker + dpCharge;

      const finalPricePerShare = total / quantity;
      if (portfolio) {
        const totalQty = portfolio.quantity + parseInt(quantity);
        const newAvgPrice =
          (portfolio.buyPrice * portfolio.quantity + finalPricePerShare * quantity) / totalQty;

        portfolio.quantity = totalQty;
        portfolio.buyPrice = newAvgPrice;
        await portfolio.save();
      } else {
        const newStock = new portfolioModel({
          userId,
          symbol,
          quantity,
          buyPrice: finalPricePerShare,
        });
        await newStock.save();
      }
    } else if (type === "sell") {
      if (!portfolio || portfolio.quantity < quantity) {
        return res.json({ success: false, message: "Not enough quantity to sell" });
      }

      portfolio.quantity -= quantity;
      if (portfolio.quantity === 0) {
        await portfolioModel.findByIdAndDelete(portfolio._id);
      } else {
        await portfolio.save();
      }
    }

    res.json({ success: true, message: `Transaction ${type} successful!` });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//Api for getting user portfolio
const getPortfolio = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.json({ success: false, message: "Missing userId" });
    }

    const portfolio = await portfolioModel.find({ userId });

    res.json({ success: true, portfolio });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addTransaction, getPortfolio };