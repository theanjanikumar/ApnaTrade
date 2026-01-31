// app.get("/addPositions", async (req, res) => {
//   let tempPositions = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//   ];

//   tempPositions.forEach((item) => {
//     let newPosition = new PositionsModel({
//       product: item.product,
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//       isLoss: item.isLoss,
//     });
//     newPosition.save();
//   });
//   res.send("Done!");
// });

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const holdingsRoutes = require("./routes/holdingsRoutes");
const positionsRoutes = require("./routes/positionsRoutes");
const ordersRoutes = require("./routes/ordersRoutes");
const stocksRoutes = require("./routes/stocksRoutes");

const app = express();

/* -------------------- MIDDLEWARES -------------------- */

// ✅ CORS (REQUIRED for cookie-based auth)
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);

// ✅ Parse JSON body
app.use(express.json());

// ✅ Cookie parser (MUST be before routes)
app.use(cookieParser());

/* -------------------- DATABASE -------------------- */

connectDB(process.env.MONGO_URL);

/* -------------------- ROUTES -------------------- */

// 🔐 Auth routes (login, register, profile, change-password, logout)
app.use("/api/auth", authRoutes);

// Other application routes
app.use("/", stocksRoutes);
app.use("/", holdingsRoutes);
app.use("/", positionsRoutes);
app.use("/", ordersRoutes);

/* -------------------- SERVER -------------------- */

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
