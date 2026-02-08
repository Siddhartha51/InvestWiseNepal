import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import dropdown from "../assets/dropdown.png";
import profile from "../assets/profile.png";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();

  const { token, setToken } = useContext(AppContext)

  const logout = () => {
    setToken(false)
    localStorage.removeItem('token')
  }

  return (
    <div className="flex item-center justify-between text-sm py-4 mb-1 border-b border-b-gray-400">
      <img
        className="w-15 cursor-pointer"
        onClick={() => navigate("/")}
        src={logo}
        alt="Logo"
      />
      <ul className="hidden md:flex item-start gap-5 font-medium">
        <NavLink to="/">
          <li className="py-1">HOME</li>
          <hr className="border-none outline-none h-0.5 bg-primary-gradient w-3/5 m-auto hidden" />
        </NavLink>
        <NavLink to="/ai">
          <li className="py-1">AI</li>
          <hr className="border-none outline-none h-0.5 bg-primary-gradient w-3/5 m-auto hidden" />
        </NavLink>
        <NavLink to="/chart">
          <li className="py-1">CHART</li>
          <hr className="border-none outline-none h-0.5 bg-primary-gradient w-3/5 m-auto hidden" />
        </NavLink>
        <NavLink to="/watchlist">
          <li className="py-1">WATCHLIST</li>
          <hr className="border-none outline-none h-0.5 bg-primary-gradient w-3/5 m-auto hidden" />
        </NavLink>
        <NavLink to="/portfolio">
          <li className="py-1">PORTFOLIO</li>
          <hr className="border-none outline-none h-0.5 bg-primary-gradient w-3/5 m-auto hidden" />
        </NavLink>
        <NavLink to="/mcq">
          <li className="py-1">MCQ</li>
          <hr className="border-none outline-none h-0.5 bg-primary-gradient w-3/5 m-auto hidden" />
        </NavLink>
        
      </ul>
      <div className="flex item-center gap-4">
        {token ? (
          <div className="flex items-center gap-2 cursor-pointer group relative">
            <img className="w-8 rounded-full" src={profile} alt="profile" />
            <img className="w-2.5" src={dropdown} alt="dropdown" />
            <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">
              <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
                <p
                  onClick={() => navigate("profile")}
                  className="hover:text-black cursor-pointer"
                >
                  My Profile
                </p>
                <p
                  onClick={logout}
                  className="hover:text-black cursor-pointer"
                >
                  Logout
                </p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login", { state: "Login" })}
            className="bg-primary-gradient h-12 cursor-pointer px-8 py-3 rounded-full font-light hidden md:block text-white"
          >
            Get Started
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
