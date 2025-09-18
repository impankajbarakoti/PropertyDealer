import React from "react";

const ContactHeader = () => {
  return (
    <section className="w-full relative">
      {/* Background Image */}
      <div
        className="absolute h-72 mt-22  inset-0 bg-no-repeat bg-cover bg-center md:bg-right"
        style={{
          backgroundImage:
            "url('https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/modern-architecture-and-empty-staircase-leading-to-a-bright-open-space.jpg')",
        }}
      ></div>

      {/* Overlay Content */}
      <div className="relative z-10  px-6 sm:px-10 md:px-16 lg:px-24 py-24 sm:py-32 md:py-44 lg:py-52">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-5xl  text-center md:text-6xl font-bold mb-4 bg-gray/10 text-">
            Contact Us
          </h1>
        </div>
      </div>
    </section>
  );
};

export default ContactHeader;
