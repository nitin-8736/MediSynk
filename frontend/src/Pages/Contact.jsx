import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl text-gray-500 pt-10'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      <div className='flex flex-col md:flex-row gap-10 my-10 mb-28 text-sm justify-center'>
        <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-lg text-gray-600'>OUR OFFICE</p>
          <p className='text-gray-500'>123 Lucknow, <br /> Uttar Pradesh, INDIA</p>
          <p className='text-gray-500'>Mob: (+91) 87369 83363 <br /> Email: nitin.tech8736@gmail.com</p>
          <p className='font-semibold text-lg text-gray-600'>Careers at MEDISYNK</p>
          <p className='text-gray-500'>Learn more about our team and job openings.</p>
          <button className='border border-black px-10 py-2 text-sm hover:bg-black hover:text-white transition-all duration-500 cursor-pointer'>Explore Jobs</button>
        </div>
      </div>

    </div>
  )
}

export default Contact
