import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { apiToken, fetchHistoicalData } from '../services/api';

const Chart = () => {
  const [chartData, setChartData] = useState([]);
  const [symbol, setSymbol] = useState('NABIL');
  const [searchSymbol, setSearchSymbol] = useState('NABIL');
  const [loading, setLoading] = useState(false);

  const fetchChartData = async (symbol) => {
    try {
      setLoading(true);
      const token = await apiToken();
      const allStockData = await fetchHistoicalData(token, symbol);
      const filteredData = allStockData.filter(d => d.symbol === symbol);
      const formatted = filteredData
        .filter(d => d.high && d.low && d.closingPrice)
        .map(d => ({
          x: new Date(d.date),
          y: [d.open, d.high, d.low, d.closingPrice],
        }))
        .reverse();
      setChartData(formatted);
    } catch (err) {
      console.error('Data fetch error:', err);
      setChartData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChartData(symbol);
  }, [symbol]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSymbol(searchSymbol);
  };

  return (
    <div className="mx-auto px-4">
      <form onSubmit={handleSearch} className="flex justify-end items-center">
        <input
          type="text"
          value={searchSymbol}
          onChange={(e) => setSearchSymbol(e.target.value.toUpperCase())}
          placeholder="Symbol"
          className="w-36 px-3 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>
      {loading ? (
        <p className="text-center text-gray-500">Loading chart...</p>
      ) : (
        <ReactApexChart
          options={{
            chart: {
              type: 'candlestick',
              height: 350,
              animations: { enabled: false },
              toolbar: { show: true },
              zoom: { enabled: true },
            },
            title: { text: `${symbol} Stock Price`, align: 'left' },
            xaxis: { type: 'datetime' },
            yaxis: { tooltip: { enabled: true } },
          }}
          series={[{ data: chartData }]} type="candlestick" height={595}
        />
      )}
    </div>
  );
};

export default Chart;
