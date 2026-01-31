import React, { useState, useEffect, useContext } from "react";
import axiosInstance from "../api/axiosInstance";
import { VerticalGraph } from "./VerticalGraph";
import GeneralContext from "./GeneralContext";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);

  const { holdingsRefreshKey, openSellWindow } = useContext(GeneralContext);

  /* ================= FETCH HOLDINGS ================= */
  useEffect(() => {
    axiosInstance
      .get("/allHoldings")
      .then((res) => {
        setAllHoldings(res.data);
      })
      .catch((err) => {
        console.error("Holdings error:", err);
      });
  }, [holdingsRefreshKey]);

  /* ================= GRAPH ================= */
  const labels = allHoldings.map((s) => s.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((s) => s.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)", // soft red
          "rgba(54, 162, 235, 0.5)", // blue
          "rgba(160, 241, 140, 0.5)", // light green
          "rgba(255, 206, 86, 0.5)", // yellow
          "rgba(153, 102, 255, 0.5)", // purple
        ],
      },
    ],
  };

  /* ================= CALCULATIONS ================= */
  const totalInvestment = allHoldings.reduce(
    (sum, s) => sum + s.avg * s.qty,
    0
  );

  const currentValue = allHoldings.reduce((sum, s) => sum + s.price * s.qty, 0);

  const pnl = currentValue - totalInvestment;
  const pnlPercent =
    totalInvestment > 0 ? ((pnl / totalInvestment) * 100).toFixed(2) : "0.00";

  const pnlClass = pnl >= 0 ? "profit" : "loss";

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty</th>
              <th>Avg</th>
              <th>LTP</th>
              <th>Value</th>
              <th>P&amp;L</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {allHoldings.map((s, i) => {
              const value = s.price * s.qty;
              const rowPnl = value - s.avg * s.qty;
              const rowClass = rowPnl >= 0 ? "profit" : "loss";

              return (
                <tr key={i}>
                  <td>{s.name}</td>
                  <td>{s.qty}</td>
                  <td>{s.avg.toFixed(2)}</td>
                  <td>{s.price.toFixed(2)}</td>
                  <td>{value.toFixed(2)}</td>
                  <td className={rowClass}>{rowPnl.toFixed(2)}</td>

                  <td>
                    <button
                      className="sell-btn"
                      onClick={() => openSellWindow(s)}
                    >
                      SELL
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{totalInvestment.toFixed(2)}</h5>
          <p>Investment</p>
        </div>

        <div className="col">
          <h5>{currentValue.toFixed(2)}</h5>
          <p>Current</p>
        </div>

        <div className="col">
          <h5 className={pnlClass}>
            {pnl.toFixed(2)} ({pnlPercent}%)
          </h5>
          <p>P&amp;L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
