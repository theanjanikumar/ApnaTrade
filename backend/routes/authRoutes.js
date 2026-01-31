const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
  register,
  login,
  logout,
  getMe,
  changePassword,
} = require("../controllers/authController");

// AUTH
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// PROFILE
router.get("/me", authMiddleware, getMe);

// CHANGE PASSWORD
router.put("/change-password", authMiddleware, changePassword);

module.exports = router;
