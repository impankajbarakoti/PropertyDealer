import React from "react";

const AbySection = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
      {/* Left Image */}
      <div className="h-96 lg:h-auto">
        <img
          src="https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/multifunctional-bedroom-in-villa-e1645270510113.jpg"
          alt="Dream House"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content */}
      <div className="flex items-center justify-center px-6 py-12 lg:py-0 bg-white">
        <div className="max-w-xl">
          <p className="text-sm text-gray-600 font-medium mb-2">
            All About <span className="text-blue-600 font-semibold">Hoemz</span>
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
            Planning & Designing
            <br />
            Your Dream House
          </h2>
          <p className="text-gray-600 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu.
          </p>

          {/* Vision and Mission */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-lg mb-2 text-gray-900">
                The Vision
              </h4>
              <p className="text-gray-600 text-sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                tellus, luctus nec.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-2 text-gray-900">
                The Mission
              </h4>
              <p className="text-gray-600 text-sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                tellus, luctus nec.
              </p>
            </div>
          </div>

          {/* Button */}
          <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
            ABOUT US
          </button>
        </div>
      </div>
    </div>
  );
};

export default AbySection;
