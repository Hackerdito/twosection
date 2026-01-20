
import React from 'react';

interface SectionCardProps {
  title: string;
  description: string;
  ctaText: string;
  imageUrl: string;
  dark?: boolean;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, description, ctaText, imageUrl, dark = false }) => {
  return (
    <div className={`relative overflow-hidden rounded-[32px] group h-[650px] md:h-[750px] flex flex-col transition-all duration-500 ease-out hover:shadow-2xl shadow-sm ${dark ? 'bg-[#1d1d1f] text-white' : 'bg-white text-[#1d1d1f]'}`}>
      
      {/* Top Image Section */}
      <div className="flex-[1.2] overflow-hidden relative">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
        />
        <div className={`absolute inset-0 ${dark ? 'bg-gradient-to-b from-black/20 to-transparent' : 'bg-gradient-to-b from-white/10 to-transparent'}`} />
      </div>

      {/* Bottom Text Section */}
      <div className="flex-1 p-10 md:p-12 flex flex-col items-start justify-center">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4 w-full text-left">
          {title}
        </h2>
        <p className={`text-base md:text-lg font-normal opacity-70 mb-8 leading-relaxed w-full text-justify`}>
          {description}
        </p>
        <button className={`px-8 py-3 rounded-full font-medium text-sm md:text-base transition-all duration-300 transform hover:scale-105 active:scale-95 ${dark ? 'bg-white text-black hover:bg-gray-100' : 'bg-[#0071e3] text-white hover:bg-[#0077ed]'}`}>
          {ctaText}
        </button>
      </div>
    </div>
  );
};

export default SectionCard;
