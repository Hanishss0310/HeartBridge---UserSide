import React from 'react';
import { Link } from 'react-router-dom';
import { GoArrowRight } from "react-icons/go";
import oldage1 from '../HomePage/Images/oldage1.png';
import { AiOutlineHeart, AiOutlineArrowRight } from "react-icons/ai";
// import oldage5 from '../HomePage/Images/oldage5.png';
// import oldage4 from '../HomePage/Images/oldage4.png';
// import oldage3 from '../HomePage/Images/oldage3.png';
// import oldage2 from '../HomePage/Images/oldage2.png';   

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

import '../HomePage/oldagehomes.css';

// import required modules
import { Autoplay, Pagination } from 'swiper/modules';


export default function OldageHomes() {
  return (
    <div className='pb-5 bg-white shadow-md' style={{fontFamily: 'Poppins'}}>
      {/* Title Section */}
      <div className="flex">
        <p className="text-[30px] mt-[20px] font-medium pl-[30px]">
          Donate to old age homes in India.
        </p>
        <Link
          to="/view-all"
          className="text-lg font-semibold mt-[39px] ml-[750px] cursor-pointer text-grey-600 hover:text-blue-800"
        >
          View All <GoArrowRight className="inline-block ml-1" />
        </Link>
      </div>

      <p className="opacity-40 pl-[30px] mt-3 text-[19px] mb-10">
        Make a Difference Today: Donate to old age homes!
      </p>




      {/* Card Section */}



      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        freeMode={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        
        modules={[Autoplay, Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          


        <div className="max-w-xs p-3 rounded-xl shadow-md bg-gray-200 mb-6">
        {/* Image Section */}
        <div className="relative">
          <img
            src={oldage1}
            alt="Humanitarian Charity"
            className="rounded-t-xl w-full h-64 object-cover"
          />
          <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
            <AiOutlineHeart className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Button Section */}
        <div className="flex justify-between p-2">
          <button className="flex items-center bg-black text-white text-xs font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-800">
            Donate now
            <AiOutlineArrowRight className="w-4 h-4 ml-2" />
          </button>
          <button className="bg-white text-gray-800 text-xs font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-300">
            Join volunteer
          </button>
        </div>

        {/* Description Section */}
        <div className="p-2 bg-white rounded-xl shadow-sm text-center">
          <h2 className="text-base font-semibold ml-2">Humanitarian Charity</h2>
          <p className="text-xs text-gray-600 ml-2">
            The donated amount to our charity will be provided to old age homes. For
            more information or to visit the trust for bigger donations, navigate to
            the link below.
          </p>
          <Link
            to="/big-donations"
            className="text-blue-600 text-xs font-medium underline hover:text-blue-800 ml-2"
          >
            for big donations click know more
          </Link>
        </div>
      </div>

        </SwiperSlide>





        <SwiperSlide>
          


        <div className="max-w-xs p-3 rounded-xl shadow-md bg-gray-200 mb-6">
        {/* Image Section */}
        <div className="relative">
          <img
            src={oldage1}
            alt="Humanitarian Charity"
            className="rounded-t-xl w-full h-64 object-cover"
          />
          <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
            <AiOutlineHeart className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Button Section */}
        <div className="flex justify-between p-2">
          <button className="flex items-center bg-black text-white text-xs font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-800">
            Donate now
            <AiOutlineArrowRight className="w-4 h-4 ml-2" />
          </button>
          <button className="bg-white text-gray-800 text-xs font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-300">
            Join volunteer
          </button>
        </div>

        {/* Description Section */}
        <div className="p-2 bg-white rounded-xl shadow-sm text-center">
          <h2 className="text-base font-semibold ml-2">Humanitarian Charity</h2>
          <p className="text-xs text-gray-600 ml-2">
            The donated amount to our charity will be provided to old age homes. For
            more information or to visit the trust for bigger donations, navigate to
            the link below.
          </p>
          <Link
            to="/big-donations"
            className="text-blue-600 text-xs font-medium underline hover:text-blue-800 ml-2"
          >
            for big donations click know more
          </Link>
        </div>
      </div>

        </SwiperSlide>




        <SwiperSlide>
          


        <div className="max-w-xs p-3 rounded-xl shadow-md bg-gray-200 mb-6">
        {/* Image Section */}
        <div className="relative">
          <img
            src={oldage1}
            alt="Humanitarian Charity"
            className="rounded-t-xl w-full h-64 object-cover"
          />
          <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
            <AiOutlineHeart className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Button Section */}
        <div className="flex justify-between p-2">
          <button className="flex items-center bg-black text-white text-xs font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-800">
            Donate now
            <AiOutlineArrowRight className="w-4 h-4 ml-2" />
          </button>
          <button className="bg-white text-gray-800 text-xs font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-300">
            Join volunteer
          </button>
        </div>

        {/* Description Section */}
        <div className="p-2 bg-white rounded-xl shadow-sm text-center">
          <h2 className="text-base font-semibold ml-2">Humanitarian Charity</h2>
          <p className="text-xs text-gray-600 ml-2">
            The donated amount to our charity will be provided to old age homes. For
            more information or to visit the trust for bigger donations, navigate to
            the link below.
          </p>
          <Link
            to="/big-donations"
            className="text-blue-600 text-xs font-medium underline hover:text-blue-800 ml-2"
          >
            for big donations click know more
          </Link>
        </div>
      </div>

        </SwiperSlide>




        <SwiperSlide>
          


        <div className="max-w-xs p-3 rounded-xl shadow-md bg-gray-200 mb-6">
        {/* Image Section */}
        <div className="relative">
          <img
            src={oldage1}
            alt="Humanitarian Charity"
            className="rounded-t-xl w-full h-64 object-cover"
          />
          <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
            <AiOutlineHeart className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Button Section */}
        <div className="flex justify-between p-2">
          <button className="flex items-center bg-black text-white text-xs font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-800">
            Donate now
            <AiOutlineArrowRight className="w-4 h-4 ml-2" />
          </button>
          <button className="bg-white text-gray-800 text-xs font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-300">
            Join volunteer
          </button>
        </div>

        {/* Description Section */}
        <div className="p-2 bg-white rounded-xl shadow-sm text-center">
          <h2 className="text-base font-semibold ml-2">Humanitarian Charity</h2>
          <p className="text-xs text-gray-600 ml-2">
            The donated amount to our charity will be provided to old age homes. For
            more information or to visit the trust for bigger donations, navigate to
            the link below.
          </p>
          <Link
            to="/big-donations"
            className="text-blue-600 text-xs font-medium underline hover:text-blue-800 ml-2"
          >
            for big donations click know more
          </Link>
        </div>
      </div>

        </SwiperSlide>
       
      </Swiper>













     

     




   






      </div>
      










   
  );
}
