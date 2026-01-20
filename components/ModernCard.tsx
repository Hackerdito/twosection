
import React from 'react';

interface ModernCardProps {
  title: string;
  description: string;
  ctaText: string;
  imageUrl: string;
  reverse?: boolean;
}

const ModernCard: React.FC<ModernCardProps> = ({ title, description, ctaText, imageUrl, reverse = false }) => {
  return (
    <div className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 h-auto md:h-[400px] flex flex-col md:flex-row group">
      <div className={`flex-1 p-10 md:p-14 flex flex-col justify-center items-start ${reverse ? 'md:order-2' : ''}`}>
        <h3 className="text-2xl md:text-3xl font-bold text-[#1d1d1f] mb-4 text-left w-full">
          {title}
        </h3>
        <p className="text-[#86868b] text-base md:text-lg mb-8 text-justify w-full leading-relaxed">
          {description}
        </p>
        <button className="bg-[#f5f5f7] text-[#0071e3] px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-[#e8e8ed] transition-colors border border-transparent hover:border-[#0071e3]/20">
          {ctaText}
        </button>
      </div>
      <div className={`flex-1 overflow-hidden relative min-h-[300px] md:min-h-full ${reverse ? 'md:order-1' : ''}`}>
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
    </div>
  );
};

export default ModernCard;
