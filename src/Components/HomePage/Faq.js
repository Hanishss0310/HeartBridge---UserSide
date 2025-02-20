import React from 'react';
import { FiChevronDown } from 'react-icons/fi'; // Import dropdown icon

function Faq() {
  return (
    <div className="bg-[#0b3325] text-white p-10 min-h-auto" style={{ fontFamily: 'Poppins' }}>
      <h1 className="text-4xl font- mb-1 ">Frequently Asked Questions</h1>

      {/* Question 1 */}
      <div className="border-b border-gray-700 py-6 rounded-lg relative group">
        <div className="flex justify-between items-center cursor-pointer">
          <h2 className="text-xl font-semibold">What kind of charity are there, and how can I locate them?</h2>
          <FiChevronDown className="text-gray-400 text-2xl transition-transform duration-500 group-hover:rotate-180" />
        </div>
        <p className="max-h-0 overflow-hidden group-hover:max-h-96 transition-all duration-700 ease-in-out mt-3 text-gray-300 leading-relaxed">
          HeartBridge is focused on providing support to individuals and communities facing various challenges, such as
          poverty, health crises, education gaps, and natural disaster recovery. The charity works by connecting donors
          with those in need through donations, awareness campaigns, and volunteering opportunities.
        </p>
      </div>

      {/* Question 2 */}
      <div className="border-b border-gray-700 py-6 rounded-lg relative group mt-6">
        <div className="flex justify-between items-center cursor-pointer">
          <h2 className="text-xl font-semibold">How to do donations on this page?</h2>
          <FiChevronDown className="text-gray-400 text-2xl transition-transform duration-500 group-hover:rotate-180" />
        </div>
        <p className="max-h-0 overflow-hidden group-hover:max-h-96 transition-all duration-700 ease-in-out mt-3 text-gray-300 leading-relaxed">
          Donations can be made by navigating to the HeartBridge donation page. Select the campaign you wish to support,
          choose the amount, and follow the simple steps to complete your donation.
        </p>
      </div>

      {/* Question 3 */}
      <div className="border-b border-gray-700 py-6 rounded-lg relative group mt-6">
        <div className="flex justify-between items-center cursor-pointer">
          <h2 className="text-xl font-semibold">Can we add our trust on the HeartBridge site?</h2>
          <FiChevronDown className="text-gray-400 text-2xl transition-transform duration-500 group-hover:rotate-180" />
        </div>
        <p className="max-h-0 overflow-hidden group-hover:max-h-96 transition-all duration-700 ease-in-out mt-3 text-gray-300 leading-relaxed">
          Yes, HeartBridge allows trusted organizations to register and manage campaigns. Please contact our team for
          more information about trust registration requirements.
        </p>
      </div>

      {/* Question 4 */}
      <div className="border-b border-gray-700 py-6 rounded-lg relative group mt-6">
        <div className="flex justify-between items-center cursor-pointer">
          <h2 className="text-xl font-semibold">How to become a volunteer and get the badge in the site?</h2>
          <FiChevronDown className="text-gray-400 text-2xl transition-transform duration-500 group-hover:rotate-180" />
        </div>
        <p className="max-h-0 overflow-hidden group-hover:max-h-96 transition-all duration-700 ease-in-out mt-3 text-gray-300 leading-relaxed">
          To become a volunteer, sign up on our volunteer page, participate in campaigns, and earn a badge by completing
          at least three volunteer events.
        </p>
      </div>
    </div>
  );
}

export default Faq;
