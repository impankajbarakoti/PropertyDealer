import React from "react";
import TestimonialSlider from "./TestimonialSlider";

export default function TestimonialsSection() {
  return (
    <div
      className="relative w-full h-56  bg-fixed bg-center bg-cover"
      style={{
        backgroundImage:
          "url('https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/roofs-of-european-houses-e1645270715553.jpg')",
      }}
    >
      {/* Heading */}
      <div className="absolute top-8 left-8 bg-white bg-opacity-80 rounded-xl px-8 py-6 max-w-md shadow-md">
        <div className="text-blue-700 font-semibold mb-2">Our Review</div>
        <div className="text-3xl font-bold mb-2">Client Testimonial</div>
        <div className="text-gray-600 text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa.
        </div>
      </div>
      {/* Auto-slide testimonial slider */}
     <TestimonialSlider/>
    </div>
  );
}
