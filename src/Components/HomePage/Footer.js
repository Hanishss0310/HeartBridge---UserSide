import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-pink-100 text-gray-700 py-10 px-4" style={{ fontFamily: 'Poppins' }}>
      <div className="max-w-screen-xl mx-auto">
        {/* Top section with address and contact */}
        <div className="flex flex-wrap justify-between items-start mb-10 gap-6">
          <div className="w-full md:w-auto">
            <h3 className="text-red-500 text-xl font-bold mb-2">Full address</h3>
            <p className="text-sm leading-6">
              Vijayanagara Badavana 2nd stage<br />
              Hassan, Karnataka 573291
            </p>
          </div>

          <div className="w-full md:w-auto">
            <h3 className="text-orange-500 text-xl font-bold mb-2">Phone Number</h3>
            <p className="text-sm leading-6">9449201025, 9449273020</p>
          </div>

          <div className="w-full md:w-auto flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-l-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <button className="bg-purple-500 text-white px-4 rounded-r-md hover:bg-purple-600">
              Submit
            </button>
          </div>
        </div>

        <hr className="border-gray-300 mb-10" />

        {/* Footer links */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-yellow-600">HeartBridge</h2>
            <p className="text-sm mt-2 leading-6">
              Heartbridge is a charity community that aims to break the chain of poverty all over
              India with all your support, love, and care towards us.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-3">General</h3>
            <ul className="space-y-2">
              <li><Link to="/home" className="hover:text-purple-500 transition-colors">Home</Link></li>
              <li><Link to="/donate" className="hover:text-purple-500 transition-colors">Donate</Link></li>
              <li><Link to="/service" className="hover:text-purple-500 transition-colors">Service</Link></li>
              <li><Link to="/blogs" className="hover:text-purple-500 transition-colors">Blogs</Link></li>
              <li><Link to="/contact" className="hover:text-purple-500 transition-colors">Contact</Link></li>
              <li><Link to="/about" className="hover:text-purple-500 transition-colors">About</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-3">Work</h3>
            <ul className="space-y-2">
              <li><Link to="/trusts" className="hover:text-purple-500 transition-colors">Trusts</Link></li>
              <li><Link to="/food-supply" className="hover:text-purple-500 transition-colors">Food supply</Link></li>
              <li><Link to="/birthdays" className="hover:text-purple-500 transition-colors">Birthdays</Link></li>
              <li><Link to="/education" className="hover:text-purple-500 transition-colors">Education</Link></li>
              <li><Link to="/old-age-homes" className="hover:text-purple-500 transition-colors">Old age Homes</Link></li>
              <li><Link to="/help-disabled" className="hover:text-purple-500 transition-colors">Help disabled</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-3">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/events" className="hover:text-purple-500 transition-colors">Events</Link></li>
              <li><Link to="/videos" className="hover:text-purple-500 transition-colors">Videos</Link></li>
              <li><Link to="/supporters" className="hover:text-purple-500 transition-colors">Supporters</Link></li>
              <li><Link to="/developer" className="hover:text-purple-500 transition-colors">Developer</Link></li>
              <li><Link to="/contact" className="hover:text-purple-500 transition-colors">Contact</Link></li>
              <li><Link to="/about" className="hover:text-purple-500 transition-colors">About</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-3">Support</h3>
            <ul className="space-y-2">
              <li><Link to="/faq" className="hover:text-purple-500 transition-colors">FAQ</Link></li>
              <li><Link to="/feedbacks" className="hover:text-purple-500 transition-colors">Feedbacks</Link></li>
              <li><Link to="/partner" className="hover:text-purple-500 transition-colors">Partner</Link></li>
            </ul>

            <h3 className="font-bold mt-6 mb-3">Follow us</h3>
            <ul className="space-y-2">
              <li><Link to="/facebook" className="hover:text-purple-500 transition-colors">Facebook</Link></li>
              <li><Link to="/instagram" className="hover:text-purple-500 transition-colors">Instagram</Link></li>
              <li><Link to="/twitter" className="hover:text-purple-500 transition-colors">Twitter</Link></li>
              <li><Link to="/youtube" className="hover:text-purple-500 transition-colors">YouTube</Link></li>
            </ul>
          </div>
        </div>

        {/* Footer copyright */}
        <p className="text-center text-sm mt-10">
          HeartBridge 2024-2025 © all rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
