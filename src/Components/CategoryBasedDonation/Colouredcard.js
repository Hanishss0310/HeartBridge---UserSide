import React from 'react'
import { useState } from 'react';

import clothdon1 from "../HomePage/Images/oldage4.png";
import clothdon2 from "../HomePage/Images/oldage3.png";
import clothdon3 from "../HomePage/Images/oldage2.png";
import { Link } from "react-router-dom";






function Colouredcard() {

    const [likeCount, setLikeCount] = useState(0); // Initial count set to 14k

    const handleLikeClick = () => {
      setLikeCount(likeCount + 1);
    };


  return (
    <div>
       {/* second card category */}

       <div className="flex justify-center gap-20 bg-white pb-16 pt-16">
        <div className="max-w-sm p-4 bg-pink-300 rounded-lg shadow-md flex flex-col space-y-2">
          {/* Image Section */}
          <img
            src={clothdon1} // Replace with actual image URL
            alt="Donation"
            className="w-full h-40 object-cover rounded-md"
          />

          {/* Content Section */}
          <h3 className="text-sm font-bold text-gray-800">
            Help them to look beautiful as us by donating cloths.
          </h3>

          <p className="text-xs text-gray-600">
            Help our brothers and sisters to look beautiful by donating
            necessary clothes or helping them purchase them.
          </p>

          {/* Footer Section */}
          <div className="flex items-center justify-between text-xs mt-2">
            <Link
              to="/donate"
              className="text-blue-600 font-medium hover:underline"
            >
              know more
            </Link>
            <div
              className="flex items-center cursor-pointer"
              onClick={handleLikeClick}
            >
              <span className="text-red-600 text-sm">❤️</span>
              <span className="ml-1 text-gray-700">
                {likeCount.toLocaleString()} Likes
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-sm p-4 bg-red-200 rounded-lg shadow-md flex flex-col space-y-2">
          {/* Image Section */}
          <img
            src={clothdon3} // Replace with actual image URL
            alt="Donation"
            className="w-full h-40 object-cover rounded-md"
          />

          {/* Content Section */}
          <h3 className="text-sm font-bold text-gray-800">
            Help them to look beautiful as us by donating cloths.
          </h3>

          <p className="text-xs text-gray-600">
            Help our brothers and sisters to look beautiful by donating
            necessary clothes or helping them purchase them.
          </p>

          {/* Footer Section */}
          <div className="flex items-center justify-between text-xs mt-2">
            <Link
              to="/donate"
              className="text-blue-600 font-medium hover:underline"
            >
              know more
            </Link>
            <div
              className="flex items-center cursor-pointer"
              onClick={handleLikeClick}
            >
              <span className="text-red-600 text-sm">❤️</span>
              <span className="ml-1 text-gray-700">
                {likeCount.toLocaleString()} Likes
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-sm p-4 bg-violet-300 rounded-lg shadow-md flex flex-col space-y-2">
          {/* Image Section */}
          <img
            src={clothdon2} // Replace with actual image URL
            alt="Donation"
            className="w-full h-40 object-cover rounded-md"
          />

          {/* Content Section */}
          <h3 className="text-sm font-bold text-gray-800">
            Help them to look beautiful as us by donating cloths.
          </h3>

          <p className="text-xs text-gray-600">
            Help our brothers and sisters to look beautiful by donating
            necessary clothes or helping them purchase them.
          </p>

          {/* Footer Section */}
          <div className="flex items-center justify-between text-xs mt-2">
            <Link
              to="/donate"
              className="text-blue-600 font-medium hover:underline"
            >
              know more
            </Link>
            <div
              className="flex items-center cursor-pointer"
              onClick={handleLikeClick}
            >
              <span className="text-red-600 text-sm">❤️</span>
              <span className="ml-1 text-gray-700">
                {likeCount.toLocaleString()} Likes
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Colouredcard
