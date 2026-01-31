import React, { useState, useContext } from "react";
import axiosInstance from "../api/axiosInstance";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ stock, onClose }) => {
  // ✅ hooks always top level
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);

  const { refreshHoldings } = useContext(GeneralContext);

  if (!stock) return null;

  const total = qty * stock.price;

  const handleBuy = async () => {
    try {
      setLoading(true);

      await axiosInstance.post("/newOrder", {
        name: stock.symbol,
        qty,
        price: stock.price,
        mode: "BUY",
      });

      // 🔥 AUTO REFRESH HOLDINGS
      refreshHoldings();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Buy failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="buy-window">
      <h3>Buy {stock.symbol}</h3>

      <div className="bw-row">
        <span>Price</span>
        <span>₹ {stock.price}</span>
      </div>

      <div className="bw-row">
        <span>Quantity</span>
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
        />
      </div>

      <div className="bw-row">
        <span>Total</span>
        <span>₹ {total}</span>
      </div>

      <div className="bw-actions">
        <button onClick={handleBuy} disabled={loading}>
          {loading ? "Buying..." : "Buy"}
        </button>

        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default BuyActionWindow;
