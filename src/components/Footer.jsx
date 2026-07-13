import React from 'react';
import twitterIcon from '../assets/icons/twitter.png';
import igIcon from '../assets/icons/ig.png';
import fbIcon from '../assets/icons/fb.png';

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-8 md:py-10">
      <div className="max-w-5xl mx-auto px-4 md:px-6 flex flex-col items-center gap-6 md:gap-8">
        <div className="grid grid-cols-2 md:flex items-center justify-center gap-x-12 gap-y-4 md:gap-10 text-center text-[10px] md:text-xs text-gray-400">
          <a href="#" className="hover:text-white transition-colors">About Us</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        </div>

        <div className="flex items-center gap-6 md:gap-8">
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">
            <img
              src={twitterIcon}
              alt="Twitter"
              className="w-5 h-5 md:w-6 md:h-6 object-contain"
            />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">
            <img
              src={igIcon}
              alt="Instagram"
              className="w-5 h-5 md:w-6 md:h-6 object-contain"
            />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">
            <img
              src={fbIcon}
              alt="Facebook"
              className="w-5 h-5 md:w-6 md:h-6 object-contain"
            />
          </a>
        </div>

        <p className="text-[10px] md:text-xs text-gray-500 font-light">
          © 2026 DibiTech. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
