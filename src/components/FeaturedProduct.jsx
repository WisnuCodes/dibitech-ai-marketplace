import React from 'react';
import featuredImg from '../assets/featured.png';

const FeaturedProduct = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 md:px-6 mt-12 md:mt-16">
      <h2 className="text-base md:text-lg font-bold mb-5 md:mb-7">
        Featured Product
      </h2>

      <div className="flex flex-row items-center gap-4 md:gap-8">
        <div className="w-1/2 h-40 md:h-56 rounded-xl md:rounded-2xl overflow-hidden">
          <img
            src={featuredImg}
            alt="Featured"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-1/2">
          <h3 className="text-sm md:text-xl font-bold mb-2 md:mb-3">
            Top Rated AI Tool
          </h3>
          <p className="text-[8px] md:text-sm text-gray-400 leading-relaxed mb-3 md:mb-5">
            Revolutionize your workflow with this highly-rated AI tool. Experience unparalleled efficiency and innovation.
          </p>
          <button className="bg-primary px-3 md:px-5 py-1.5 md:py-2 rounded-full text-[8px] md:text-sm font-medium cursor-pointer hover:opacity-90">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;
