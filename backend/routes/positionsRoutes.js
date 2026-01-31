const express = require("express");
const router = express.Router();

const { getAllPositions } = require("../controllers/positionsController");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/allPositions", authMiddleware, getAllPositions);

module.exports = router;
