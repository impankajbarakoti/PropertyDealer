import React, { useState } from "react";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const TEAM = [
  {
    name: "Maryam Monnier",
    role: "Hoemz CEO",
    img: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/N8572T7.jpg",
  },
  {
    name: "Kylian Clement",
    role: "Hoemz COO",
    img: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/5KDLPTH.jpg",
  },
  {
    name: "Millie Graham",
    role: "Hoemz Marketing",
    img: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/C8C9CP5.jpg",
  },
  {
    name: "Judith Riley",
    role: "Hoemz Staff",
    img: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/A8E2W8S.jpg",
  },
];

export default function ProfessionalTeam() {
  const [hovered, setHovered] = useState(-1);

  return (
    <section className="py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div>
          <span className="text-gray-500 font-medium">
            Behind <span className="text-blue-600">The Desk</span>
          </span>
          <h2 className="font-bold text-3xl mt-2 mb-2">
            The Professional Team
          </h2>
          <p className="text-gray-600 text-base mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {TEAM.map((member, idx) => (
            <div
              key={member.name}
              className="bg-white rounded-md shadow-lg overflow-hidden flex flex-col items-center relative group transition-all duration-300"
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(-1)}
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              {/* Social icons overlay */}
              <div
                className={`absolute top-50 left-0 right-0 flex justify-center gap-4 transition-all duration-300 ${
                  hovered === idx
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-8 pointer-events-none"
                }`}
              >
                <a
                  href="#"
                  className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-800"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="#"
                  className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-700"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href="#"
                  className="bg-blue-400 text-white p-2 rounded-full hover:bg-blue-600"
                >
                  <FaTwitter />
                </a>
              </div>
              <div className="px-4 py-3">
                <h3 className="text-lg font-semibold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
