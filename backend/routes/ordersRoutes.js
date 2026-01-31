const express = require("express");
const router = express.Router();

const {
  getAllOrders,
  createOrder,
} = require("../controllers/ordersController");

const authMiddleware = require("../middlewares/authMiddleware");

router.get("/orders", authMiddleware, getAllOrders); // ✅ FIX
router.post("/newOrder", authMiddleware, createOrder);

module.exports = router;
