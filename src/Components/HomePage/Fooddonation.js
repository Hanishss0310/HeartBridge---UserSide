import React from 'react';
import { Link } from 'react-router-dom';
import { GoArrowRight } from "react-icons/go";
import oldage1 from '../HomePage/Images/oldage1.png';
import { AiOutlineHeart, AiOutlineArrowRight } from "react-icons/ai";
import clothdon1 from '../HomePage/Images/clothdonation1.png';
import oldage4 from '../HomePage/Images/oldage4.png';
import oldage3 from '../HomePage/Images/oldage3.png';
import oldage2 from '../HomePage/Images/oldage2.png';   
import  { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

import '../HomePage/oldagehomes.css';

// import required modules
import { Autoplay, Pagination } from 'swiper/modules';



function Fooddonation() {

  const [likeCount, setLikeCount] = useState(0); // Initial count set to 14k

  const handleLikeClick = () => {
    setLikeCount(likeCount + 1);
  };




  return (
    <div className='pb-6 pt-6' style={{fontFamily: 'Poppins'}}>
          {/* Title Section */}
          <div className="flex">
            <p className="text-[30px] mt-[20px] font-medium pl-[30px]">
              Provide food for people in hunger.
            </p>
            <Link
              to="/view-all"
              className="text-lg font-semibold mt-[39px] ml-[750px] cursor-pointer text-grey-600 hover:text-blue-800"
            >
              View All <GoArrowRight className="inline-block ml-1" />
            </Link>
          </div>
    
          <p className="opacity-40 pl-[30px] mt-3 text-[19px] mb-10">
            Make a Difference Today: by providing food to those who in need!
          </p>
    

        {/* Card Section */}

    <div className='mb-8'>
         <Swiper 
                slidesPerView={3}
                spaceBetween={30}
                freeMode={true}
                autoplay={{
                  delay: 10500,
                  disableOnInteraction: false,
                }}
                pagination={{
                  clickable: true,
                }}
                
                modules={[Autoplay]}
                className="mySwiper"
              >
                <SwiperSlide>
                  
        
        
                <div className="max-w-sm p-4 bg-pink-300 rounded-lg shadow-md flex flex-col space-y-2">
      {/* Image Section */}
      <img
        src={clothdon1} // Replace with actual image URL
        alt="Donation"
        className="w-full h-28 object-cover rounded-md"
      />

      {/* Content Section */}
      <h3 className="text-sm font-bold text-gray-800">
        Help them to look beautiful as us by donating cloths.
      </h3>

      <p className="text-xs text-gray-600">
        Help our brothers and sisters to look beautiful by donating necessary
        clothes or helping them purchase them.
      </p>

      {/* Footer Section */}
      <div className="flex items-center justify-between text-xs mt-2">
      <Link to="/donate" className="text-blue-600 font-medium hover:underline">
  know more
</Link>
         <div className="flex items-center cursor-pointer" onClick={handleLikeClick}>
      <span className="text-red-600 text-sm">❤️</span>
      <span className="ml-1 text-gray-700">{likeCount.toLocaleString()} Likes</span>
    </div>
      </div>
    </div>
                </SwiperSlide>
        
        

                <SwiperSlide>
                  
        
        
                  <div className="max-w-sm p-4 bg-red-200 rounded-lg shadow-md flex flex-col space-y-2">
        {/* Image Section */}
        <img
          src={clothdon1} // Replace with actual image URL
          alt="Donation"
          className="w-full h-28 object-cover rounded-md"
        />
  
        {/* Content Section */}
        <h3 className="text-sm font-bold text-gray-800">
          Help them to look beautiful as us by donating cloths.
        </h3>
  
        <p className="text-xs text-gray-600">
          Help our brothers and sisters to look beautiful by donating necessary
          clothes or helping them purchase them.
        </p>
  
        {/* Footer Section */}
        <div className="flex items-center justify-between text-xs mt-2">
        <Link to="/donate" className="text-blue-600 font-medium hover:underline">
  know more
</Link>
<div className="flex items-center cursor-pointer" onClick={handleLikeClick}>
      <span className="text-red-600 text-sm">❤️</span>
      <span className="ml-1 text-gray-700">{likeCount.toLocaleString()} Likes</span>
    </div>
        </div>
      </div>
                  </SwiperSlide>





                  <SwiperSlide>
                  
        
        
                <div className="max-w-sm p-4 bg-violet-300 rounded-lg shadow-md flex flex-col space-y-2">
      {/* Image Section */}
      <img
        src={clothdon1} // Replace with actual image URL
        alt="Donation"
        className="w-full h-28 object-cover rounded-md"
      />

      {/* Content Section */}
      <h3 className="text-sm font-bold text-gray-800">
        Help them to look beautiful as us by donating cloths.
      </h3>

      <p className="text-xs text-gray-600">
        Help our brothers and sisters to look beautiful by donating necessary
        clothes or helping them purchase them.
      </p>

      {/* Footer Section */}
      <div className="flex items-center justify-between text-xs mt-2">
      <Link to="/donate" className="text-blue-600 font-medium hover:underline">
  know more
</Link>
<div className="flex items-center cursor-pointer" onClick={handleLikeClick}>
      <span className="text-red-600 text-sm">❤️</span>
      <span className="ml-1 text-gray-700">{likeCount.toLocaleString()} Likes</span>
    </div>
      </div>
    </div>
                </SwiperSlide>




                <SwiperSlide>
                  
        
        
                <div className="max-w-sm p-4 bg-blue-300 rounded-lg shadow-md flex flex-col space-y-2">
      {/* Image Section */}
      <img
        src={clothdon1} // Replace with actual image URL
        alt="Donation"
        className="w-full h-28 object-cover rounded-md"
      />

      {/* Content Section */}
      <h3 className="text-sm font-bold text-gray-800">
        Help them to look beautiful as us by donating cloths.
      </h3>

      <p className="text-xs text-gray-600">
        Help our brothers and sisters to look beautiful by donating necessary
        clothes or helping them purchase them.
      </p>

      {/* Footer Section */}
      <div className="flex items-center justify-between text-xs mt-2">
      <Link to="/donate" className="text-blue-600 font-medium hover:underline">
  know more
</Link>
<div className="flex items-center cursor-pointer" onClick={handleLikeClick}>
      <span className="text-red-600 text-sm">❤️</span>
      <span className="ml-1 text-gray-700">{likeCount.toLocaleString()} Likes</span>
    </div>
      </div>
    </div>
                </SwiperSlide>



                <SwiperSlide>
                  
        
        
                <div className="max-w-sm p-4 bg-teal-500 rounded-lg shadow-md flex flex-col space-y-2">
      {/* Image Section */}
      <img
        src={clothdon1} // Replace with actual image URL
        alt="Donation"
        className="w-full h-28 object-cover rounded-md"
      />

      {/* Content Section */}
      <h3 className="text-sm font-bold text-gray-800">
        Help them to look beautiful as us by donating cloths.
      </h3>

      <p className="text-xs text-gray-600">
        Help our brothers and sisters to look beautiful by donating necessary
        clothes or helping them purchase them.
      </p>

      {/* Footer Section */}
      <div className="flex items-center justify-between text-xs mt-2">
        <Link to="/donate" className="text-blue-600 font-medium hover:underline">
  know more
</Link>
<div className="flex items-center cursor-pointer" onClick={handleLikeClick}>
      <span className="text-red-600 text-sm">❤️</span>
      <span className="ml-1 text-gray-700">{likeCount.toLocaleString()} Likes</span>
    </div>
      </div>
    </div>
                </SwiperSlide>




                <SwiperSlide>
                  
        
        
                <div className="max-w-sm p-4 bg-indigo-300 rounded-lg shadow-md flex flex-col space-y-2">
      {/* Image Section */}
      <img
        src={clothdon1} // Replace with actual image URL
        alt="Donation"
        className="w-full h-28 object-cover rounded-md"
      />

      {/* Content Section */}
      <h3 className="text-sm font-bold text-gray-800">
        Help them to look beautiful as us by donating cloths.
      </h3>

      <p className="text-xs text-gray-600">
        Help our brothers and sisters to look beautiful by donating necessary
        clothes or helping them purchase them.
      </p>

      {/* Footer Section */}
      <div className="flex items-center justify-between text-xs mt-2">
      <Link to="/donate" className="text-blue-600 font-medium hover:underline">
  know more
</Link>
<div className="flex items-center cursor-pointer" onClick={handleLikeClick}>
      <span className="text-red-600 text-sm">❤️</span>
      <span className="ml-1 text-gray-700">{likeCount.toLocaleString()} Likes</span>
    </div>
    </div>
    </div>
                </SwiperSlide>
        


          </Swiper>
        


          </div>
        

      
    </div>
  )
}

export default Fooddonation
