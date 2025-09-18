// src/App.jsx

import React from "react";

function Closed2() {
  return (
    <div
      className="sm:h-72 h-96  relative  bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url(https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/modern-architecture-building-abstract-e1645270842720.jpg)",
      }}
    >
      {/* Optional overlay for readability */}
      <div className="bg-black/60 w-full h-full absolute top-0 left-0 z-0"></div>

      <div className="relative z-10 text-center px-6 max-w-2xl text-white">
        <p className="text-sm mb-2">
        Contact  <span className="text-blue-400">Now Us</span>
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Let's Become Our Client & Being Statisfied
        </h1>
        <p className="text-base md:text-lg mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et tellus,
          luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300">
          Get Appointment
        </button>
      </div>
    </div>
  );
}

export default Closed2;
