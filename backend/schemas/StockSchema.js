const { Schema } = require("mongoose");

const StockSchema = new Schema({
  symbol: {
    type: String,
    required: true,
    uppercase: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  change: {
    type: String, // +1.2%, -0.5%
    required: true,
  },
});

module.exports = { StockSchema };
