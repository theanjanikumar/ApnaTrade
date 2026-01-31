import React, { useState } from "react";
import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

const GeneralContext = React.createContext(null);

export const GeneralContextProvider = ({ children }) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);

  // 🔑 auto refresh key
  const [holdingsRefreshKey, setHoldingsRefreshKey] = useState(0);

  // BUY
  const openBuyWindow = (stock) => {
    setSelectedStock(stock);
    setIsBuyWindowOpen(true);
  };

  const closeBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStock(null);
  };

  // SELL
  const openSellWindow = (stock) => {
    setSelectedStock(stock);
    setIsSellWindowOpen(true);
  };

  const closeSellWindow = () => {
    setIsSellWindowOpen(false);
    setSelectedStock(null);
  };

  // 🔥 call after BUY / SELL
  const refreshHoldings = () => {
    setHoldingsRefreshKey((prev) => prev + 1);
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow,
        closeBuyWindow,
        openSellWindow,
        closeSellWindow,
        refreshHoldings,
        holdingsRefreshKey,
      }}
    >
      {children}

      {isBuyWindowOpen && (
        <div className="modal-overlay">
          <BuyActionWindow
            stock={selectedStock}
            onClose={closeBuyWindow}
          />
        </div>
      )}

      {isSellWindowOpen && (
        <div className="modal-overlay">
          <SellActionWindow
            stock={selectedStock}
            onClose={closeSellWindow}
          />
        </div>
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
