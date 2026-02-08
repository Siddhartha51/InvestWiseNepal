import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Chart from './pages/Chart'
import Ai from './pages/Ai'
import Watchlist from './pages/Watchlist'
import Portfolio from './pages/Portfolio'
import Mcq from './pages/Mcq'
import Profile from './pages/Profile'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { ToastContainer } from 'react-toastify';
import AppContextProvider from './context/AppContext'

const App = () => {
  return (
    <AppContextProvider>
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/ai' element={<Ai />} />
        <Route path='/chart' element={<Chart />} />
        <Route path='/watchlist' element={<Watchlist />} />
        <Route path='/portfolio' element={<Portfolio />} />
        <Route path='/mcq' element={<Mcq />} />
        <Route path='/profile' element={<Profile />} />
      </Routes>
      <Footer />
    </div>
    </AppContextProvider>
  )
}

export default App