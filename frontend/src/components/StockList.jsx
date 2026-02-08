import React, { useState, useEffect } from "react";
import { apiToken, fetchStockData } from "../services/api";
import { toast } from "react-toastify";

const StockList = () => {
  const [allData, setAllData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const getStockData = async () => {
      try {
        const token = await apiToken();
        const stockData = await fetchStockData(token);
        setAllData(stockData);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };
    getStockData();
  }, []);

  const getChangeColor = (percentageChange) => {
    if (percentageChange > 0) return 'text-green-500';
    if (percentageChange < 0) return 'text-red-500';
    return 'text-yellow-500';
  };

  const filteredAndSortedData = allData
    .filter((stock) => {
      if (!stock.symbol) return false;

      const matchSearch = stock.symbol.toLowerCase().includes(search.toLowerCase());
      if (!matchSearch) return false;

      if (filter === "positive") return parseFloat(stock.percentageChange) > 0;
      if (filter === "negative") return parseFloat(stock.percentageChange) < 0;
      if (filter === "neutral") return parseFloat(stock.percentageChange) === 0;

      return true;
    })
    .sort((a, b) => a.symbol.localeCompare(b.symbol));

  const positiveCount = allData.filter(s => parseFloat(s.percentageChange) > 0).length;
  const negativeCount = allData.filter(s => parseFloat(s.percentageChange) < 0).length;
  const neutralCount = allData.filter(s => parseFloat(s.percentageChange) === 0).length;

  return (
    <div className="flex flex-col h-full">
      <div className="mb-2 flex justify-end">
        <input
          type="text"
          placeholder="Search stocks by symbol..."
          className="w-56 px-4 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>


      <div className="flex-1 overflow-y-auto pr-1">
        {loading ? (
          <p className="text-center text-gray-500">Loading stock data...</p>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredAndSortedData.length > 0 ? (
              filteredAndSortedData.map((stock, index) => {
                const changeColor = getChangeColor(stock.percentageChange);
                return (
                  <div key={index} className="p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold text-gray-700">{stock.symbol}</h3>
                      <span className={`text-sm font-medium px-2 py-1 rounded-full ${changeColor} bg-opacity-10 border ${changeColor} border-opacity-50`}>
                        {stock.percentageChange > 0
                          ? `+${stock.percentageChange}%`
                          : `${stock.percentageChange}%`}
                      </span>
                    </div>
                    <div className="text-sm text-gray-500 mb-1">
                      <strong>Sector:</strong> {stock.sector}
                    </div>
                    <div className="flex justify-between mt-2 text-sm">
                      <div>
                        <p><strong>Price:</strong> {stock.latestTransactionPrice}</p>
                        <p><strong>Volume:</strong> {stock.volume}</p>
                      </div>
                      <div className="text-right">
                        <p><strong>Change:</strong> {stock.pointChange}</p>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-center text-gray-500">No stock data found.</p>
            )}
          </div>
        )}
      </div>
      <div className="mt-4 flex justify-around">
        <button
          onClick={() => setFilter("positive")}
          className="bg-green-100 text-green-700 px-4 py-2 rounded shadow-sm font-medium"
        >
          Positive<br />{positiveCount}
        </button>
        <button
          onClick={() => setFilter("negative")}
          className="bg-red-100 text-red-700 px-4 py-2 rounded shadow-sm font-medium"
        >
          Negative<br />{negativeCount}
        </button>
        <button
          onClick={() => setFilter("neutral")}
          className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded shadow-sm font-medium"
        >
          Neutral<br />{neutralCount}
        </button>
      </div>
    </div>
  );
};

export default StockList;
