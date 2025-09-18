import React from "react";
import ScrollToTopButton from "./ScrollToTopButton";

function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6 md:px-16">
      {/* Top section */}
      <div className="grid md:grid-cols-5 gap-8 mb-12">
        {/* Left - Title & Logo */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">
            Subscribe & Get The <br />
            Updated <span className="text-blue-500">News</span>
          </h2>

          <img
            src="https://templatekit.jegtheme.com/hoemz/wp-content/uploads/sites/232/2022/02/hoemz-2-768x128.png    "
            alt="Hoemz Logo"
            className="h-6"
          />

          <p className="text-sm text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* Navigation */}
        <nav className="space-y-2 text-sm font-medium text-gray-300">
          <a
            href="/"
            className="block hover:text-white transition-colors duration-200"
          >
            Home
          </a>
          <a
            href="/about"
            className="block hover:text-white transition-colors duration-200"
          >
            About
          </a>
          <a
            href="/contact"
            className="block hover:text-white transition-colors duration-200"
          >
            Contact
          </a>
          <a
            href="/blogs"
            className="block hover:text-white transition-colors duration-200"
          >
            Blogs
          </a>
          <a
            href="/blog/1"
            className="block hover:text-white transition-colors duration-200"
          >
            Blog Details
          </a>
        </nav>

        {/* Address */}
        <div className="space-y-2 text-sm">
          <p>Jl. By Pass, Ngurah Rai No.8</p>
          <p>Denpasar, Bali</p>
          <p>(888) 220 888</p>
          <p>verinae@mail.com</p>
        </div>

        {/* Hours */}
        <div className="space-y-2 text-sm">
          <p>Monday - Friday / 9 am - 5 pm</p>
          <p>Saturday / 9 am - 2 pm</p>
          <p>Sunday / Closed</p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Email Input */}
        <form className="flex items-center border-b border-white max-w-md w-full">
          <input
            type="email"
            placeholder="Your Email Address"
            className="bg-transparent outline-none py-2 px-4 w-full placeholder-gray-300 text-sm"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 p-2 px-4 text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </form>

        {/* Copyright */}
        <p className="text-sm text-gray-500 text-center md:text-left">
          Copyright © 2021. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex space-x-4 text-gray-400">
          <a href="#">
            <i className="fab fa-facebook-f hover:text-white"></i>
          </a>
          <a href="#">
            <i className="fab fa-twitter hover:text-white"></i>
          </a>
          <a href="#">
            <i className="fab fa-youtube hover:text-white"></i>
          </a>
        </div>
      </div>
      <ScrollToTopButton />
    </footer>
  );
}

export default Footer;
