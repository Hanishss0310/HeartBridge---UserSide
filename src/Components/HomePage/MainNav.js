import React from 'react'
import Mainbg from './Images/Mainnav.png'
import Logo from './Images/HeartBridgeLogo.png'
import { IoPersonOutline } from "react-icons/io5";
import { FiUserCheck } from "react-icons/fi";
import { Link } from 'react-router-dom'
import Banner from './Images/bannermain.jpeg'
import brand1 from './Images/brand1.png'
import brand2 from './Images/brand2.png'
import brand3 from './Images/brand3.png'
import brand4 from './Images/brand4.png'
import brand5 from './Images/brand5.png'








function MainNav() {
  return (
    <div className='h-[730px] w-[1440px] font-serif'   style={{ backgroundImage: `url(${Mainbg})` }}>
      

      {/* Navbar section */}
      <div className="flex">
        <img src={Logo} alt="Logo" className='h-[50px] w-[190px] px-5 pt-[10px] ml-[10px]'/>
        <Link to="/RegisterIndex" className='text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-5 text-sm'>Registration</Link>
        <Link to="/EventsIndex" className='text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm'>Events</Link>
        <a href="https://hanishss0310.github.io/aichatbot/" className="text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm">
  Ask AI
</a>

        <Link to="BlogsIndex" className='text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm'>Blogs</Link>
        <Link to="/AboutUsIndex" className='text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-10 text-sm'>About Us</Link>


        <p className='text-[#ffffff] font-serif hover:text-slate-300 pt-[13px] ml-[29rem] text-sm'>+91 9449201025</p>

            <Link to="/TrusteeLogin">
            <p className="font-serif bg-amber-200 pt-[1px] px-3 mt-[13px] ml-10 rounded-md h-7 w-auto hover:bg-orange-500 cursor-pointer flex items-center gap-1">
              ❤️ <span>Trustees</span>
            </p>
          </Link>

          <Link to="/DashboardIndex">
          <IoPersonOutline className="bg-amber-200 rounded-full mt-[13px] h-7 w-7 pt-[0px] px-1 ml-10 cursor-pointer " />
          </Link>
      </div>



      {/* Paragraph and image section */}
      <div className='flex gap-40'>
        <p className='text-[40px] text-white py-14 pl-[30px]'>They gave us everything.<br/> Now they need us to do <br/>
        for Them.</p>
        <img src={Banner} alt='banner' className='h-[350px] rounded-3xl mt-[70px] ml-[280px]'/>
      </div>
      <p className=' text- text-slate-300 py-14 pl-[30px]   -mt-52'>Set aside yourdaily or monthly expenses to help our brothers and sisters who <br/>are in need. Your donation will become a change that will make big impacts<br/> for thoes in need.</p>
    

    {/* sign in login button */}

    <div className='flex -mt-6'>


    <Link to="/Signup">
    <p className="bg-amber-200 w-[90px] h-[35px] ml-[30px] pt-[3px] pl-[6px] pb-[4px] rounded-md cursor-pointer flex items-center hover:bg-orange-500 transition-all duration-300">
    <FiUserCheck className="inline-block mr-1 ml-1" /> Sign In
    </p>
    </Link>    

    <Link to="/Login">
    <p className="bg-amber-200 w-[90px] h-[35px] ml-[30px] pt-[3px] pl-[7px] pb-[4px] rounded-md cursor-pointer flex items-center hover:bg-orange-500 transition-all duration-300">
    <FiUserCheck className="inline-block mr-1 ml-1" /> Log In
    </p>
    </Link>  


    
</div>
    

    {/* simple paragraph  */}
    <p className='ml-[30px] text-slate-400 opacity-60 mt-24'>Trusted by  5  millions of  volunteers across all over the India.</p>


    {/* brands logo  */}
    
    <div className='flex gap-5 mt-10 ml-[-10px] '>
    <img src={brand1} alt='brand' className='h-[250px] w-[250px] -mt-24 opacity-60 hover:opacity-90 hover:ease-linear transition-all duration-300 cursor-pointer'/>
    <img src={brand2} alt='brand' className='h-[250px] w-[250px] -mt-24 opacity-60 hover:opacity-90 hover:ease-linear transition-all duration-300 cursor-pointer'/>
    <img src={brand3} alt='brand' className='h-[250px] w-[250px] -mt-24 opacity-60 hover:opacity-90 hover:ease-linear transition-all duration-300 cursor-pointer'/>
    <img src={brand4} alt='brand' className='h-[250px] w-[250px] -mt-24 opacity-60 hover:opacity-90 hover:ease-linear transition-all duration-300 cursor-pointer'/>
    <img src={brand5} alt='brand' className='h-[250px] w-[250px] -mt-24 opacity-60 hover:opacity-90 hover:ease-linear transition-all duration-300 cursor-pointer'/>

    </div>





    </div>
  )
}

export default MainNav
