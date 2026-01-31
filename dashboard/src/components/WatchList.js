import React, { useState, useEffect, useContext } from "react";
import axiosInstance from "../api/axiosInstance";
import GeneralContext from "./GeneralContext";

import { Tooltip, Grow } from "@mui/material";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { DoughnutChart } from "./DoughnoutChart";

const WatchList = () => {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const res = await axiosInstance.get("/stocks");
        setStocks(res.data);
      } catch (err) {
        console.error("Failed to load stocks", err);
      }
    };

    fetchStocks();
  }, []);

  // 🔍 SEARCH FILTER
  const filteredStocks = stocks.filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(search.toLowerCase()) ||
      stock.name.toLowerCase().includes(search.toLowerCase())
  );

  // 📊 GRAPH DATA
  const data = {
    labels: filteredStocks.map((s) => s.symbol),
    datasets: [
      {
        label: "Stock Price",
        data: filteredStocks.map((s) => s.price),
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

  return (
    <div className="watchlist-container">
      {/* SEARCH BAR */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search eg: INFY, TCS, RELIANCE"
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="counts">{filteredStocks.length} / 100</span>
      </div>

      {/* STOCK LIST */}
      <ul className="list">
        {filteredStocks.map((stock) => (
          <WatchListItem key={stock._id} stock={stock} />
        ))}
      </ul>

      <DoughnutChart data={data} />
    </div>
  );
};

export default WatchList;

/* ================= ITEM ================= */

const WatchListItem = ({ stock }) => {
  const [showActions, setShowActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="item">
        <p>{stock.symbol}</p>

        {/* ✅ FIXED CLASS NAME */}
        <div className="item-info">
          <span className="percent">{stock.change}</span>
          {stock.change?.startsWith("-") ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>

      {showActions && <WatchListActions stock={stock} />}
    </li>
  );
};

/* ================= ACTIONS ================= */

const WatchListActions = ({ stock }) => {
  const generalContext = useContext(GeneralContext);

  return (
    <span className="actions">
      <Tooltip title="Buy" arrow TransitionComponent={Grow}>
        <button
          className="buy"
          onClick={() => generalContext.openBuyWindow(stock)}
        >
          Buy
        </button>
      </Tooltip>

      <Tooltip title="Sell" arrow TransitionComponent={Grow}>
        <button className="sell">Sell</button>
      </Tooltip>

      <Tooltip title="Analytics" arrow TransitionComponent={Grow}>
        <button className="action">
          <BarChartOutlined />
        </button>
      </Tooltip>

      <Tooltip title="More" arrow TransitionComponent={Grow}>
        <button className="action">
          <MoreHoriz />
        </button>
      </Tooltip>
    </span>
  );
};
