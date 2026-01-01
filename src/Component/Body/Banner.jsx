import React from 'react';
import logoimage from '../../assets/hero.png';

const Banner = () => {
  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="flex flex-col items-center text-center mt-10 px-4">
        <h1 className="text-5xl font-bold leading-tight">
          We Build <br />
          <span className="text-blue-500">Productive</span> Apps
        </h1>
        
        <div className="max-w-2xl mt-8">
          <p className="text-lg text-gray-700">
            At HERO.IO, we craft innovative apps designed to make everyday life simpler, 
            smarter, and more exciting. Our goal is to turn your ideas into digital 
            experiences that truly make an impact.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8 mb-12">
        <a href="https://play.google.com/store/games?hl=en">  <button className="px-6 py-2 border-2 border-black font-bold hover:bg-black hover:text-white transition-colors" >
            Google Play
          </button></a>
          <a href="https://www.apple.com/app-store/">
          <button className="px-6 py-2 border-2 border-black font-bold hover:bg-black hover:text-white transition-colors">
            App Store
          </button></a>
        </div>
      </div>

      {/* Hero Image Section */}
      <div className="flex justify-center mt-10">
        <img className="max-w-4xl w-full h-auto" src={logoimage} alt="Hero Banner" />
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-[#632ee3] to-[#9f62f2] w-full py-16 px-10">
        <p className="text-3xl text-white text-center font-semibold mb-12">
          Trusted by Millions, Built for You
        </p>
        
        <div className="flex flex-wrap justify-center gap-12 md:gap-24">
          {/* Stat Card - Repeated 3 times */}
          {[1, 2, 3].map((item) => (
            <div key={item} className="text-white text-center">
              <h3 className="opacity-90">Total Downloads</h3>
              <p className="text-5xl font-bold my-2">29.6M</p>
              <p className="text-sm opacity-80 text-green-300">21% more than last month</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Banner;