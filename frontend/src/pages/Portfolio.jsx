import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { fetchStockData, apiToken } from "../services/api";
import { toast } from "react-toastify";

const Portfolio = () => {
  const { backendUrl, token, userData } = useContext(AppContext);

  const [portfolio, setPortfolio] = useState([]);
  const [stockOptions, setStockOptions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [transaction, setTransaction] = useState({
    symbol: "",
    quantity: "",
    price: "",
    type: "buy",
  });

  const [searchInput, setSearchInput] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const userId = userData?._id;

  useEffect(() => {
    if (userId) {
      loadPortfolio();
      loadStockOptions();
    }
  }, [userId]);

  const loadPortfolio = async () => {
    try {
      const res = await fetch(`${backendUrl}/api/portfolio/get-portfolio`, {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ userId }),
      });

      const data = await res.json();
      if (!data.success) return toast.error(data.message);

      const backendPortfolio = data.portfolio;
      const tokenRes = await apiToken();
      const liveStocks = await fetchStockData(tokenRes);

      const merged = backendPortfolio.map((item) => {
        const live = liveStocks.find((s) => s.symbol === item.symbol);
        return {
          ...item,
          ltp: live ? live.latestTransactionPrice : item.buyPrice,
        };
      });

      setPortfolio(merged);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const loadStockOptions = async () => {
    try {
      const tokenRes = await apiToken();
      const stocks = await fetchStockData(tokenRes);
      setStockOptions(stocks);
    } catch (error) {
      console.error("Stock Fetch Error:", error);
      toast.error("Stock data error");
    }
    
  };

  const handleTransactionChange = (field, value) => {
    setTransaction((prev) => ({ ...prev, [field]: value }));
  };

  const handleTransactionSubmit = async (e) => {
    e.preventDefault();

    const { symbol, quantity, price, type } = transaction;
    if (!symbol || !quantity || !price) return toast.warning("Fill all fields");

    try {
      const res = await fetch(`${backendUrl}/api/portfolio/add-transaction`, {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ userId, symbol, quantity, price, type }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        loadPortfolio();
        setShowModal(false);
        setTransaction({ symbol: "", quantity: "", price: "", type: "buy" });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const filteredStockOptions = stockOptions
    .filter((stock) =>
      stock.symbol.toLowerCase().includes(searchInput.toLowerCase())
    )
    .sort((a, b) => a.symbol.localeCompare(b.symbol));

  const calculatePortfolioMetrics = () => {
    const totalInvestment = portfolio.reduce(
      (acc, item) => acc + item.buyPrice * item.quantity,
      0
    );
    const netWorth = portfolio.reduce(
      (acc, item) => acc + item.ltp * item.quantity,
      0
    );
    const overallGain = netWorth - totalInvestment;
    const overallPercentage = totalInvestment
      ? ((overallGain / totalInvestment) * 100).toFixed(2)
      : 0;

    return { totalInvestment, netWorth, overallGain, overallPercentage };
  };

  const { totalInvestment, netWorth, overallGain, overallPercentage } =
    calculatePortfolioMetrics();

  return (
    <div className="p-6 text-gray-800">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-lg shadow p-5 text-center border hover:shadow-lg transition">
          <p className="font-semibold text-gray-500 mb-2">
            Portfolio Value (NPR)
          </p>
          <p className="text-2xl font-bold text-green-600">
            {netWorth.toFixed(2)}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-5 text-center border hover:shadow-lg transition">
          <p className="font-semibold text-gray-500 mb-2">
            Current Investment (NPR)
          </p>
          <p className="text-2xl font-bold text-green-600">
            {totalInvestment.toFixed(2)}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-5 text-center border hover:shadow-lg transition">
          <p className="font-semibold text-gray-500 mb-2">Overall Gain</p>
          <p
            className={`text-2xl font-bold ${
              overallGain >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {overallPercentage}% <br /> NPR {overallGain.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="flex justify-end mb-6">
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 border border-primary text-primary px-6 py-2 rounded-lg cursor-pointer"
        >
          + Add Transaction
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow border">
          <thead className="bg-primary-gradient text-white">
            <tr>
              <th className="p-3 text-left">S.N</th>
              <th className="p-3 text-left">Company</th>
              <th className="p-3 text-right">LTP</th>
              <th className="p-3 text-right">Purchase Price</th>
              <th className="p-3 text-right">Quantity</th>
              <th className="p-3 text-right">Percentage</th>
              <th className="p-3 text-right">Profit/Loss</th>
              <th className="p-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {portfolio.map((item, index) => {
              const profitLoss = (item.ltp - item.buyPrice) * item.quantity;
              const percentage = item.buyPrice
                ? (((item.ltp - item.buyPrice) / item.buyPrice) * 100).toFixed(
                    2
                  )
                : 0;

              return (
                <tr key={item.symbol} className="border-t hover:bg-gray-50">
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3 font-medium">{item.symbol}</td>
                  <td className="p-3 text-right">{item.ltp .toFixed(2)}</td>
                  <td className="p-3 text-right">{item.buyPrice .toFixed(2)}</td>
                  <td className="p-3 text-right">{item.quantity}</td>
                  <td
                    className={`p-3 text-right ${
                      percentage > 0
                        ? "text-green-600"
                        : percentage < 0
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {percentage}%
                  </td>
                  <td
                    className={`p-3 text-right ${
                      profitLoss > 0
                        ? "text-green-600"
                        : profitLoss < 0
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {profitLoss > 0 ? "+" : ""}
                    {profitLoss.toFixed(2)}
                  </td>
                  <td className="p-3 text-right">
                    Rs {(item.ltp * item.quantity).toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-grey-500 bg-opacity-30 backdrop-blur-sm z-50">
          <div className="bg-white p-8 rounded-xl shadow-lg w-96 relative">
            <h2 className="text-2xl font-bold mb-6 text-primary">
              Add Transaction
            </h2>

            <div className="flex flex-col gap-4">
              <div className="relative">
                <div
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="border px-4 py-3 rounded cursor-pointer flex justify-between items-center"
                >
                  {transaction.symbol || "Select Company"}
                  <span className="ml-2 text-gray-400">▼</span>
                </div>

                {showDropdown && (
                  <div className="absolute z-10 bg-white border rounded w-full mt-1 shadow-lg">
                    <input
                      type="text"
                      placeholder="Search company..."
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      className="p-3 w-full border-b focus:outline-none"
                    />

                    <ul className="max-h-40 overflow-y-auto">
                      {filteredStockOptions.length > 0 ? (
                        filteredStockOptions.map((stock) => (
                          <li
                            key={stock.symbol}
                            onClick={() => {
                              handleTransactionChange("symbol", stock.symbol);
                              setShowDropdown(false);
                              setSearchInput("");
                            }}
                            className={`p-3 cursor-pointer hover:bg-green-50 ${
                              transaction.symbol === stock.symbol
                                ? "bg-green-100"
                                : ""
                            }`}
                          >
                            {stock.symbol} - {stock.fullName || "N/A"}
                          </li>
                        ))
                      ) : (
                        <li className="p-3 text-gray-500">
                          No matching stocks
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>

              <select
                value={transaction.type}
                onChange={(e) =>
                  handleTransactionChange("type", e.target.value)
                }
                className="border px-4 py-3 rounded focus:outline-green-400"
              >
                <option value="buy">Buy</option>
                <option value="sell">Sell</option>
              </select>

              <input
                type="number"
                placeholder="Quantity"
                value={transaction.quantity}
                onChange={(e) =>
                  handleTransactionChange("quantity", e.target.value)
                }
                className="border px-4 py-3 rounded focus:outline-green-400"
              />

              <input
                type="number"
                placeholder={
                  transaction.type === "buy" ? "Buy Price" : "Sell Price"
                }
                value={transaction.price}
                onChange={(e) =>
                  handleTransactionChange("price", e.target.value)
                }
                className="border px-4 py-3 rounded focus:outline-green-400"
              />

              <input
                type="date"
                className="border px-4 py-3 rounded focus:outline-green-400"
              />

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="border px-5 py-2 rounded hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTransactionSubmit}
                  className="bg-primary text-white px-5 py-2 rounded hover:bg-green-700 transition"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
