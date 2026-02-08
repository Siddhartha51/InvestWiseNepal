import React from "react";
import Minichart from "../components/Minichart";
import StockList from "../components/StockList";
import TopGainer from "../components/TopGainer";
import TopLoser from "../components/TopLoser";

const Home = () => {
  return (
    <div className="flex gap-4 mt-6 border rounded-lg shadow-md p-4 bg-white">
      <div className="w-1/2 flex flex-col">
        <div className="border h-[460px] rounded-md overflow-hidden shadow-sm mb-4">
          <Minichart />
        </div>
        <div className="flex gap-4">
          <div className="w-1/2 border rounded p-2">
            <TopGainer />
          </div>
          <div className="w-1/2 border rounded p-2">
            <TopLoser />
          </div>
        </div>
      </div>
      <div className="w-1/2 h-[690px] overflow-y-auto border rounded-md shadow-sm p-2">
        <StockList />
      </div>
    </div>
  );
};

export default Home;
