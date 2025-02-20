import React, { useState } from "react";
import b2 from "./Images/blog2.png";

function Cardsposts() {
  // State to keep track of the number of likes
  const [likes, setLikes] = useState(0);

  // Function to handle like button click
  const handleLikeClick = () => {
    setLikes((prevLikes) => prevLikes + 1);
  };

  return (
    <div style={{ fontFamily: "Poppins" }} className="pl-[280px] pt-10">
      {/* Cards section */}
      <div className="flex flex-wrap gap-10">
        {/* First card */}
        <div className="w-[450px] mb-10">
          <img src={b2} alt="event banners" className="h-[250px] w-[400px]" />
          <p className="text-[20px] font-medium pt-3 w-[400px]">
            Summer villa camp held on August
            <br /> by Samira Champain
          </p>
          <p className="text-gray-500 opacity-75 pt-5 w-[400px]">
            Food waste is a significant global issue, with approximately 30-40%
            of the U.S. food supply wasted annually.
          </p>
          {/* Like button and counter */}
          <div className="pt-5 flex items-center">
            <button
              onClick={handleLikeClick}
              className="flex items-center text-red-600 text-sm focus:outline-none"
            >
              ❤️
            </button>
            <span className="ml-1 text-gray-700">
              {likes.toLocaleString()} {likes === 1 ? "Like" : "Likes"}
            </span>
          </div>
        </div>

        {/* Second card */}
        <div className="w-[450px] mb-10">
          <img src={b2} alt="event banners" className="h-[250px] w-[400px]" />
          <p className="text-[20px] font-medium pt-3 w-[400px]">
            Summer villa camp held on August
            <br /> by Samira Champain
          </p>
          <p className="text-gray-500 opacity-75 pt-5 w-[400px]">
            Food waste is a significant global issue, with approximately 30-40%
            of the U.S. food supply wasted annually.
          </p>
          {/* Like button and counter */}
          <div className="pt-5 flex items-center">
            <button
              onClick={handleLikeClick}
              className="flex items-center text-red-600 text-sm focus:outline-none"
            >
              ❤️
            </button>
            <span className="ml-1 text-gray-700">
              {likes.toLocaleString()} {likes === 1 ? "Like" : "Likes"}
            </span>
          </div>
        </div>

        {/* Third card */}
        <div className="w-[450px] mb-10">
          <img src={b2} alt="event banners" className="h-[250px] w-[400px]" />
          <p className="text-[20px] font-medium pt-3 w-[400px]">
            Autumn forest retreat in October
            <br /> by John Doe
          </p>
          <p className="text-gray-500 opacity-75 pt-5 w-[400px]">
            Forest retreats can help in reducing stress and improving mental health.
          </p>
          {/* Like button and counter */}
          <div className="pt-5 flex items-center">
            <button
              onClick={handleLikeClick}
              className="flex items-center text-red-600 text-sm focus:outline-none"
            >
              ❤️
            </button>
            <span className="ml-1 text-gray-700">
              {likes.toLocaleString()} {likes === 1 ? "Like" : "Likes"}
            </span>
          </div>
        </div>

        {/* Fourth card */}
        <div className="w-[450px] mb-10">
          <img src={b2} alt="event banners" className="h-[250px] w-[400px]" />
          <p className="text-[20px] font-medium pt-3 w-[400px]">
            Winter skiing event in December
            <br /> by Jane Smith
          </p>
          <p className="text-gray-500 opacity-75 pt-5 w-[400px]">
            Winter sports can boost physical fitness and provide a thrilling experience.
          </p>
          {/* Like button and counter */}
          <div className="pt-5 flex items-center">
            <button
              onClick={handleLikeClick}
              className="flex items-center text-red-600 text-sm focus:outline-none"
            >
              ❤️
            </button>
            <span className="ml-1 text-gray-700">
              {likes.toLocaleString()} {likes === 1 ? "Like" : "Likes"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cardsposts;
