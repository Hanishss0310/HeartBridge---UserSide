import React from 'react'
import { Link } from 'react-router-dom'
import { GoArrowRight } from "react-icons/go";

function Joinvoulenteer() {
  return (
    <div className='h-[300px] bg-orange-600 pt-[]'  style={{fontFamily: 'Poppins'}}>
      <h1 className='text-white opacity-60 text-center pt-8'>Lets start your first step step with us </h1>
      <p className='text-[25px] text-white text-center mt-7'>Welcome to <span className='text-amber-200 font-bold'>HeartBridge charity</span> non-profit-aid focused organization</p>
      <p className='text-[20px] text-white text-center mt-7 mb-[40px]'>Register and get your <span className='text-amber-200 font-bold'>HeartBridge Badge</span> now.</p>

       <Link
                to="/JoinmemberIndex"
                className="ml-[632px] bg-amber-200 text-black font-normal py-2 px-4 rounded-xl shadow-md hover:bg-yellow-400 transition  mt-20"
              >
                Join as volunteer 
              </Link>
    </div>
  )
}

export default Joinvoulenteer;
