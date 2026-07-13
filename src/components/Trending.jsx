import React from 'react';
import tAiImg from '../assets/t_AI.png';
import tAiGeneratorImg from '../assets/t_AI_generator.png';
import analisisImg from '../assets/analisis.png';
import supportImg from '../assets/support.png';

const TrendingCard = ({ image, title, description }) => {
  return (
    <div className="min-w-[180px] md:min-w-0">
      <div className="bg-[#1b2333] rounded-xl md:rounded-2xl aspect-square overflow-hidden flex items-center justify-center mb-3">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <h4 className="text-[10px] md:text-sm font-semibold">
        {title}
      </h4>
      <p className="text-[8px] md:text-[10px] text-gray-400 mt-1 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

const Trending = () => {
  const trendingData = [
    {
      id: 1,
      image: tAiImg,
      title: "AI Writing Assistant",
      description: "Generate high-quality content effortlessly with this AI writing assistant."
    },
    {
      id: 2,
      image: tAiGeneratorImg,
      title: "AI Image Generator",
      description: "Create stunning visuals with the power of AI image generation."
    },
    {
      id: 3,
      image: analisisImg,
      title: "AI Data Analysis Tool",
      description: "Analyze complex data sets and gain valuable insights with this AI tool."
    },
    {
      id: 4,
      image: supportImg,
      title: "AI Customer Support",
      description: "Enhance your customer service with AI-powered support solutions."
    }
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 md:px-6 mt-12 md:mt-16 mb-16 md:mb-20">
      <h2 className="text-base md:text-lg font-bold mb-5 md:mb-7">Trending</h2>

      <div className="flex md:grid md:grid-cols-4 gap-4 md:gap-5 overflow-x-auto md:overflow-visible pb-2 scrollbar-hide">
        {trendingData.map(item => (
          <TrendingCard
            key={item.id}
            image={item.image}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
};

export default Trending;
