const { PositionsModel } = require("../models/PositionsModel");

// 🔹 GET all positions (USER-WISE)
const getAllPositions = async (req, res) => {
  try {
    const userId = req.user.id; // logged-in user id

    const positions = await PositionsModel.find({ userId });

    res.json(positions);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch positions" });
  }
};

module.exports = { getAllPositions };

