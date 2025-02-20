import React from 'react'
import bg from '../HomePage/Images/Joinmember2.png'
import { Link } from 'react-router-dom'
import users from '../HomePage/Images/usersprofile.png'


function Joinasmember() {
  return (

    <div className='bg-gray-200 pt-16 pb-16'>
            <div className='h-[423px] w-[1100px] ml-[170px]  bg-zinc-400 rounded-3xl'  style={{fontFamily: 'Poppins', backgroundImage: `url(${bg})`}}>

            <h1 className='text-[30px] text-center pt-6 text-white'>Become a member of HeartBridge community.</h1>

            <h3 className='text-white text-center text-[18px] pt-6'>With your membership, we can continue to provide help and support to those who in need.</h3>
            
            <h6 className='text-white text-center text-[15px] pt-6 pb-12'> Help us to make this world better place</h6>
            
            <Link
                            to="/JoinmemberIndex"
                            className="ml-[475px] bg-amber-200 text-black font-normal py-2 px-4 rounded-xl shadow-md hover:bg-yellow-400 transition  mt-20"
                          >
                            Join as volunteer 
                          </Link>


            <img src={users} alt='profile' className='h-32 w-52 ml-[460px] mt-4' />

            <p className='text-white text-center text-[12px]  opacity-70 pl-4'>More than 1 million people have joined across India to help their brothers and sisters.</p>
            </div>

    </div>
  )
}

export default Joinasmember
