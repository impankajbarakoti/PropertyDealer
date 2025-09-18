import React from "react";

function DreamHouseSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
      {/* Left side */}
      <div className="relative flex flex-col">
        {/* Main image with signature box */}
        <div className="relative">
          <img
            src="https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/styleish-room-interior-1024x682.jpg"
            alt="Stylish room interior"
            className="rounded-lg shadow-lg w-full object-cover"
          />

          {/* Signature box */}
          <div className="absolute w-full bottom-4 left-4 bg-blue-600 text-white rounded-md px-4 py-2 flex items-center space-x-4 shadow-lg max-w-xs">
            <img
              src="https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/cassavania.png"
              alt="Signature"
              className="h-8"
            />
            <div>
              <h3 className="font-semibold text-lg">Kyle Hudson</h3>
              <p className="text-sm opacity-80">Hoemz CEO</p>
            </div>
          </div>
        </div>

        {/* Vision & Mission below signature */}
        <div className="mt-6 max-w-xs">
          <div className="mb-4">
            <h4 className="font-semibold mb-2">The Vision</h4>
            <p className="text-gray-500 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit tellus,
              luctus nec.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">The Mission</h4>
            <p className="text-gray-500 text-sm">
              Lorem ipsum dolor sit amet, elit tellus, luctus nec.
            </p>
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="flex flex-col justify-between">
        {/* Title and paragraph */}
        <div>
          <p className="text-xl mb-2">
            All About{" "}
            <span className="text-blue-600 font-semibold cursor-pointer hover:underline">
              Hoemz
            </span>
          </p>
          <h2 className="text-3xl font-extrabold mb-4">
            Planning & Designing Your Dream House
          </h2>
          <p className="text-gray-600 mb-8 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            commodo ligula eget dolor. Aenean massa. Cum sociis natoque
            penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            Donec quam felis, ultricies nec, pellentesque eu.
          </p>
        </div>

        {/* Bottom right image */}
        <div className="mt-8">
          <img
            src="https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/luxury-minimalist-villa-1024x699.jpg"
            alt="Luxury minimalist villa"
            className="rounded-lg shadow-lg w-full object-cover max-w-md"
          />
        </div>
      </div>
    </section>
  );
}

export default DreamHouseSection;
