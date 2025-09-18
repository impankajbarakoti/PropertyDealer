// src/components/Contact.jsx
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
} from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";

const Contact222 = () => {
  return (
    <section className="w-full bg-white py-10 px-6 md:px-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Side - Map + Form */}
        <div>
          {/* Map */}
          <div className="mb-6">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.24285092569!2d115.17807887478263!3d-8.709282391350283!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd24705e27477f1%3A0x86f3d8fcbd6a9a64!2sJl.%20Sunset%20Road%2C%20Bali!5e0!3m2!1sen!2sid!4v1694693540370!5m2!1sen!2sid"
              width="100%"
              height="250"
              allowFullScreen=""
              loading="lazy"
              className="w-full rounded"
            ></iframe>
          </div>

          {/* Contact Form */}
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Your Subject"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
            <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
              SEND MESSAGE
            </button>
          </form>
        </div>

        {/* Right Side - Contact Info */}
        <div>
          <h5 className="text-blue-600 font-semibold mb-2">Contact Us</h5>
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <p className="text-gray-600 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Fusce
            vulputate sodales hendrerit. Nam ultrices euismod porta. Suspendisse
            sit amet dignissim.
          </p>

          {/* Locations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-start space-x-3">
              <MdLocationOn className="text-blue-600 text-2xl" />
              <div>
                <h4 className="font-bold">Kuta</h4>
                <p className="text-gray-600">Jl. Sunset Road No. 815, Kuta</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <MdLocationOn className="text-blue-600 text-2xl" />
              <div>
                <h4 className="font-bold">Canggu</h4>
                <p className="text-gray-600">
                  Jl. Pantai Batu Bolong No.69, Canggu
                </p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <h4 className="font-bold mb-3">Our Social Media</h4>
          <div className="flex space-x-3">
            <a
              href="#"
              className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-blue-400 text-white p-2 rounded hover:bg-blue-500"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-pink-600 text-white p-2 rounded hover:bg-pink-700"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="bg-blue-700 text-white p-2 rounded hover:bg-blue-800"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="bg-red-600 text-white p-2 rounded hover:bg-red-700"
            >
              <FaPinterestP />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact222;
