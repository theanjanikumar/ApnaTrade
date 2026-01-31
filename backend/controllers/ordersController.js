const { OrdersModel } = require("../models/OrdersModel");
const { HoldingsModel } = require("../models/HoldingsModel");

/* ================= GET ORDERS ================= */
const getAllOrders = async (req, res) => {
  try {
    const orders = await OrdersModel
      .find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

/* ================= BUY / SELL ================= */
const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, qty, price, mode } = req.body;

    /* ================= BUY ================= */
    if (mode === "BUY") {
      // create order
      await OrdersModel.create({
        userId,
        name,
        qty,
        price,
        mode,
        pnl: 0,
      });

      const holding = await HoldingsModel.findOne({ userId, name });

      if (holding) {
        const totalQty = holding.qty + qty;
        const totalCost =
          holding.avg * holding.qty + price * qty;

        holding.qty = totalQty;
        holding.avg = totalCost / totalQty;
        holding.price = price;
        await holding.save();
      } else {
        await HoldingsModel.create({
          userId,
          name,
          qty,
          avg: price,
          price,
          net: "0%",
          day: "0%",
        });
      }

      return res.json({ message: "Buy order placed" });
    }

    /* ================= SELL ================= */
    if (mode === "SELL") {
      const holding = await HoldingsModel.findOne({ userId, name });

      if (!holding) {
        return res
          .status(400)
          .json({ message: "Holding not found" });
      }

      if (qty > holding.qty) {
        return res
          .status(400)
          .json({ message: "Not enough quantity to sell" });
      }

      // 🔥 REALIZED P&L
      const pnl = (price - holding.avg) * qty;

      // create SELL order with pnl
      await OrdersModel.create({
        userId,
        name,
        qty,
        price,
        mode,
        pnl,
      });

      holding.qty -= qty;

      if (holding.qty === 0) {
        await HoldingsModel.deleteOne({ _id: holding._id });
      } else {
        await holding.save();
      }

      return res.json({ message: "Sell order placed" });
    }

    return res
      .status(400)
      .json({ message: "Invalid order type" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Order failed" });
  }
};

module.exports = { getAllOrders, createOrder };
