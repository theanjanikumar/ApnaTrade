import React, { useEffect, useState } from "react";
import axios from "../api/axiosInstance";

const Summary = () => {
  const [user, setUser] = useState(null);
  const [holdings, setHoldings] = useState([]);

  /* ================= FETCH USER ================= */
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("/api/auth/me");
        setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch user");
      }
    };

    fetchUser();
  }, []);

  /* ================= FETCH HOLDINGS ================= */
  useEffect(() => {
    const fetchHoldings = async () => {
      try {
        const res = await axios.get("/allHoldings");
        setHoldings(res.data);
      } catch (err) {
        console.error("Failed to fetch holdings");
      }
    };

    fetchHoldings();
  }, []);

  /* ================= CALCULATIONS ================= */
  const investment = holdings.reduce(
    (sum, h) => sum + h.avg * h.qty,
    0
  );

  const currentValue = holdings.reduce(
    (sum, h) => sum + h.price * h.qty,
    0
  );

  const pnl = currentValue - investment;

  const pnlPercent =
    investment > 0
      ? ((pnl / investment) * 100).toFixed(2)
      : "0.00";

  const pnlClass = pnl >= 0 ? "profit" : "loss";

  return (
    <>
      {/* USER GREETING */}
      <div className="username">
        <h6>Hi, {user?.fullname || user?.email || "User"}!</h6>
        <hr className="divider" />
      </div>

      {/* PORTFOLIO OVERVIEW */}
      <div className="portfolio-summary">
        <div className="summary-card">
          <h3>₹ {investment.toFixed(2)}</h3>
          <p>Investment</p>
        </div>

        <div className="summary-card">
          <h3>₹ {currentValue.toFixed(2)}</h3>
          <p>Current Value</p>
        </div>

        <div className="summary-card">
          <h3 className={pnlClass}>
            ₹ {pnl.toFixed(2)} ({pnlPercent}%)
          </h3>
          <p>P&amp;L</p>
        </div>
      </div>
    </>
  );
};

export default Summary;
