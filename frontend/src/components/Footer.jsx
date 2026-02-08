import React from 'react';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <div className='md:mx-10'>
      {/* Main Footer Grid */}
      <div className='flex flex-col sm:grid grid-cols-3 gap-14 my-5 mt-40 text-sm'>
        {/* Left Section */}
        <div>
          <img className='w-20' src={logo} alt="logo" />
          <p className='md:w-2/3 text-gray-600 leading-6'>
            InvestWiseNepal is Nepal's stock market platform that provides information about stocks listed on NEPSE.
          </p>
        </div>

        {/* Middle Section */}
        <div className='flex items-start justify-center text-center'>
          <p className='text-gray-600 leading-6'>
            InvestWiseNepal offers features like live stock prices, AI-powered buy/sell recommendations, charts, watchlist, portfolio management, and educational MCQs.
          </p>
        </div>

        {/* Right Section */}
        <div>
          <p className='text-xl font-medium'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600 mt-2'>
            <li>+977-9842552255</li>
            <li>investwisenepal@gmail.com</li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div>
        <hr />
        <p className='py-5 text-sm text-center text-gray-500'>
          © 2025 InvestWiseNepal — All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
