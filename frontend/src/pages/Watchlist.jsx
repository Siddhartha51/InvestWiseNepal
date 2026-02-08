import React, { useState, useEffect, useContext } from "react";
import { apiToken, fetchStockData } from "../services/api";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";

const Watchlist = () => {
  const { backendUrl, token, userData } = useContext(AppContext);

  const [watchlist, setWatchlist] = useState([]);
  const [stockOptions, setStockOptions] = useState([]);
  const [filteredStocks, setFilteredStocks] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [selectedStock, setSelectedStock] = useState("");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const userId = userData?._id;

  useEffect(() => {
    if (userId) {
      fetchData();
    }
  }, [userId]);

  useEffect(() => {
    const results = stockOptions.filter((stock) =>
      stock.symbol.toLowerCase().includes(searchInput.toLowerCase())
    );
    setFilteredStocks(results);
  }, [searchInput, stockOptions]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/watchlist/get-watchlist`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
      });

      const data = await res.json();
      if (!data.success) {
        return toast.error(data.message);
      }

      const watchlistSymbols = data.stocks.map((s) => s.symbol);

      const tokenRes = await apiToken();
      const liveStocks = await fetchStockData(tokenRes);

      const filteredWatchlistData = liveStocks.filter((stock) =>
        watchlistSymbols.includes(stock.symbol)
      );

      setStockOptions(liveStocks);
      setWatchlist(filteredWatchlistData);
    } catch (error) {
      console.error(error);
      toast.error("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  const handleAddStock = async () => {
    if (!selectedStock) return toast.warning("Select a stock first!");

    const stockData = stockOptions.find(
      (stock) => stock.symbol === selectedStock
    );
    if (!stockData) return toast.error("Selected stock not found!");

    const payload = {
      userId: userId,
      stock: {
        symbol: stockData.symbol,
        sector: stockData.sector,
        ltp: stockData.latestTransactionPrice,
        volume: stockData.volume,
        turnover: stockData.turnover,
        pointChange: stockData.pointChange,
        percentageChange: stockData.percentageChange,
      },
    };

    try {
      const res = await fetch(`${backendUrl}/api/watchlist/add-watchlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        fetchData();
        setShowModal(false);
        setSearchInput("");
        setSelectedStock("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to add stock");
    }
  };

  const handleDeleteStock = async (symbol) => {
    const payload = { userId, symbol };

    try {
      const res = await fetch(`${backendUrl}/api/watchlist/remove-watchlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove stock");
    }
  };

  const getBadgeStyle = (value) => {
    if (value > 0) return "bg-green-400 text-white";
    if (value < 0) return "bg-red-400 text-white";
    return "bg-yellow-400 text-black";
  };

  return (
    <div className="p-4 text-gray-800">
      <div className="border rounded-lg p-6 bg-white shadow-sm">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-semibold text-primary">Watchlist</h2>
          <button
            onClick={() => setShowModal(true)}
            className="border px-4 py-2 rounded-lg text-primary border-primary cursor-pointer"
          >
            + Add Company
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left bg-white border rounded-lg shadow">
            <thead className="bg-primary-gradient text-white">
              <tr>
                <th className="p-3">Company</th>
                <th className="p-3">LTP</th>
                <th className="p-3">Volume</th>
                <th className="p-3">Turnover</th>
                <th className="p-3">PointChange</th>
                <th className="p-3">Percentage</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center p-4">
                    Loading...
                  </td>
                </tr>
              ) : watchlist.length > 0 ? (
                watchlist.map((stock) => (
                  <tr key={stock.symbol} className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium text-green-700">
                      {stock.symbol}
                    </td>
                    <td className="p-3">{stock.latestTransactionPrice}</td>
                    <td className="p-3">{stock.volume}</td>
                    <td className="p-3">{stock.turnover}</td>
                    <td className="p-3">{stock.pointChange}</td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full font-medium text-sm ${getBadgeStyle(
                          stock.percentageChange
                        )}`}
                      >
                        {stock.percentageChange > 0
                          ? `+${stock.percentageChange}%`
                          : `${stock.percentageChange}%`}
                      </span>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => handleDeleteStock(stock.symbol)}
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center p-4">
                    No stocks in watchlist.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-grey-500 bg-opacity-30 backdrop-blur-sm z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 relative">
            <h2 className="text-2xl font-semibold mb-4 text-green-700">
              Add Stock
            </h2>

            <input
              type="text"
              placeholder="Search stock symbol..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="border w-full p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
            />

            <ul className="border rounded-lg max-h-40 overflow-y-auto mb-4">
              {filteredStocks.length > 0 ? (
                filteredStocks
                  .sort((a, b) => a.symbol.localeCompare(b.symbol))
                  .map((stock) => (
                    <li
                      key={stock.symbol}
                      onClick={() => {
                        setSelectedStock(stock.symbol);
                        setSearchInput(stock.symbol);
                      }}
                      className={`p-3 cursor-pointer hover:bg-green-50 transition ${
                        selectedStock === stock.symbol ? "bg-green-100" : ""
                      }`}
                    >
                      {stock.symbol} - {stock.fullName}
                    </li>
                  ))
              ) : (
                <li className="p-3 text-gray-500">No matching stocks</li>
              )}
            </ul>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="border px-4 py-2 rounded-lg hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAddStock}
                disabled={!selectedStock}
                className={`px-4 py-2 rounded-lg transition ${
                  selectedStock
                    ? "bg-primary text-white"
                    : "bg-primary text-white cursor-not-allowed"
                }`}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Watchlist;
