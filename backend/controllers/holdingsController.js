const { HoldingsModel } = require("../models/HoldingsModel");

const getAllHoldings = async (req, res) => {
  const holdings = await HoldingsModel.find({
    userId: req.user.id,
  });

  res.json(holdings);
};

module.exports = { getAllHoldings };
