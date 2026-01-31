const { StockModel } = require("../models/StockModel");

// GET all stocks (for watchlist)
const getAllStocks = async (req, res) => {
  try {
    const stocks = await StockModel.find({});
    res.json(stocks);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch stocks" });
  }
};

module.exports = { getAllStocks };
