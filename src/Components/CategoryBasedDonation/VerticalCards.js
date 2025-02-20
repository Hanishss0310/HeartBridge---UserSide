import React from 'react'
import Organization1 from "./Images/organization1.png";
import Organization2 from "./Images/organization2.png";
import Organization3 from "./Images/organization3.png";
import Organization4 from "./Images/organization4.png";
import { Link } from "react-router-dom";




function VerticalCards() {
  return (
    <div className='bg-gray-100 pt-5 '>
       {/* Card one section Cards will be updated more based on fed */}

       <div className="mt-12 flex pb-12">
        <div className="max-w-[350px] mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">
          <div className="relative">
            <img
              src={Organization1}
              alt="Humanitarian Charity"
              className="w-full h-72 object-cover rounded-t-2xl"
            />
            <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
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

          <div className="flex justify-between p-4">
            <button className="flex items-center bg-gray-100 text-gray-800 text-sm font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-gray-200">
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

            <button className="bg-black text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-gray-800">
              Join volunteer
            </button>
          </div>

          <div className="px-4 pb-4">
            <h2 className="text-lg font-semibold mb-2">Humanitarian Charity</h2>
            <p className="text-sm text-gray-600 mb-3">
              The donated amount to our charity will be provided to old age
              homes. For more information or to visit the trust for bigger
              donations, navigate to the link below.
            </p>
            <a
              href="#"
              className="text-blue-600 text-sm font-medium underline hover:text-blue-800"
            >
              for big donations click know more
            </a>
          </div>
        </div>

        {/* Card 2 */}

        <div className="max-w-[350px] mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">
          <div className="relative">
            <img
              src={Organization2}
              alt="Humanitarian Charity"
              className="w-full h-72 object-cover rounded-t-2xl"
            />
            <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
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

          <div className="flex justify-between p-4">
            <button className="flex items-center bg-gray-100 text-gray-800 text-sm font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-gray-200">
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

            <button className="bg-black text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-gray-800">
              Join volunteer
            </button>
          </div>

          <div className="px-4 pb-4">
            <h2 className="text-lg font-semibold mb-2">Humanitarian Charity</h2>
            <p className="text-sm text-gray-600 mb-3">
              The donated amount to our charity will be provided to old age
              homes. For more information or to visit the trust for bigger
              donations, navigate to the link below.
            </p>
            <a
              href="#"
              className="text-blue-600 text-sm font-medium underline hover:text-blue-800"
            >
              for big donations click know more
            </a>
          </div>
        </div>

        {/* card 3 */}

        <div className="max-w-[350px] mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">
          <div className="relative">
            <img
              src={Organization3}
              alt="Humanitarian Charity"
              className="w-full h-72 object-cover rounded-t-2xl"
            />
            <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100">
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

          <div className="flex justify-between p-4">
            <button className="flex items-center bg-gray-100 text-gray-800 text-sm font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-gray-200">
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

            <button className="bg-black text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-gray-800">
              Join volunteer
            </button>
          </div>

          <div className="px-4 pb-4">
            <h2 className="text-lg font-semibold mb-2">Humanitarian Charity</h2>
            <p className="text-sm text-gray-600 mb-3">
              The donated amount to our charity will be provided to old age
              homes. For more information or to visit the trust for bigger
              donations, navigate to the link below.
            </p>
            <a
              href="#"
              className="text-blue-600 text-sm font-medium underline hover:text-blue-800"
            >
              for big donations click know more
            </a>
          </div>
        </div>
      </div>

    </div>
  )
}

export default VerticalCards
