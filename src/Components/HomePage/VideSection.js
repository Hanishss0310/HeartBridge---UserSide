import React from 'react';
import Video from '../HomePage/Images/videoplayback.mp4';
import bg from '../HomePage/Images/videobg4.png';

function VideoSection() {
  return (
    <div className="relative bg-gray-200 pb-12" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Header Section */}
      <div className="text-center pt-8 px-4">
        <h1 className="text-[35px] font-bold leading-tight">
          Our mission is to help all the people in need
        </h1>
        <p className="pt-6 text-[16px] text-gray-600 opacity-70 leading-relaxed">
          At HeartBridge, our mission is to extend a helping hand to those in need, fostering hope 
          and support where it’s needed most. We are dedicated to creating a compassionate 
          community that bridges the gap between challenges and opportunities, empowering 
          individuals to overcome hardships and lead fulfilling lives.
        </p>
      </div>

      {/* Video Section */}
      <div className="relative mt-10 flex justify-center items-center">
        {/* Video Element */}
        <video
          className="w-full max-w-5xl rounded-lg shadow-lg"
          style={{ height: '75vh', objectFit: 'cover' }}
          loop
          autoPlay
          muted
          controlsList="nodownload nofullscreen noplaybackrate"
          disablePictureInPicture
        >
          <source src={Video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay Image - Full Width */}
        <img
          src={bg}
          alt="bg"
          className="absolute inset-0 w-full h-full object-cover z-10 opacity-60"
        />
      </div>
    </div>
  );
}

export default VideoSection;
