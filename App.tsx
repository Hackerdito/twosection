
import React from 'react';
import SectionCard from './components/SectionCard';
import ModernCard from './components/ModernCard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f5f5f7] font-['Inter']">
      <main className="pt-12 md:pt-20 px-6 pb-20">
        <section className="max-w-screen-2xl mx-auto space-y-24">
          
          {/* First Proposal: Vertical Minimalist Cards */}
          <div>
            <div className="mb-12">
              <span className="text-[#0071e3] font-semibold tracking-tight text-sm uppercase">Propuesta 1</span>
              <h2 className="text-3xl font-bold mt-2">Enfoque Vertical Pro</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <SectionCard 
                title="Carreras en línea"
                description="Descubre nuestras licenciaturas en línea diseñadas para tu ritmo de vida. La Uk ofrece programas en línea con validez oficial que puedes completar en solo 2 años y 8 meses."
                ctaText="Conoce nuestras carreras"
                imageUrl="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200"
              />
              
              <SectionCard 
                title="Maestrías en Línea"
                description="Impulsa tu carrera profesional con nuestros posgrados en línea diseñadas para profesionistas como tú. La Uk ofrece Maestrías en formato 100% en línea."
                ctaText="Conoce nuestros programas"
                imageUrl="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200"
                dark={true}
              />
            </div>
          </div>

          {/* Second Proposal: Horizontal Bento Design */}
          <div className="pt-12 border-t border-gray-200">
            <div className="mb-12">
              <span className="text-[#0071e3] font-semibold tracking-tight text-sm uppercase">Propuesta 2</span>
              <h2 className="text-3xl font-bold mt-2">Enfoque Bento Horizontal</h2>
            </div>
            <div className="space-y-8">
              <ModernCard 
                title="Carreras en línea"
                description="Flexibilidad total para tu formación académica. Completa tu licenciatura en 2 años y 8 meses con validez oficial garantizada por la Uk, diseñada para el mundo laboral actual."
                ctaText="Explorar Licenciaturas"
                imageUrl="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1200"
              />
              
              <ModernCard 
                title="Maestrías en Línea"
                description="Especialízate con posgrados de alto nivel sin descuidar tu carrera profesional. Formato 100% digital con acompañamiento académico constante y herramientas de vanguardia."
                ctaText="Explorar Maestrías"
                imageUrl="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200"
                reverse={true}
              />
            </div>
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="max-w-screen-xl mx-auto mt-32 pt-12 border-t border-gray-200 pb-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-[12px] text-[#86868b] space-y-4 md:space-y-0">
            <div className="max-w-md">
              Copyright © 2024 Uk Education Group. Todos los derechos reservados.
              Reconocimiento de Validez Oficial de Estudios (RVOE) aplicable.
            </div>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-[#1d1d1f] transition-colors">Privacidad</a>
              <a href="#" className="hover:text-[#1d1d1f] transition-colors">Aviso Legal</a>
              <a href="#" className="hover:text-[#1d1d1f] transition-colors">Contacto</a>
              <span className="text-gray-300">|</span>
              <a href="#" className="hover:text-[#1d1d1f] transition-colors font-medium">México</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
