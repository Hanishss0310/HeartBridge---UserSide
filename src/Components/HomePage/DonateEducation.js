import React from "react";
import  { useRef } from "react";
import { GoArrowRight } from "react-icons/go";
import Organization1 from "./Images/organization1.png";
import Organization2 from "./Images/organization2.png";
import Organization3 from "./Images/organization3.png";
import Organization4 from "./Images/organization4.png";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';



function Donateeducation() {
  const organizationRef = useRef(null);

  const handleScrollRight = () => {
    if (organizationRef.current) {
      organizationRef.current.scrollLeft += 330;
    }
  };

  const handleScrollLeft = () => {
    if (organizationRef.current) {
      organizationRef.current.scrollLeft -= 330;
    }
  };

  return (
    <div className="font-serif shadow-md bg-gray-200">
      {/* Title Section */}
      <div className="flex">
        <p className="text-[30px] mt-[20px] font-medium pl-[30px]">
          Help them to get educated as us.
        </p>

        <Link
  to="/view-all"
  className="text-lg font-semibold mt-[39px] ml-[820px] cursor-pointer text-grey-600 hover:text-blue-800 "
>
  View All <GoArrowRight className="inline-block ml-1"/>
</Link>
      </div>

      <p className="opacity-40 pl-[30px] mt-3 text-[19px] mb-10">
        Make a Difference Today: Donate to a educstion Now!
      </p>

      {/* Organization Cards */}
      

      <Swiper navigation={true} 
        slidesPerView={1}
        spaceBetween={20}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >



<SwiperSlide className="bg-gray-200" style={{backgroundColor: '#e4e6eb'}}>
<div className="max-w-xs p-2 rounded-xl shadow-md bg-white mb-6">
    {/* <!-- Image Section --> */}
    <div className="relative">
      <img
        src={Organization1}
        alt="Humanitarian Charity"
        className="rounded-t-xl w-full h-60 object-cover mt-2"
      />
      <button
        className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow hover:bg-gray-100"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-5 h-5 text-gray-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </button>
    </div>

    {/* <!-- Button Section --> */}
    <div className="flex justify-between p-2">
      <button
        className="flex items-center bg-black text-white text-sm font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-800"
      >
        Donate now
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-4 h-4 ml-2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 5l7 7-7 7M5 12h14"
          />
        </svg>
      </button>

      <button
        className="bg-gray-200 text-gray-800 text-sm font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-300"
      >
        Join volunteer
      </button>
    </div>

    {/* <!-- Description Section --> */}
    <div className="p-2">
      <h2 className="text-md font-semibold">Humanitarian Charity</h2>
      <p className="text-sm text-gray-600">
        The donated amount to our charity will be provided to old age homes. For
        more information or to visit the trust for bigger donations, navigate to
        the link below.
      </p>
      <a
        href="#"
        className="text-blue-600 text-sm font-medium underline hover:text-blue-800"
      >
        for big donations click know more
      </a>
    </div>
  </div>
</SwiperSlide>





<SwiperSlide className="bg-gray-200" style={{backgroundColor: '#e4e6eb'}}>
<div className="max-w-xs p-2 rounded-xl shadow-md bg-white mb-6">
    {/* <!-- Image Section --> */}
    <div className="relative">
      <img
        src={Organization2}
        alt="Humanitarian Charity"
        className="rounded-t-xl w-full h-60 object-cover mt-2"
      />
      <button
        className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow hover:bg-gray-100"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-5 h-5 text-gray-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </button>
    </div>

    {/* <!-- Button Section --> */}
    <div className="flex justify-between p-2">
      <button
        className="flex items-center bg-black text-white text-sm font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-800"
      >
        Donate now
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-4 h-4 ml-2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 5l7 7-7 7M5 12h14"
          />
        </svg>
      </button>

      <button
        className="bg-gray-200 text-gray-800 text-sm font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-300"
      >
        Join volunteer
      </button>
    </div>

    {/* <!-- Description Section --> */}
    <div className="p-2">
      <h2 className="text-md font-semibold">Humanitarian Charity</h2>
      <p className="text-sm text-gray-600">
        The donated amount to our charity will be provided to old age homes. For
        more information or to visit the trust for bigger donations, navigate to
        the link below.
      </p>
      <a
        href="#"
        className="text-blue-600 text-sm font-medium underline hover:text-blue-800"
      >
        for big donations click know more
      </a>
    </div>
  </div>
</SwiperSlide>




<SwiperSlide className="bg-gray-200" style={{backgroundColor: '#e4e6eb'}}>
  <div className="max-w-xs p-2 rounded-xl shadow-md bg-white mb-6">
    {/* <!-- Image Section --> */}
    <div className="relative">
      <img
        src={Organization1}
        alt="Humanitarian Charity"
        className="rounded-t-xl w-full h-60 object-cover mt-2"
      />
      <button
        className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow hover:bg-gray-100"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-5 h-5 text-gray-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </button>
    </div>

    {/* <!-- Button Section --> */}
    <div className="flex justify-between p-2">
      <button
        className="flex items-center bg-black text-white text-sm font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-800"
      >
        Donate now
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-4 h-4 ml-2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 5l7 7-7 7M5 12h14"
          />
        </svg>
      </button>

      <button
        className="bg-gray-200 text-gray-800 text-sm font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-300"
      >
        Join volunteer
      </button>
    </div>

    {/* <!-- Description Section --> */}
    <div className="p-2">
      <h2 className="text-md font-semibold">Humanitarian Charity</h2>
      <p className="text-sm text-gray-600">
        The donated amount to our charity will be provided to old age homes. For
        more information or to visit the trust for bigger donations, navigate to
        the link below.
      </p>
      <a
        href="#"
        className="text-blue-600 text-sm font-medium underline hover:text-blue-800"
      >
        for big donations click know more
      </a>
    </div>
  </div>
</SwiperSlide>









<SwiperSlide className="bg-gray-200" style={{backgroundColor: '#e4e6eb'}}>
  <div className="max-w-xs p-2 rounded-xl shadow-md bg-white mb-6">
    {/* <!-- Image Section --> */}
    <div className="relative">
      <img
        src={Organization4}
        alt="Humanitarian Charity"
        className="rounded-t-xl w-full h-60 object-cover mt-2"
      />
      <button
        className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow hover:bg-gray-100"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-5 h-5 text-gray-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </button>
    </div>

    {/* <!-- Button Section --> */}
    <div className="flex justify-between p-2">
      <button
        className="flex items-center bg-black text-white text-sm font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-800"
      >
        Donate now
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-4 h-4 ml-2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 5l7 7-7 7M5 12h14"
          />
        </svg>
      </button>

      <button
        className="bg-gray-200 text-gray-800 text-sm font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-300"
      >
        Join volunteer
      </button>
    </div>

    {/* <!-- Description Section --> */}
    <div className="p-2">
      <h2 className="text-md font-semibold">Humanitarian Charity</h2>
      <p className="text-sm text-gray-600">
        The donated amount to our charity will be provided to old age homes. For
        more information or to visit the trust for bigger donations, navigate to
        the link below.
      </p>
      <a
        href="#"
        className="text-blue-600 text-sm font-medium underline hover:text-blue-800"
      >
        for big donations click know more
      </a>
    </div>
  </div>
</SwiperSlide>


</Swiper>
       
    </div>
  );
}

export default Donateeducation;
