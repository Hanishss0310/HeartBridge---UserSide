import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

import Logo from "./Images/HeartBridgeLogo.png";
import { IoPersonOutline } from "react-icons/io5";
import BannerMain from "./Images/BannerMain.png";



function Categorybased() {
 

  return (
    <div className="bg-gray-100 -mb-[20px]">
      {/* Nav bar section */}

      <div
        className="flex bg-[#2b62e3] w-[1410px] m-2 rounded-md"
        style={{ fontFamily: "poppins" }}
      >
        <p className="h-[50px] w-[190px] px-5 pt-[10px] ml-[10px] text-[20px] font-semibold text-[#fce68b]">
          HeartBridge
        </p>
        <Link
          to="/"
          className="text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-5 text-sm"
        >
          Home
        </Link>
        <Link
          to="/"
          className="text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm"
        >
          Events
        </Link>
        <Link
          to="/"
          className="text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm"
        >
          Birthdays
        </Link>
        <Link
          to="/"
          className="text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm"
        >
          Registration
        </Link>
        <Link
          to="/"
          className="text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm"
        >
          Blogs
        </Link>
        <Link
          to="/"
          className="text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm"
        >
          About Us
        </Link>

        <p className="text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-96 text-sm">
          +91 9449201025
        </p>

        <Link to="/donate">
          <p className="font-serif bg-amber-200 pt-[1px] px-3 mt-[13px] ml-10 rounded-md h-7 w-auto hover:bg-orange-500 cursor-pointer flex items-center gap-1">
            ❤️ <span>Donate</span>
          </p>
        </Link>

        <Link to="/profile">
          <IoPersonOutline className="bg-amber-200 rounded-full mt-[13px] h-7 w-7 pt-[0px] px-1 ml-6 cursor-pointer " />
        </Link>
      </div>

      {/* Banner section */}

      <img
        src={BannerMain}
        alt="Banner Based on category"
        className="m-3 w-[1406px] h-[450px] rounded-2xl"
      />

     
     
     
    </div>
  );
}

export default Categorybased;
