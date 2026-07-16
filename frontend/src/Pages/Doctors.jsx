import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';

const Doctors = () => {

  const navigate = useNavigate()
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const { doctors } = useContext(AppContext)


  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  return (
    <div>
      <p className='text-gray-600'>Browse through the Specialist Doctor.</p>
      <div className='flex flex-col sm:flex-row gap-5 mt-5 text-start'>
        <button className={`w-1/3 py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-red-600 text-white' : ''}`} onClick={() => setShowFilter(prev => !prev)}>Filters</button>
        <div className={` flex-col text-sm text-gray-600 gap-3 ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          <p onClick={() => speciality === 'General physician' ? navigate('/doctors') : navigate('/doctors/General physician')} className={`w-[94vw] sm:w-auto border border-gray-300 pl-3 pr-16 rounded py-1.5 cursor-pointer transition-all ${speciality === 'General physician' ? "bg-red-100 text-black" : ""}`}>General physician</p>
          <p onClick={() => speciality === 'Gynecologist' ? navigate('/doctors') : navigate('/doctors/Gynecologist')} className={`w-[94vw] sm:w-auto border border-gray-300 pl-3 pr-16 rounded py-1.5 cursor-pointer transition-all ${speciality === 'Gynecologist' ? "bg-red-100 text-black" : ""}`}>Gynecologist</p>
          <p onClick={() => speciality === 'Dermatologist' ? navigate('/doctors') : navigate('/doctors/Dermatologist')} className={`w-[94vw] sm:w-auto border border-gray-300 pl-3 pr-16 rounded py-1.5 cursor-pointer transition-all ${speciality === 'Dermatologist' ? "bg-red-100 text-black" : ""}`}>Dermatologist</p>
          <p onClick={() => speciality === 'Pediatricians' ? navigate('/doctors') : navigate('/doctors/Pediatricians')} className={`w-[94vw] sm:w-auto border border-gray-300 pl-3 pr-16 rounded py-1.5 cursor-pointer transition-all ${speciality === 'Pediatricians' ? "bg-red-100 text-black" : ""}`}>Pediatricians</p>
          <p onClick={() => speciality === 'Neurologist' ? navigate('/doctors') : navigate('/doctors/Neurologist')} className={`w-[94vw] sm:w-auto border border-gray-300 pl-3 pr-16 rounded py-1.5 cursor-pointer transition-all ${speciality === 'Neurologist' ? "bg-red-100 text-black" : ""}`}>Neurologist</p>
          <p onClick={() => speciality === 'Gastroenterologist' ? navigate('/doctors') : navigate('/doctors/Gastroenterologist')} className={`w-[94vw] sm:w-auto border border-gray-300 pl-3 pr-16 rounded py-1.5 cursor-pointer transition-all ${speciality === 'Gastroenterologist' ? "bg-red-100 text-black" : ""}`}>Gastroenterologist</p>
        </div>

        <div className='w-full grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4 gap-y-6'>
          {
            filterDoc.map((item, index) => (
              <div onClick={() => navigate(`/appointment/${item._id}`)} key={index} className='border border-red-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500'>
                <img className='bg-red-50' src={item.image} alt="" />
                <div className='p-4'>
                  <div className={`flex items-center text-sm gap-2 text-center ${item.available ? 'text-green-500' : 'text-red-500'}`}>
                    <p className={`${item.available ? 'bg-green-500' : 'bg-red-500'} rounded-full w-2 h-2`}></p><p>{item.available ? 'Available' : 'Not Available'}</p>
                  </div>
                  <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                  <p className='text-sm text-gray-600'>{item.speciality}</p>
                </div>
              </div>
            ))
          }
        </div>

      </div>
    </div>
  )
}

export default Doctors
