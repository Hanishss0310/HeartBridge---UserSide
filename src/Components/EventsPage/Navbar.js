import React from 'react'
import { Link } from 'react-router-dom'
import { IoPersonOutline } from "react-icons/io5";
import { FiUserCheck } from "react-icons/fi";





function Navbar() {
  return (
    <div className='mt-1'>
      {/* Navbar section */}
      <div className="flex text-black" style={{fontFamily: 'poppins'}}>
      <p className="h-[50px] w-[190px] px-5 pt-[10px] ml-[10px] text-[22px] font-semibold text-[black]">
          HeartBridge
        </p>
        <Link to="/" className='text-[black] font-serif hover:text-slate-300 pt-[13px] ml-5 text-sm'>Home</Link>
        <Link to="/" className='text-[black] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm'>Events</Link>
        <Link to="/" className='text-[black] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm'>Birthdays</Link>
        <Link to="/" className='text-[black] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm'>Registration</Link>
        <Link to="/" className='text-[black] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm'>Blogs</Link>
        <Link to="/" className='text-[black] font-serif hover:text-slate-300 pt-[13px] ml-10 mr-32 text-sm'>About Us</Link>


        <p className='text-[Black] font-serif hover:text-slate-900 pt-[13px] ml-96 text-sm'>+91 9449201025</p>

            

          <Link to="/profile">
          <IoPersonOutline className="bg-black text-white rounded-full mt-[13px] h-7 w-7 pt-[0px] px-1 ml-10 cursor-pointer " />
          </Link>
      </div>

      <p className='opacity-60 font-serif text-gray-500 pl-7 pt-7'>A non-aided charity page to make India grow equaly.</p>

      <p className='font-lighter text-[50px] pl-7 pt-10 font-thin font-serif'>Upcoming<br/>
      Events</p>
    </div>
  )
}

export default Navbar
