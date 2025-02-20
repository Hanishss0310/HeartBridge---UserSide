import React from "react";
import { Link } from "react-router-dom";
import event1 from "./Images/event1.png";
import event2 from "./Images/events2.png";
import event3 from "./Images/events3.png";
import event4 from "./Images/events4.png";
import event5 from "./Images/events5.png";
import event6 from "./Images/events6.png";
import { FaPlus } from "react-icons/fa6";

function SecondCard() {
  return (
    <div className="pt-[150px] pl-28 font-serif flex gap-24 mb-24">
      {/* Card section */}

      <div className="w-[350px]">
        <img src={event4} alt="event banners" className="h-[250px] w-[350px]" />
        <p className="text-[30px] font-light pt-3">
          Summer villa camp -<br /> Banglore
        </p>
        <p className="text-gray-500 opacity-75 pt-5">
          Join the summer villa champ in mandavi to rise awareness about wastage
          of food
        </p>
        <hr className="opacity-30 border-black mt-5" />
        <p className="text-[18px] pt-5">Date, Time and Location</p>
        <p className="text-gray-500 opacity-75 pt-5">
          {" "}
          Nov 2024, 12th, 10:00 AM - 4:00 PM
        </p>
        <p className="text-gray-500 opacity-75 pt-5">
          Mahathma Gadhi Road banglore opposite to garuda squares
        </p>

        <div className="flex items-center pt-5">
          <p className="text-gray-500 opacity-75">View Location</p>
          <Link to="/" className="ml-6">
            <FaPlus />
          </Link>
        </div>
      </div>

      {/* card 2 */}

      <div className="w-[350px]">
        <img src={event5} alt="event banners" className="h-[250px] w-[350px]" />
        <p className="text-[30px] font-light pt-3">
          Summer villa camp -<br /> Banglore
        </p>
        <p className="text-gray-500 opacity-75 pt-5">
          Join the summer villa champ in mandavi to rise awareness about wastage
          of food
        </p>
        <hr className="opacity-30 border-black mt-5" />
        <p className="text-[18px] pt-5">Date, Time and Location</p>
        <p className="text-gray-500 opacity-75 pt-5">
          {" "}
          Nov 2024, 12th, 10:00 AM - 4:00 PM
        </p>
        <p className="text-gray-500 opacity-75 pt-5">
          Mahathma Gadhi Road banglore opposite to garuda squares
        </p>

        <div className="flex items-center pt-5">
          <p className="text-gray-500 opacity-75">View Location</p>
          <Link to="/" className="ml-6">
            <FaPlus />
          </Link>
        </div>
      </div>

      {/* Card 3 */}

      <div className="w-[350px]">
        <img src={event6} alt="event banners" className="h-[250px] w-[350px]" />
        <p className="text-[30px] font-light pt-3">
          Summer villa camp -<br /> Banglore
        </p>
        <p className="text-gray-500 opacity-75 pt-5">
          Join the summer villa champ in mandavi to rise awareness about wastage
          of food
        </p>
        <hr className="opacity-30 border-black mt-5" />
        <p className="text-[18px] pt-5">Date, Time and Location</p>
        <p className="text-gray-500 opacity-75 pt-5">
          {" "}
          Nov 2024, 12th, 10:00 AM - 4:00 PM
        </p>
        <p className="text-gray-500 opacity-75 pt-5">
          Mahathma Gadhi Road banglore opposite to garuda squares
        </p>

        <div className="flex items-center pt-5">
          <p className="text-gray-500 opacity-75">View Location</p>
          <Link to="/" className="ml-6">
            <FaPlus />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SecondCard;
