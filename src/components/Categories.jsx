import React from 'react';
import productivityImg from '../assets/productivity.png';
import marketingImg from '../assets/marketing.png';
import codeImg from '../assets/code.png';
import designImg from '../assets/design.png';
import aiImg from '../assets/AI.png';

const CategoryCard = ({ icon, title, description, bgColor }) => {
  return (
    <div className="min-w-[170px] md:min-w-0">
      <div 
        className="rounded-xl md:rounded-2xl aspect-square flex items-center justify-center mb-3"
        style={{ backgroundColor: bgColor }}
      >
        <img src={icon} alt={title.toLowerCase()} />
      </div>
      <h3 className="text-xs md:text-sm font-semibold">{title}</h3>
      <p className="text-[8px] md:text-[10px] text-gray-400 mt-1 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

const Categories = () => {
  const categoriesData = [
    {
      id: 1,
      icon: productivityImg,
      title: "Productivity",
      description: "Boost your efficiency with AI-powered productivity tools.",
      bgColor: "#58b7aa"
    },
    {
      id: 2,
      icon: marketingImg,
      title: "Marketing",
      description: "Enhance your marketing strategies with AI-driven insights.",
      bgColor: "#f1f5f9"
    },
    {
      id: 3,
      icon: codeImg,
      title: "Code",
      description: "Accelerate your coding with intelligent AI assistants.",
      bgColor: "#bdd6c7"
    },
    {
      id: 4,
      icon: designImg,
      title: "Design",
      description: "Unleash your creativity with AI-enhanced design tools.",
      bgColor: "#f8fafc"
    },
    {
      id: 5,
      icon: aiImg,
      title: "AI Tools",
      description: "Explore a wide range of innovative AI tools for various applications.",
      bgColor: "#34495e"
    }
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 md:px-6 mt-10 md:mt-14">
      <h2 className="text-base md:text-lg font-bold mb-5 md:mb-7">Categories</h2>

      <div className="flex md:grid md:grid-cols-5 gap-4 overflow-x-auto md:overflow-visible pb-2 scrollbar-hide">
        {categoriesData.map(category => (
          <CategoryCard 
            key={category.id}
            icon={category.icon}
            title={category.title}
            description={category.description}
            bgColor={category.bgColor}
          />
        ))}
      </div>
    </section>
  );
};

export default Categories;
