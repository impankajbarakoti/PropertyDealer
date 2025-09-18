import React from "react";

const HeroSection = () => {
  return (
    <section className="max-w-7xl mt-10 mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* Left Side Text */}
      <div>
        <h3 className="text-stone-500 text-sm font-semibold tracking-widest uppercase mb-3">
          Welcome to <span className="text-blue-600">Hoemz</span>
        </h3>
        <h2 className="text-3xl md:text-5xl font-bold text-stone-800 mb-6 leading-snug">
          The Future of House Design &amp; Building
        </h2>
        <p className="text-stone-600 text-lg mb-8 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
          tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>
        <button className="bg-stone-800 text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-stone-700 transition">
          Discover More
        </button>
      </div>

      {/* Right Side Image */}
      <div>
        <img
          src="https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/elementor/thumbs/modern-architectural-house-facade-e1645270485746-pkqnrow0bt2g5demdkdzv488qqvy6ln9w5viw7nr94.jpg"
          alt="Modern House"
          className="w-full rounded-sm shadow-lg object-cover"
        />
      </div>
    </section>
  );
};

export default HeroSection;
