import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div className='md:mx-10'>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 text-sm mt-40 my-10'>
                {/* Left */}
                <div>
                    <img className='w-40 mb-1' src={assets.Medisynk_logo} alt="" />
                    <p className='text-gray-600 leading-6 w-full md:w-2/3'>Medisynk Harmonizing healthcare through seamless innovation. We bridge the gap between medical excellence and digital efficiency for a healthier tomorrow.</p>
                </div>

                {/* Center */}
                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='text-sm flex flex-col gap-2 text-gray-600'>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Contact Us</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

                {/* Right */}
                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='text-sm flex flex-col gap-2 text-gray-600'>
                        <li>+91 87369 83363</li>
                        <li>nitin.tech8736@gmail.com</li>
                    </ul>
                </div>

            </div>

            {/* Copyright */}
            <div>
                <hr />
                <p className='text-sm text-center py-5'>Copyright 2026@ Medisynk - All Rights Reserved</p>
            </div>
        </div>
    )
}

export default Footer
