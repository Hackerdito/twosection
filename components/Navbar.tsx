
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-screen-xl mx-auto px-6 h-12 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <a href="#" className="text-xl font-bold tracking-tight text-[#1d1d1f]">Uk</a>
          <div className="hidden md:flex space-x-6 text-xs font-medium text-[#1d1d1f]/80 uppercase tracking-widest">
            <a href="#" className="hover:text-black transition-colors">Carreras</a>
            <a href="#" className="hover:text-black transition-colors">Maestrías</a>
            <a href="#" className="hover:text-black transition-colors">Sobre Nosotros</a>
          </div>
        </div>
        <div>
          <button className="bg-[#0071e3] text-white text-xs px-3 py-1.5 rounded-full font-medium hover:bg-[#0077ed] transition-all">
            Inscríbete
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
