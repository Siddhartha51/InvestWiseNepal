import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import AdminContextProvider from "./context/AdminContext.jsx";
import McqContextProvider from "./context/McqContext.jsx";
import AppContextProvider from "./context/AppContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AdminContextProvider>
      <McqContextProvider>
        <AppContextProvider>
          <App />
        </AppContextProvider>
      </McqContextProvider>
    </AdminContextProvider>
  </BrowserRouter>
);
