import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets';
import RelatedDoctors from '../Components/RelatedDoctors.jsx';
import { toast } from 'react-toastify';
import axios from 'axios';

const Appointment = () => {


    const { docId } = useParams();
    const { doctors, currencySymbol, backendUrl, token, getDoctorsData, loading } = useContext(AppContext);
    const [docInfo, setDocInfo] = useState(null);

    const [docSlots, setDocSlots] = useState([]);
    const [slotIndex, setSlotIndex] = useState(0)
    const [slotTime, setSlotTime] = useState('')

    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

    const navigate = useNavigate()

    const fetchDocInfo = async () => {
        const docInfo = doctors.find(doc => doc._id === docId)
        setDocInfo(docInfo);
    }

    const getAvailableSlots = async () => {
        setDocSlots([])

        // 'Getting Current Date

        let today = new Date()

        for (let i = 0; i < 7; i++) {
            let currentDate = new Date(today)
            currentDate.setDate(today.getDate() + i)

            // Setting End Time of the date with Index
            let endTime = new Date()
            endTime.setDate(today.getDate() + i)
            endTime.setHours(21, 0, 0, 0)

            // Setting Hours
            if (today.getDate() === currentDate.getDate()) {
                currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
            } else {
                currentDate.setHours(10)
                currentDate.setMinutes(0)
            }

            let timeSlots = []

            while (currentDate < endTime) {
                let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

                let day = currentDate.getDate()
                let month = currentDate.getMonth() + 1
                let year = currentDate.getFullYear()
                const slotDate = day + "_" + month + "_" + year
                const slotTime = formattedTime

                const isSlotAvailable = docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(slotTime) ? false : true
                if (isSlotAvailable) {
                    // Adding Slots to Array
                    timeSlots.push({
                        datetime: new Date(currentDate),
                        time: formattedTime
                    })
                }

                // Increment Current time By 30 Minutes
                currentDate.setMinutes(currentDate.getMinutes() + 30)
            }

            setDocSlots(prev => ([...prev, timeSlots]))

        }
    }

    const bookAppointment = async () => {
        if (!token && !loading) {
            toast.warn('Login to Book Appointment')
            return navigate('/login')
        }
        try {
            let date = docSlots[slotIndex][0].datetime
            let day = date.getDate()
            let month = date.getMonth() + 1
            let year = date.getFullYear()

            const slotDate = day + "_" + month + "_" + year

            const { data } = await axios.post(backendUrl + '/api/user/book-appointment', { docId, slotDate, slotTime }, { headers: { token } })
            if (data.success) {
                toast.success(data.message)
                getDoctorsData()
                navigate('/my-appointments')
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        fetchDocInfo();
    }, [doctors, docId])

    useEffect(() => {
        if (docInfo) {
            getAvailableSlots()
        }
    }, [docInfo])

    useEffect(() => {
        console.log(docSlots)
    }, [docSlots])

    return docInfo && (
        <div>
            {/* Doctors details */}
            <div className='flex flex-col sm:flex-row gap-4'>
                <div>
                    <img className='w-full primary rounded-lg sm:max-w-72' src={docInfo.image} alt="" />
                </div>

                {/* Doctor Name, degree etc...... */}
                <div className='flex-1 bg-white border border-gray-400  py-7 p-8 rounded-lg mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
                    <p className='flex items-center text-2xl font-medium text-gray-900 gap-3'>{docInfo.name}
                        <img className='w-5' src={assets.verified_icon} alt="" />
                    </p>

                    <div className='flex items-center mt-2 gap-3 text-sm text-gray-600'>
                        <p>{docInfo.degree} - {docInfo.speciality}</p>
                        <button className='border rounded-full text-xs px-2 py-0.5'>{docInfo.experience}</button>
                    </div>

                    <div>
                        {/* Doctor about */}
                        <p className='flex items-center gap-2 mt-2 text-sm text-gray-900 font-medium'>About <img src={assets.info_icon} alt="" /></p>
                        <p className='text-sm mt-1 text-gray-500 max-w-[700px]'>{docInfo.about}</p>
                    </div>
                    <p className='text-gray-500 font-medium mt-3'>
                        Appointment Fee : <span className='text-gray-700'>{currencySymbol} {docInfo.fees}</span>
                    </p>
                </div>
            </div>

            {/* Booking Slots */}
            <div className='mt-4 font-medium text-gray-700 sm:ml-72 sm:pl-4'>
                <p className='text-xl'>Booking Slots</p>
                <div className='w-full flex items-center gap-4 mt-4 overflow-x-scroll '>
                    {
                        docSlots.length && docSlots.map((item, index) => (
                            <div onClick={() => setSlotIndex(index)} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'primary text-white' : 'border border-gray-200'}`} key={index}>
                                <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                                <p>{item[0] && item[0].datetime.getDate()}</p>
                            </div>
                        ))
                    }
                </div>

                <div className='flex gap-3 mt-4 w-full items-center overflow-x-scroll'>
                    {
                        docSlots.length && docSlots[slotIndex].map((item, index) => (
                            <p onClick={() => setSlotTime(item.time)} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'primary text-white' : 'text-gray-400 border border-gray-200'}`} key={index}>
                                {item.time.toLowerCase()}
                            </p>
                        ))
                    }
                </div>
                <button onClick={bookAppointment} className='primary text-sm font-light text-white rounded-full px-16 py-3 my-6'>Book an Appointment</button>
            </div>

            <RelatedDoctors docId={docId} speciality={docInfo.speciality} />

        </div>
    )
}

export default Appointment
