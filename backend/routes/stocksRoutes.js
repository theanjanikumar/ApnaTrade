const express = require("express");
const router = express.Router();

const { getAllStocks } = require("../controllers/stocksController");

// Watchlist stocks (common for all users)
router.get("/stocks", getAllStocks);

module.exports = router;
