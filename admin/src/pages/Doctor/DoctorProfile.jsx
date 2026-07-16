import React, { use, useContext, useEffect, useState } from 'react'
import { DoctorContext } from '../../context/DoctorContext.jsx'
import { AppContext } from '../../context/AppContext.jsx'
import { toast } from 'react-toastify'
import axios from 'axios'

const DoctorProfile = () => {

    const { dToken, backendUrl, profileData, setProfileData, getProfileData } = useContext(DoctorContext)

    const { currency } = useContext(AppContext)

    const [isEdit, setIsEdit] = useState(false)
    const updateProfile = async () => {
        try {
            const updateData = {
                address: profileData.address,
                fees: profileData.fees,
                available: profileData.available
            }
            const { data } = await axios.post(backendUrl + '/api/doctor/update-profile', updateData, { headers: { dToken } })
            if (data.success) {
                toast.success(data.message)
                setIsEdit(false)
                getProfileData()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        if (dToken) {
            getProfileData()
        }
    }, [dToken])

    return profileData && (
        <div>
            <div className='flex flex-col gap-4 m-5'>
                <div>
                    <img className='bg-red-500/80 w-full sm:max-w-64 rounded-full' src={profileData.image} alt="" />
                </div>
                <div className='flex-1 border border-stone-100 rounded-lg p-8 py-7 bg-white'>
                    {/* Name , Degree, Experience */}
                    <p className='flex items-center gap-2 text-3xl font-medium text-gray-700'>{profileData.name}</p>
                    <div className='flex items-center gap-2 mt-1 text-gray-600'>
                        <p>{profileData.degree} - {profileData.speciality}</p>
                        <button className='py-0.5 px-2 border text-xs rounded-full'>{profileData.experience}</button>
                    </div>
                    {/* Doctor's About */}
                    <div>
                        <p className='flex items-center gap-1 text-sm font-medium text-neutral-800 mt-3'>About:</p>
                        <p className='text-sm text-gray-600 max-w-175 mt-1'>{profileData.about}</p>
                    </div>
                    <p className='text-gray-600 font-medium mt-4'>Appointment fee:
                        <span className='text-gray-800 ms-2'>{currency} {isEdit ? <input onChange={(e) => setProfileData(prev => ({ ...prev, fees: e.target.value }))} value={profileData.fees} type="number" /> : profileData.fees}</span></p>
                    <div className='flex gap-2 py-2'>
                        <p className='text-gray-600 font-medium'>Address:</p>
                        <p className='text-sm'>{isEdit ? <input onChange={(e) => setProfileData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} value={profileData.address.line1} type="text" /> : profileData.address.line1}<br />
                            {isEdit ? <input onChange={(e) => setProfileData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} value={profileData.address.line2} type="text" /> : profileData.address.line2}
                        </p>


                    </div>
                    <div className='flex gap-1 pt-2'>
                        {isEdit && <input onChange={() => setIsEdit && setProfileData(prev => ({ ...prev, available: !prev.available }))} checked={profileData.available} type="checkbox" />}
                        <label htmlFor="">Available</label>
                    </div>
                    {
                        isEdit
                            ? <button onClick={updateProfile} className='mt-2 border rounded px-4 py-1  hover:bg-black hover:text-white transition-all duration-300'>Save</button>
                            : <button onClick={() => setIsEdit(true)} className='mt-2 border rounded px-4 py-1  hover:bg-black hover:text-white transition-all duration-300'>Edit</button>
                    }
                </div>
            </div>
        </div>
    )
}

export default DoctorProfile
