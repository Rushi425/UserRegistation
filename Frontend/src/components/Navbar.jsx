import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  return (
    <>
        <div className="w-full h-16 bg-[oklch(43.2%_0.232_292.759)] flex items-center justify-end pr-10">
            {/* <button onClick={() =>{
              navigate('/register')
            }} className='bg-amber-300 font-medium hover:text-gray-700 rounded-2xl px-4 py-1 cursor-pointer'>Register</button> */}
            <Link to='/register'>
              <button className='bg-amber-300 rounded-2xl px-4 py-1 cursor-pointer hover:text-gray-500  font-semibold'>Register</button>
            </Link>
        </div>
    </>
  )
}

export default Navbar