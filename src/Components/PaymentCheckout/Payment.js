// Frontend (React Payment Component - assuming this is where your form is)
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Payment() {
  const [formData, setFormData] = useState({
    floating_email: '',
    floating_name: '',
    floating_mobile: '',
    floating_location: '',
    floating_pincode: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3001/api/volunteer/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log('Volunteer information submitted successfully!');
        // Optionally, redirect the user or show a success message
        setFormData({
          floating_email: '',
          floating_name: '',
          floating_mobile: '',
          floating_location: '',
          floating_pincode: '',
        }); // Clear the form
      } else {
        console.error('Failed to submit volunteer information.');
        const errorData = await response.json();
        console.error(errorData);
        // Optionally, show an error message to the user
      }
    } catch (error) {
      console.error('There was an error submitting the form:', error);
      // Optionally, show an error message to the user
    }
  };

  return (
    <div className="bg-gray-100 h-screen p-[100px]" style={{ fontFamily: 'Poppins' }}>
      <div className="flex gap-40 items-center justify-center bg-white shadow-xl rounded-lg p-8">
        <div>
          <h1 className="text-black font-semibold text-2xl">HeartBridge</h1>
          <p className="text-gray-500 opacity-70 text-[12px] pt-5">Volunteer Information</p>

          {/* Form Section */}
          <div className="mt-7">
            <form className="max-w-md mx-auto" onSubmit={handleSubmit}>
              <div className="relative z-0 w-full mb-5 group">
                <input
                  type="email"
                  name="floating_email"
                  id="floating_email"
                  className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=" "
                  required
                  value={formData.floating_email}
                  onChange={handleChange}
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
                  value={formData.floating_name}
                  onChange={handleChange}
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
                  value={formData.floating_mobile}
                  onChange={handleChange}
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
                    value={formData.floating_location}
                    onChange={handleChange}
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
                    value={formData.floating_pincode}
                    onChange={handleChange}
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

          {/* Payment Button (You might want to rename this or adjust the link) */}
        </div>




        {/* Second Category (You might want to remove this or adjust it) */}
        <div className="w-[500px] ml-10 bg-white shadow-lg rounded-2xl p-6">
        

    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
      {/* Title */}
      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-800">Donation Summary</h2>
        <p className="text-md text-gray-600 mt-1">Thank you for supporting our cause!</p>
      </div>

      {/* Trust and Purpose */}
      <div className="mt-6 space-y-2 text-sm text-gray-700">
        <div className="flex justify-between">
          <span className="font-semibold">Trust:</span>
          <span>Helping Hands Trust</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Purpose:</span>
          <span>Support for Education</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Donor:</span>
          <span>{formData.floating_name || 'John Doe'}</span>
        </div>
            </div>

            {/* Divider */}
      <hr className="my-6" />

      {/* Donation Breakdown */}
      <div className="space-y-4 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-700">Subtotal</span>
          <span className="text-gray-900">$125.00</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-700">Taxes</span>
          <span className="text-gray-900">$0.00</span>
        </div>
        <div className="flex justify-between font-bold text-base">
          <span>Order Total</span>
          <span>$125.00</span>
        </div>
      </div>

      {/* Button */}
      <button
        className="w-full mt-6 bg-rose-600 hover:bg-rose-700 text-white font-semibold py-2 rounded-lg transition"
      >
        Proceed to Pay
      </button>
    </div>

        </div>
      </div>
    </div>
  );
}

export default Payment;