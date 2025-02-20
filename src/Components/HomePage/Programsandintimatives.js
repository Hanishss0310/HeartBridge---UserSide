import React from 'react'
import bg from '../HomePage/Images/Programsandintimatives.png'
import { Link } from 'react-router-dom'
import { GoArrowRight } from "react-icons/go";
import { RiGraduationCapLine } from "react-icons/ri";
import { CiGift } from "react-icons/ci";
import { IoHomeOutline } from "react-icons/io5";





function Programsandintimatives() {
  return (
    <div className='h-[810px] w-[1440px] font-serif'   style={{ backgroundImage: `url(${bg})`, fontFamily: 'Poppins' }}>
      

    {/* heading section */}

    <h1 className='text-white text-[40px] pl-[30px] pt-14' >Our program and initiatives.</h1>

    <p className='text-[16px] text-white opacity-70 pl-[30px] pt-6 mb-8'>Our charity platform empowers communities through education, healthcare,<br/> hunger relief, and environmental initiatives, while engaging donors with<br/> features like impact trackers, gamified challenges.</p>

     <Link
          to="/register"
          className="bg-amber-200 text-black font-normal py-2 px-4 rounded-xl shadow-md hover:bg-yellow-400 transition ml-[30px] mt-6"
        >
          See More <GoArrowRight className='inline-block'/>
        </Link>


        {/* hover informations section */}
        <div className="text-white mt-14 ml-[30px] group relative cursor-pointer border-l-2 border-transparent hover:border-amber-200 hover:border-l-8 pl-4 rounded-l-md transition-all duration-1000 ease-[cubic-bezier(0.4, 0, 0.2, 1)]">
  <h2 className="text-[25px]">
    <RiGraduationCapLine className="inline-block pr-2 h-10 w-10" /> Education and health program
  </h2>
  <p className="text-[17px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-1000 ease-[cubic-bezier(0.4, 0, 0.2, 1)]">
    Our programs provide education through scholarships and learning tools while
    <br /> ensuring health with free camps and medical aid, empowering communities for
    <br /> a better future.
  </p>
</div>

<hr className='w-[600px] ml-[30px] mt-2 mb-2 opacity-30'/>

<div className="text-white mt-7 ml-[30px] group relative cursor-pointer border-l-2 border-transparent hover:border-amber-200 hover:border-l-8 pl-4 rounded-l-md transition-all duration-1000 ease-[cubic-bezier(0.4, 0, 0.2, 1)]">
  <h2 className="text-[25px]">
    <CiGift className="inline-block pr-2 h-10 w-10" /> Basic needs and donations.
  </h2>
  <p className="text-[17px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-1000 ease-[cubic-bezier(0.4, 0, 0.2, 1)]">
    We focus on providing basic essentials such as food, clothing, and clean water to
    <br /> vulnerable communities. Our programs also include educational resources, shelter
    <br /> support, and healthcare assistance to empower individuals and foster long-term
    <br /> sustainability, ensuring a more equitable and compassionate future for all.
  </p>
</div>




<hr className='w-[600px] ml-[30px] mt-2 mb-2 opacity-30'/>

<div className="text-white mt-7 ml-[30px] group relative cursor-pointer border-l-2 border-transparent hover:border-amber-200 hover:border-l-8 pl-4 rounded-l-md transition-all duration-1000 ease-[cubic-bezier(0.4, 0, 0.2, 1)]">
  <h2 className="text-[25px]">
    <IoHomeOutline className="inline-block pr-2 h-10 w-10" /> Fundings to a trust or a organization.
  </h2>
  <p className="text-[17px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-1000 ease-[cubic-bezier(0.4, 0, 0.2, 1)]">
    Donations help trusts and organizations provide critical services like shelter,
    <br /> education, and healthcare. Your contributions ensure these groups continue
    <br /> making a positive, lasting impact on underprivileged communities.
  </p>
</div>


<br/>
    </div>
  )
}

export default Programsandintimatives
