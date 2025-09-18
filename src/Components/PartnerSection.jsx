// src/App.jsx
import React from "react";

const partners = [
  {
    logo: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/Logo-partner1.png",
    name: "LightHouse",
  },
  {
    logo: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/partner-3.png",
    name: "TheDevelop",
  },
  {
    logo: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/partner-5.png",
    name: "Elegantier",
  },
  {
    logo: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/partner-7.png",
    name: "RODE",
  },
  {
    logo: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/partner-6.png",
    name: "HouseDesign",
  },
  {
    logo: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/partner-2.png",
    name: "Pyramida",
  },
  {
    logo: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/partner-4.png",
    name: "StarCraft",
  },
  {
    logo: "https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/partner-8.png",
    name: "StackDev",
  },
];

const PartnerSection = () => (
  <div className="container mx-auto py-16 px-4">
    <h2 className="sm:text-4xl  text-2xl font-bold text-center mb-12 text-gray-900">
      Over 25 Years of Experience in House Development
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
      {partners.map((partner, index) => (
        <div key={index} className="flex justify-center items-center">
          <img
            src={partner.logo}
            alt={partner.name}
            className="h-10 grayscale hover:grayscale-0 transition duration-300 hover:scale-105"
          />
        </div>
      ))}
    </div>
  </div>
);

export default PartnerSection;
