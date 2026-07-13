import React from 'react';
import heroImg from '../assets/hero1.png';

const Hero = () => {
  return (
    <header className="max-w-5xl mx-auto px-4 md:px-6 mt-6 md:mt-8">
      <div className="relative h-[230px] sm:h-[300px] md:h-[390px] rounded-2xl overflow-hidden">
        <img
          src={heroImg}
          alt="Hero"
          className="w-full h-full object-cover opacity-70"
        />

        <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-center px-4 md:px-6">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight max-w-3xl">
            Discover the Future of Work with AI
          </h1>

          <p className="text-[9px] sm:text-[11px] md:text-sm text-gray-200 mt-3 md:mt-4 max-w-2xl leading-relaxed">
            Explore a curated marketplace of AI-powered tools designed to
            transform your workflow and unlock new possibilities.
          </p>
        </div>
      </div>
    </header>
  );
};

export default Hero;
