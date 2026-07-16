import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
    return (
        <div>
            <div className='text-center text-2xl text-gray-500 pt-10'>
                <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
            </div>

            <div className='flex flex-col md:flex-row gap-12 my-10'>
                <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
                <div className='flex flex-col md:w-2/4 justify-center text-gray-600 text-sm gap-6'>
                    <p>In an era where digital convenience is the gold standard, healthcare often remains tethered to outdated systems and fragmented communication. MediSynk was born out of a simple but powerful vision: to create a unified ecosystem where patients, doctors, and administrators operate in perfect harmony. We believe that managing your health shouldn’t be a full-time job, and providing care shouldn't be buried under a mountain of paperwork.</p>
                    <p>Medical professionals are the backbone of our society, yet their time is often consumed by the logistics of practice management. MediSynk provides doctors with a robust suite of tools designed to reclaim their time. Through a personalized dashboard, practitioners can manage their entire patient load, monitor upcoming consultations, and adjust their availability with ease. By automating the scheduling and payment collection process, we empower doctors to focus on clinical excellence and patient outcomes rather than administrative hurdles.</p>
                    <b className='text-gray-800'>Our Vision</b>
                    <p>To create a world where booking a doctor's visit is as intuitive as booking a flight, making quality healthcare accessible to everyone, everywhere.</p>
                </div>
            </div>

            <div className='text-xl my-4'>
                <p >WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
            </div>

            <div className='mb-20 flex flex-col md:flex-row'>
                <div className='border px-10 md:px-16 py-8 sm:py-16 text-[15px] flex flex-col gap-5 text-gray-600 hover:bg-red-600 hover:text-white active:bg-red-600 active:text-white transition-all duration-300'>
                    <b>Efficiency:</b>
                    <p>Reducing wait times and administrative bottlenecks.</p>
                </div>

                <div className='border px-10 md:px-16 py-8 sm:py-16 text-[15px] flex flex-col gap-5 text-gray-600 hover:bg-red-600 hover:text-white active:bg-red-600 active:text-white transition-all duration-300'>
                    <b>Transparency:</b>
                    <p>Clear pricing and easy-to-navigate schedules.</p>
                </div>

                <div className='border px-10 md:px-16 py-8 sm:py-16 text-[15px] flex flex-col gap-5 text-gray-600 hover:bg-red-600 hover:text-white active:bg-red-600 active:text-white transition-all duration-300'>
                    <b>Security:</b>
                    <p>Protecting sensitive patient data and financial transactions with industry-standard protocols.</p>
                </div>

            </div>
        </div>
    )
}

export default About
