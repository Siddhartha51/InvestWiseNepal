import axios from 'axios';

const BASE_URL = 'https://dataapi.smtmcapital.com.np/smtm';

//Logging in and getting token
const apiToken = async () => {
    const response = await axios.post(`${BASE_URL}/auth/login`, {
        username: "sid.thapa",
        password: "xMMN#W5Z"
    });
    return response.data.response.token;
};

//Fetching stock live data
const fetchStockData = async (token) => {
    const response = await axios.get(`${BASE_URL}/live/stock-live-v2`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data.data;
};

//Fetching stock historical data
const fetchHistoicalData = async (token, stockSymbol, limit = 500) => {
    let page = 0, allData = [], hasMore = true;
    while (hasMore && allData.length < limit) {
      const res = await axios.get(`${BASE_URL}/historical/stock-data?symbol=${stockSymbol}&page=${page}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const pageData = res.data.data;
      allData = [...allData, ...pageData];
      hasMore = pageData.length > 0;
      page++;
    }
    return allData;
  };
  
export {apiToken, fetchStockData, fetchHistoicalData};