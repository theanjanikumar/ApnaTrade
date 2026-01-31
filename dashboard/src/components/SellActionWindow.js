import React, { useState, useContext } from "react";
import axiosInstance from "../api/axiosInstance";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const SellActionWindow = ({ stock, onClose }) => {
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);

  const { refreshHoldings } = useContext(GeneralContext);

  if (!stock) return null;

  const total = qty * stock.price;

  const handleSell = async () => {
    try {
      if (qty > stock.qty) {
        alert("Not enough quantity to sell ❌");
        return;
      }

      setLoading(true);

      await axiosInstance.post("/newOrder", {
        name: stock.name || stock.symbol,
        qty,
        price: stock.price,
        mode: "SELL",
      });

      // 🔥 AUTO REFRESH HOLDINGS
      refreshHoldings();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Sell failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="buy-window">
      <h3>Sell {stock.name || stock.symbol}</h3>

      <div className="bw-row">
        <span>Available Qty</span>
        <span>{stock.qty}</span>
      </div>

      <div className="bw-row">
        <span>Price</span>
        <span>₹ {stock.price}</span>
      </div>

      <div className="bw-row">
        <span>Quantity</span>
        <input
          type="number"
          min="1"
          max={stock.qty}
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
        />
      </div>

      <div className="bw-row">
        <span>Total</span>
        <span>₹ {total}</span>
      </div>

      <div className="bw-actions">
        <button onClick={handleSell} disabled={loading}>
          {loading ? "Selling..." : "Sell"}
        </button>

        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default SellActionWindow;
