import React from 'react';

const Navbar = () => {
  return (
    <nav className="border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-white"></div>
          <h1 className="text-sm md:text-xl font-semibold tracking-wide">
            DibiTech
          </h1>
        </div>

        <div className="flex items-center gap-5 md:gap-8">
          <ul className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <li><a href="#">Explore</a></li>
            <li><a href="#">Categories</a></li>
            <li><a href="#">Cart</a></li>
            <li><a href="./lms.html">LMS</a></li>
          </ul>

          <button className="bg-primary px-5 md:px-7 py-2 rounded-full text-xs md:text-sm font-medium cursor-pointer hover:opacity-90">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
