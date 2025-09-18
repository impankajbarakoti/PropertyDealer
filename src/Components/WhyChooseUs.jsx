import React from "react";
import { useInView } from "react-intersection-observer";
import { FaHardHat, FaHouseUser } from "react-icons/fa";
import CountUp from "react-countup";

const WhyChooseUs = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center px-6 md:px-16 py-20 transition-all duration-1000 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Left Image */}
      <div>
        <img
          src="https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/dining-room-design-e1645270540907.jpg"
          alt="Dining Room"
          className="w-full h-full object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Right Content */}
      <div>
        {/* Heading */}
        <p className="text-sm text-gray-600 font-medium mb-2">
          Why <span className="text-blue-600 font-semibold">Choose Us</span>
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
          The Best Solution To <br /> Realize Your Dream
        </h2>

        {/* Description */}
        <p className="text-gray-600 mb-6 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus mus. Donec quam
          felis, ultricies nec, pellentesque eu.
        </p>

        {/* Animated Stat */}
        <div className="flex items-center gap-4 mb-8">
          <span className="text-blue-600 text-4xl font-extrabold">
            {inView && <CountUp end={120} duration={2} />} +
          </span>
          <span className="text-lg font-semibold text-gray-900">
            Home Project <br />
            Completed
          </span>
        </div>

        {/* Learn More Button */}
        <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition mb-10">
          LEARN MORE
        </button>

        {/* Icons Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* Icon 1 */}
          <div className="flex items-center gap-4">
            <FaHardHat className="text-blue-600 text-4xl" />
            <span className="font-semibold text-lg text-gray-900 leading-tight">
              Professional <br /> Team
            </span>
          </div>

          {/* Icon 2 */}
          <div className="flex items-center gap-4">
            <FaHouseUser className="text-blue-600 text-4xl" />
            <span className="font-semibold text-lg text-gray-900 leading-tight">
              Modern House <br /> Design
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
