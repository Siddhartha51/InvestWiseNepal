import React, { useContext } from "react";
import Login from "./pages/Login"
import { ToastContainer} from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { AdminContext } from "./context/AdminContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Route, Routes } from "react-router-dom";

import AddMcq from "./pages/Admin/AddMcq";
import McqList from "./pages/Admin/McqList";

const App = () => {

  const { aToken } = useContext(AdminContext)

  return aToken ? (
    <div className="bg-[#F8F9FD]">
      <ToastContainer />
      <Navbar />
      <div className="flex items-start">
        <Sidebar />
        <Routes>
          <Route path='/' element={<></>} />
          
          <Route path='add-mcq' element={<AddMcq />} />
          <Route path='mcq-list' element={<McqList />} />
        </Routes>
      </div>
    </div>
  ) : (
    <>
      <Login />
      <ToastContainer />
    </>
  );
};

export default App;
