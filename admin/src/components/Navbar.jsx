import React, { useContext } from 'react'
import logo from "../assets/logo.png"; 
import { AdminContext } from '../context/AdminContext'
import {useNavigate} from 'react-router-dom'

const Navbar = () => {

    const {aToken,setAToken} = useContext(AdminContext)

    const navigate = useNavigate()

    const logout = () => {
        navigate('/')
        aToken && setAToken('')
        aToken && localStorage.removeItem('aToken')
    }



  return (
    <div className="flex items-center justify-between px-4 py-3 sm:px-10 mb-1 border-b bg-white">
        <div className='flex item-center gap-2 text-xs'>
              <img className="w-20 sm:w-20 cursor-pointer"onClick={() => navigate("/")}src={logo}alt="Logo"/>
            <p className='px-3.5 py-5.5 text-gray-600'>{aToken ? 'Admin' : 'Mcq'}</p>
        </div>
        <button onClick={logout} className='bg-primary text-white text-sm px-10 py-2 rounded-full'>Logout</button>
    </div>
  )
}

export default Navbar