import React, { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { apiToken } from '../services/api';

const Minichart = () => {
  const [chartData, setChartData] = useState([]);
  const [symbol, setSymbol] = useState('NABIL');
  const [searchSymbol, setSearchSymbol] = useState('NABIL');
  const [loading, setLoading] = useState(false);

  const fetchChartData = async (symbol) => {
    try {
      setLoading(true);
      const token = await apiToken();
      let page = 0;
      let allStockData = [];
      let hasMore = true;

      while (hasMore) {
        const res = await fetch(`https://dataapi.smtmcapital.com.np/smtm/historical/stock-data?symbol=${symbol}&page=${page}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const json = await res.json();
        const pageData = json.data || [];
        if (pageData.length === 0) break;
        allStockData = [...allStockData, ...pageData];
        page++;
      }

      const formatted = allStockData
        .filter(d => d.symbol === symbol && d.closingPrice)
        .map(d => ({
          x: new Date(d.date),
          y: d.closingPrice,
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

  const series = [
    { name: symbol, data: chartData }
  ];

  const options = {
    chart: {
      type: 'line',
      zoom: { enabled: true },
      toolbar: { show: true },
    },
    xaxis: {
      type: 'datetime',
    },
    yaxis: {},
    tooltip: {
      x: { format: 'dd MMM yyyy' },
      y: {
        formatter: (val) => ` ${val.toFixed(2)}`,
      },
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    colors: ['#16a34a'],
    title: {
      text: `${symbol} - Line Chart`,
      align: 'left',
    },
  };

  return (
    <div className=" mx-auto px-1">
      <form onSubmit={handleSearch} className="flex justify-end items-center gap-2">
        <input
          type="text"
          value={searchSymbol}
          onChange={(e) => setSearchSymbol(e.target.value.toUpperCase())}
          placeholder="Symbol"
          className="w-36 px-3 py-1 border rounded-md  "
        />
        <button
          type="submit"
          className="px-1 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>
      <div className="bg-white rounded shadow p-4">
        {loading ? (
          <p className="text-center text-gray-500">Loading chart...</p>
        ) : (
          <ReactApexChart
            options={options}
            series={series}
            type="line"
            height={380}
          />
        )}
      </div>
    </div>
  );
};

export default Minichart;
