const express = require("express");
const router = express.Router();

const { getAllHoldings } = require("../controllers/holdingsController");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/allHoldings", authMiddleware, getAllHoldings);

module.exports = router;
