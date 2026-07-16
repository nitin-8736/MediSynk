import React from 'react'
import { assets } from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'

const Header = () => {

  const navigate = useNavigate()

  return (
    <div className='flex flex-wrap primary rounded-lg flex-col md:flex-row px-6 md:px-10 lg:px-20'>
      {/* left side  */}

      <div className='flex flex-col md:w-1/2 items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'>
        <p className='text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight md:leading-tight lg:leading-tight'>
          Book Appointment <br /> With Trusted Doctors
        </p>
        <div className='flex flex-col md:flex-row text-white gap-3 font-light items-center text-sm '>
          <img src={assets.group_profiles} alt="" />
          <p>Simply browse through our extensive list of trusted doctors, <br className='hidden sm:block' /> schedule your appointment hassle-free.</p>
        </div>
        <a href='#speciality' className='flex bg-red-100 gap-3 rounded-full items-center px-10 py-3 text-sm text-gray-600 m-auto md:m-0 hover:scale-105 transition-all duration-300'>
          Book appointment <img className='w-3' src={assets.arrow_icon} alt="" />
        </a>
      </div>

      {/* Right Side  */}

      <div className='md:w-1/2 relative'>
        <img className='w-full h-auto rounded-lg md:absolute bottom-0' src={assets.header_img} alt="" />
      </div>
    </div>
  )
}

export default Header
