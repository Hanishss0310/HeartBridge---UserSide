import React from "react";
import HeartBridge from '../HomePage/Images/bannermain.jpeg';
import pp from './PP.jpg';

const AboutUs = () => {
  return (
    <div className="font-poppins bg-gradient-to-tr from-pink-50 via-yellow-50 to-pink-100 text-gray-800 mt-5">

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm font-medium text-pink-500">Home / About</p>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 leading-tight">
              Empowering Change <br />
              Through <span className="text-yellow-500">HeartBridge.</span>
            </h1>
            <p className="mt-6 text-lg">
              HeartBridge is a revolutionary platform connecting compassionate donors with verified trusts and NGOs.
              With a vision to spark a wave of positivity, we bring transparency, technology, and human connection together for greater good.
            </p>
            <p className="mt-4 text-lg">
              Real change starts with trust. Trust starts with transparency. HeartBridge is here to build bridges that carry hope, opportunity, and impact across communities worldwide.
            </p>
          </div>
          <div className="ml-[80px]">
            <img
              src={HeartBridge}
              alt="HeartBridge"
              className="rounded-3xl shadow-xl hover:scale-105 transition-transform duration-500 h-[500px] w-[400px] ml-[70px]"
            />
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14">
            Why Choose <span className="text-pink-500">HeartBridge?</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                title: "Secure Donations",
                desc: "Every donation is encrypted, recorded, and trackable, ensuring peace of mind for every donor.",
                bg: "bg-pink-50"
              },
              {
                title: "Verified Trusts",
                desc: "All listed trusts undergo a 5-step verification including legal, financial, and social credibility audits.",
                bg: "bg-yellow-50"
              },
              {
                title: "Digital Empowerment",
                desc: "We empower charities with tech-driven dashboards, enabling them to tell their story and reach a global audience.",
                bg: "bg-pink-50"
              },
              {
                title: "Community Engagement",
                desc: "We spark action through community blogs, real-life impact stories, and inspiring fundraising events.",
                bg: "bg-yellow-50"
              },
              {
                title: "AI-Powered Support",
                desc: "Smart AI chatbots guide users to discover causes they care about and donate quickly and securely.",
                bg: "bg-pink-50"
              },
              {
                title: "Unbreakable Trust",
                desc: "HeartBridge ensures zero tolerance for fraud through stringent compliance, reporting, and audit practices.",
                bg: "bg-yellow-50"
              }
            ].map((item, index) => (
              <div key={index} className={`${item.bg} p-8 rounded-2xl shadow-md hover:shadow-2xl transition hover:-translate-y-2`}>
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Mission */}
      <div className="py-24 bg-gradient-to-tr from-yellow-50 via-pink-50 to-yellow-100">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-10">Our Mission</h2>
          <p className="text-lg mb-6">
            Our mission is simple yet profound — to bridge the gap between good intentions and real-world impact.
            We democratize philanthropy by making donations accessible, meaningful, and measurable.
          </p>
          <p className="text-lg">
            HeartBridge envisions a future where even the smallest act of giving can ripple across borders, empowering dreams,
            supporting heroes on the ground, and building a world fueled by compassion.
          </p>
        </div>
      </div>

      {/* Our Vision */}
      <div className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-10">Our Vision</h2>
          <p className="text-lg mb-6">
            To inspire a world where generosity knows no limits and trust knows no boundaries.
            HeartBridge seeks to be the most beloved, reliable, and accessible giving platform across the globe.
          </p>
          <p className="text-lg">
            We imagine a tomorrow where helping others becomes a part of everyday life — simple, secure, and celebrated.
          </p>
        </div>
      </div>

      {/* Timeline / Journey */}
      <div className="py-24 bg-gradient-to-tr from-pink-50 via-yellow-50 to-pink-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14">Our Journey</h2>

          <div className="flex flex-col space-y-10 md:space-y-0 md:flex-row md:space-x-10">
            {["Ideation", "Development", "Launch & Impact"].map((stage, index) => (
              <div key={index} className="flex-1 bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
                <h3 className="text-2xl font-semibold mb-4">{`202${index + 3}: ${stage}`}</h3>
                <p>{
                  stage === "Ideation" ?
                  "HeartBridge was born to simplify donations through tech and transparency." :
                  stage === "Development" ?
                  "Built a world-class MERN platform, secured NGO partnerships, and tested AI solutions." :
                  "Launched HeartBridge, targeting 500+ trusts and ₹10Cr+ donations in the first year."
                }</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Developer Section */}
      <div className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Meet the Developer</h2>
          <p className="text-lg mb-12 text-gray-600">
            Passionate mind behind HeartBridge
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-10">
            <div className="bg-gradient-to-tr from-pink-100 via-yellow-100 to-pink-50 p-10 rounded-2xl shadow-lg hover:shadow-2xl transition">
              <img
                src={pp}
                alt="Developer"
                className="w-28 h-28 mx-auto rounded-full object-cover mb-6"
              />
              <h3 className="text-2xl font-bold mb-2">Hanish</h3>
              <p className="text-pink-500 mb-4">Full Stack Developer</p>
              <p className="mb-6">
                Dedicated to building impactful digital experiences. Specialized in React, Node.js, MongoDB, Tailwind CSS, and modern web technologies.
              </p>
              <a
                href="https://hanishprofile.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-medium transition"
              >
                View Portfolio
              </a>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default AboutUs;
