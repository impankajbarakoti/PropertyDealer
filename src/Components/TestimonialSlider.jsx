import React, { useState, useEffect } from "react";

const TESTIMONIALS = [
  {
    name: "Wright Philip",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    role: "Client",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Sarah Lee",
    image: "https://randomuser.me/api/portraits/women/30.jpg",
    role: "Client",
    review:
      "Amazing service and impeccable quality. Highly recommend to anyone looking for reliable solutions.",
  },
  {
    name: "John Smith",
    image: "https://randomuser.me/api/portraits/men/11.jpg",
    role: "Client",
    review:
      "Professional and supportive team. Loved the experience from start to finish!",
  },
];

export default function TestimonialSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const t = TESTIMONIALS[active];
  return (
    <div className="absolute top-6 right-8 max-w-xs">
      <div className="bg-white bg-opacity-90 rounded-xl shadow-lg p-6 transition-all duration-700">
        <p className="text-gray-800 italic mb-4">{t.review}</p>
        <div className="flex items-center">
          <img
            src={t.image}
            alt={t.name}
            className="w-10 h-10 rounded-full mr-4"
          />
          <div>
            <div className="font-semibold">{t.name}</div>
            <div className="text-sm text-gray-500">{t.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
