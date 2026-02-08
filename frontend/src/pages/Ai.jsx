import React, { useEffect, useState } from "react";
import axios from "axios";

const Ai = () => {
  const [buy, setBuy] = useState([]);
  const [sell, setSell] = useState([]);
  const [hold, setHold] = useState([]);
  const [availableDates, setAvailableDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [loading, setLoading] = useState(true);

  const getRecommendations = async (date = '') => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:4000/api/ai/recommendations${date ? `?date=${date}` : ''}`);
      setBuy(res.data.buy);
      setSell(res.data.sell);
      setHold(res.data.hold);
      setAvailableDates(res.data.availableDates || []);
      if (!date && res.data.availableDates.length > 0) {
        setSelectedDate(res.data.availableDates[0]);
      }
    } catch {
      console.error("Failed to fetch recommendations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecommendations(selectedDate);
  }, [selectedDate]);

  const renderTable = (title, data, color) => (
    <div className="flex-1 bg-white p-4 rounded-lg shadow hover:shadow-lg transition-all">
      <h2 className={`text-xl font-semibold mb-3 text-${color}-600 text-center`}>{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-gray-700">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-3">Symbol</th>
              <th className="py-2 px-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((stock, index) => (
                <tr key={index} className="border-t hover:bg-gray-50">
                  <td className="py-2 px-3">{stock.symbol}</td>
                  <td className="py-2 px-3">{stock.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="text-center py-4 text-gray-400">No Data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">AI Stock Recommendations</h1>
          <h3 className="text-sm text-red-600 max-w-xl text-right">Terms Of Use Warning: Ai Buy/Sell recommendations are offered as a tool for educational purposes only. Users understand and acknowledge that trading involves significant risks and past performance is not indicative of future results. It is strongly advised to consult with a qualified financial advisor before engaging in any trading activities.</h3>
        </div>

        {availableDates.length > 0 && (
          <div className="mb-6 flex items-center gap-4">
            <label className="font-semibold text-gray-700">Select Date:</label>
            <select
              className="border px-3 py-2 rounded focus:outline-none"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            >
              {availableDates.map(date => (
                <option key={date} value={date}>{date}</option>
              ))}
            </select>
          </div>
        )}

        {loading ? (
          <div className="text-center text-gray-600 mt-20 text-lg">Loading Recommendations...</div>
        ) : (
          <div className="flex gap-6 flex-col md:flex-row">
            {renderTable("Buy", buy, "green")}
            {renderTable("Sell", sell, "red")}
            {renderTable("Hold", hold, "yellow")}
          </div>
        )}
      </div>
    </div>
  );
};

export default Ai;