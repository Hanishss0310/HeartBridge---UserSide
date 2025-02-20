import React from 'react'

import { Link } from "react-router-dom";


import { IoPersonOutline } from "react-icons/io5";










function Navbar() {
  return (
    <div className=' -mt-[8px pt-5'>
       {/* Nav bar section */}
      
            <div
              className="flex bg-[#093a3b] w-[1407px] h-[60px] m-2 rounded-md shadow-xl"
              style={{ fontFamily: "poppins" }}
            >
              <p className="h-[50px] w-[190px] px-5 pt-[14px] ml-[10px] text-[20px] font-semibold text-[#ffff] font-serif">
                HeartBridge
              </p>
              <Link
                to="/"
                className="text-[#ffffff] font-serif hover:text-slate-300 pt-[20px] ml-5 text-sm"
              >
                Home
              </Link>
              <Link
                to="/"
                className="text-[#ffffff] font-serif hover:text-slate-300 pt-[20px] ml-10 text-sm"
              >
                Events
              </Link>
              <Link
                to="/"
                className="text-[#ffffff] font-serif hover:text-slate-300 pt-[20px] ml-10 text-sm"
              >
                Birthdays
              </Link>
              <Link
                to="/"
                className="text-[#ffffff] font-serif hover:text-slate-300 pt-[20px] ml-10 text-sm"
              >
                Registration
              </Link>
              <Link
                to="/"
                className="text-[#ffffff] font-serif hover:text-slate-300 pt-[20px] ml-10 text-sm"
              >
                Blogs
              </Link>
              <Link
                to="/"
                className="text-[#ffffff] font-serif hover:text-slate-300 pt-[20px] ml-10 text-sm"
              >
                About Us
              </Link>
      
              <p className="text-[#ffffff] font-serif hover:text-slate-300 pt-[20px] ml-[510px] text-sm">
                +91 9449201025
              </p>
      
              
      
              <Link to="/profile">
                <IoPersonOutline className="bg-white rounded-full mt-[16px] h-7 w-7 pt-[0px] px-1 ml-6 cursor-pointer " />
              </Link>
            </div>
    </div>
  )
}

export default Navbar
