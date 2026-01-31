import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL"); // ALL | BUY | SELL

  useEffect(() => {
    axiosInstance
      .get("/orders")
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => {
        console.error("Orders fetch error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredOrders =
    filter === "ALL"
      ? orders
      : orders.filter((o) => o.mode === filter);

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading orders...</p>;
  }

  if (filteredOrders.length === 0) {
    return (
      <div style={{ padding: "20px" }}>
        <p>No orders found</p>
      </div>
    );
  }

  return (
    <div className="orders" style={{ padding: "20px" }}>
      <h3>Orders</h3>

      {/* ===== FILTER BUTTONS ===== */}
      <div style={{ marginBottom: "15px" }}>
        <button
          onClick={() => setFilter("ALL")}
          className={filter === "ALL" ? "filter-active" : "filter-btn"}
        >
          ALL
        </button>

        <button
          onClick={() => setFilter("BUY")}
          className={filter === "BUY" ? "filter-active" : "filter-btn"}
        >
          BUY
        </button>

        <button
          onClick={() => setFilter("SELL")}
          className={filter === "SELL" ? "filter-active" : "filter-btn"}
        >
          SELL
        </button>
      </div>

      {/* ===== ORDERS TABLE ===== */}
      <table className="order-table">
        <thead>
          <tr>
            <th>Instrument</th>
            <th>Type</th>
            <th>Qty</th>
            <th>Price</th>
            <th>P&amp;L</th>
          </tr>
        </thead>

        <tbody>
          {filteredOrders.map((o, i) => (
            <tr key={i}>
              <td>{o.name}</td>
              <td>{o.mode}</td>
              <td>{o.qty}</td>
              <td>{o.price}</td>
              <td className={o.pnl >= 0 ? "profit" : "loss"}>
                {o.mode === "SELL" ? o.pnl.toFixed(2) : "--"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
