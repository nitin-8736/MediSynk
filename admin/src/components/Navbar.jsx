import React, { useContext } from 'react'
import { assets } from '../assets/assets.js'
import { AdminContext } from '../context/AdminContext.jsx'
import { useNavigate } from 'react-router-dom'
import { DoctorContext } from '../context/DoctorContext.jsx'

const Navbar = () => {


    const { aToken, setAToken } = useContext(AdminContext)
    const {dToken, setDToken} = useContext(DoctorContext)
    const navigate = useNavigate()


    const logout = () => {
        navigate('/')
        aToken && setAToken('')
        aToken && localStorage.removeItem('aToken')
        dToken && setDToken('')
        dToken && localStorage.removeItem('dToken')
    }
    return (
        <div className='flex justify-between items-center sm:px-10 py-3 border-b border-gray-300 bg-white'>
            <div className='flex items-center gap-2 text-sm'>
                <img className='w-36 sm:w-40 cursor-pointer' src={assets.medisynk_admin_logo} alt="logo" />
                <p className='rounded-full px-3 py-1 bg-red-500 text-white shadow-lg'>{aToken ? 'Admin' : 'Doctor'}</p>
            </div>
            <button onClick={logout} className='bg-blue-700 text-white px-10 py-2 rounded-full text-sm font-medium'>Logout</button>
        </div>
    )
}

export default Navbar
