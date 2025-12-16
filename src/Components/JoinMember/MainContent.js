import React from "react";
import { GoArrowLeft } from "react-icons/go";
import { Link } from "react-router-dom";
import logo1 from "./Images/logoblack.jpeg";
import logo2 from "./Images/nwe.png";
import PaymentIndex from "../PaymentCheckout/PaymentIndex";


function MainContent() {
  return (
    <div
      className="mt-[100px] pb-[100px] ml-[80px]"
      style={{ fontFamily: "poppins" }}
    >
      {/* Content before footer and after navbar section */}

      <div className="flex gap-20">
        <div className="bg-[#f0f0f0] w-[800px] rounded-xl h-[600px]">
          <div className="flex items-center pt-2 pl-2">
            {/* Smaller cylinder-shaped button with arrow icon */}
            <Link
              to="/"
              className="flex items-center justify-center px-3 py-1.5 bg-gray-200 rounded-full shadow hover:bg-gray-300 hover:shadow-md transition-all"
            >
              <GoArrowLeft size={18} className="text-gray-800" />
            </Link>

            {/* Text aligned next to the button */}
            <span className="ml-3 text-gray-800 font-poppins font-medium">
              Home
            </span>
          </div>

          <p className=" mt-40 text-[20px] ml-5">
            Join <span className="font-bold">HeartBridge</span> now to become
            one of us.
          </p>
          <p className=" mt-2 text-[13px] ml-5 text-gray-500 opacity-70">
            Get HeartBridge badge now by joinung us{" "}
          </p>

          {/* another card section */}
          <div className="flex  mt-10 bg-[#ffffff] h-[100px] ml-5 mr-6 rounded-xl shadow-xl">
            <img
              src={logo1}
              alt="image"
              className="h-[60px] w-[135px] mt-5 ml-6"
            />
            <p
              className="text-[15px] mt-10 ml-5"
              style={{ fontFamily: "Delius, serif" }}
            >
              Join HeartBridge and become our member in all activities
            </p>

            <div className="flex items-center justify-start">
              <div className="flex items-center justify-start">
                <Link
                  to="/PaymentIndex"
                  className="ml-10 mt-2 bg-black px-4 py-1.5 rounded-full text-white border border-transparent transition-all duration-300 ease-in-out hover:bg-white hover:text-black hover:border-black shadow-sm text-sm"
                >
                  Join Now
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Second paragrapgh section */}

        <div className="">
            <div className="pl-12 mt-24">
            <img
            src={logo2}
            alt="image"
            className="h-[150px] w-[235px] pt-7 pl-10"
          />
            </div>
          
          <p className="text-white text-[20px] text-center"  style={{ fontFamily: "Delius, serif" }}>
            The registration fees given while joining as<br/> members for HeartBridge
            will be used for<br/> the activities which are performed by the <br/>
            HeartBridge and the members of in us will<br/> be recognized in
            activities and champaigns<br/> performed by us.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MainContent;
