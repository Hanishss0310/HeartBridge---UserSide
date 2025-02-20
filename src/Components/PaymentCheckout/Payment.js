import React from 'react';
import { Link } from 'react-router-dom';

function Payment() {
  return (
    <div className="bg-gray-100 h-screen p-[100px]" style={{ fontFamily: 'Poppins' }}>
      <div className="flex gap-40 items-center justify-center bg-white shadow-xl rounded-lg p-8">
        <div>
          <h1 className="text-black font-semibold text-2xl">HeartBridge</h1>
          <p className="text-gray-500 opacity-70 text-[12px] pt-5">Customer Information</p>

          {/* Form Section */}
          <div className="mt-7">
            <form className="max-w-md mx-auto">
              <div className="relative z-0 w-full mb-5 group">
                <input
                  type="email"
                  name="floating_email"
                  id="floating_email"
                  className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor="floating_email"
                  className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 peer-focus:text-blue-600"
                >
                  Email address
                </label>
              </div>

              <div className="relative z-0 w-full mb-5 group">
                <input
                  type="text"
                  name="floating_name"
                  id="floating_name"
                  className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor="floating_name"
                  className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 peer-focus:text-blue-600"
                >
                  Enter your full name
                </label>
              </div>

              <div className="relative z-0 w-full mb-5 group">
                <input
                  type="text"
                  name="floating_mobile"
                  id="floating_mobile"
                  className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor="floating_mobile"
                  className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 peer-focus:text-blue-600"
                >
                  Mobile number
                </label>
              </div>

              <div className="grid md:grid-cols-2 md:gap-6">
                <div className="relative z-0 w-full mb-5 group">
                  <input
                    type="text"
                    name="floating_location"
                    id="floating_location"
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    placeholder=" "
                    required
                  />
                  <label
                    htmlFor="floating_location"
                    className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 peer-focus:text-blue-600"
                  >
                    Location
                  </label>
                </div>

                <div className="relative z-0 w-full mb-5 group">
                  <input
                    type="text"
                    name="floating_pincode"
                    id="floating_pincode"
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    placeholder=" "
                    required
                  />
                  <label
                    htmlFor="floating_pincode"
                    className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 peer-focus:text-blue-600"
                  >
                    Pin Code
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Payment Button */}
          <hr className="w-48 h-1 mx-auto my-4 bg-gray-100 border-0 rounded-sm dark:bg-gray-700" />
          <Link
            to="/payment"
            className="inline-block text-center mt-1 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-6 py-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 w-full"
          >
            Make Payment
          </Link>
        </div>

        {/* Second Category */}
        <div className="w-[500px] ml-10 bg-white shadow-lg rounded-2xl p-6">
          {/* Total Amount Section */}
          <div className="text-center mb-6">
            <h3 className="text-gray-600 text-lg font-medium">Total amount</h3>
            <p className="text-4xl font-bold text-blue-600">160.00</p>
            <div className="flex items-center justify-center mt-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="green"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4M20 12a8 8 0 11-16 0 8 8 0 0116 0z"
                />
              </svg>
              <span className="ml-2 text-gray-500">Secure Payment</span>
            </div>
          </div>

          <hr className="my-4" />

          {/* Order Summary Section */}
          <div>
            <h4 className="text-gray-500 font-medium mb-4">Order Summary</h4>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold">Nike Dunk High Retro</p>
                <p className="text-gray-500 text-sm">Size US 7</p>
              </div>
              <p className="font-medium">140.00</p>
            </div>

            <div className="flex justify-between items-center mt-4">
              <p className="text-gray-500">Subtotal</p>
              <p className="font-medium">140.00</p>
            </div>

            <div className="flex justify-between items-center mt-2">
              <p className="text-gray-500">Shipping</p>
              <p className="font-medium">20.00</p>
            </div>

            <hr className="my-4" />

            <div className="flex justify-between items-center font-semibold">
              <p>Total</p>
              <p className="text-blue-600">160.00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
