import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STUDIO_PRINCIPLES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface StudioPrinciplesSectionProps {
  darkMode: boolean;
}

export const StudioPrinciplesSection: React.FC<StudioPrinciplesSectionProps> = ({ darkMode }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    if (cardsRef.current) {
      const children = cardsRef.current.children;
      gsap.fromTo(
        children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
          },
        }
      );
    }
  }, []);

  return (
    <section 
      id="principles" 
      data-section-name="Studio Manifesto"
      ref={sectionRef} 
      className={`py-20 lg:py-28 transition-colors duration-300 border-t ${
        darkMode ? 'bg-[#1C1C1A] text-[#FDFBF7] border-[rgba(253,251,247,0.15)]' : 'bg-[#F5F2EC] text-[#1A1A1A] border-[rgba(26,26,26,0.15)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center space-x-3 mb-2">
            <span className="h-px w-6 bg-[#C66B4A]"></span>
            <span className="text-xs font-mono-editorial uppercase text-[#C66B4A] tracking-widest font-medium">
              SPATIAL & ARCHITECTURAL MANIFESTO
            </span>
          </div>
          <h2 className="font-serif-editorial text-[clamp(2.25rem,4.5vw,3.25rem)] font-normal tracking-tight leading-[1.05] mb-4">
            Principles of Digital Tactility
          </h2>
          <p className="text-sm sm:text-base font-sans-editorial font-light leading-relaxed opacity-80">
            Inspired by Japanese timber craftsmanship, Kengo Kuma's organic material studies, and MUJI's subtractive philosophy, our engineering practice is built on four tenets.
          </p>
        </div>

        {/* 4 Principles Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {STUDIO_PRINCIPLES.map((principle) => (
            <div 
              key={principle.number}
              className={`p-8 border transition-all duration-300 relative ${
                darkMode 
                  ? 'bg-[#161614] border-[#FDFBF7]/10 hover:border-[#C66B4A]' 
                  : 'bg-[#FDFBF7] border-[#1A1A1A]/10 hover:border-[#C66B4A]'
              }`}
            >
              {/* Kanji Background Watermark */}
              <div className="absolute top-4 right-6 font-serif-editorial text-5xl font-light opacity-10 select-none text-[#C66B4A]">
                {principle.kanji}
              </div>

              {/* Number Tag */}
              <div className="text-xs font-mono-editorial text-[#C66B4A] mb-3">
                TENET {principle.number}
              </div>

              {/* Title */}
              <h3 className="font-serif-editorial text-2xl font-normal mb-1">
                {principle.title}
              </h3>

              <div className="text-xs font-mono-editorial italic text-[#C66B4A] mb-4">
                "{principle.subtitle}"
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm font-sans-editorial font-light leading-relaxed opacity-80">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quote Footer Banner */}
        <div className={`mt-16 p-8 border text-center font-serif-editorial text-xl sm:text-2xl font-light italic leading-relaxed ${
          darkMode ? 'bg-[#161614] border-[#FDFBF7]/10 text-[#FDFBF7]/90' : 'bg-[#FDFBF7] border-[#1A1A1A]/10 text-[#1A1A1A]/90'
        }`}>
          "Subtractive engineering is not the removal of features, but the preservation of cognitive serenity."
          <span className="block mt-2 font-mono-editorial not-italic text-xs text-[#C66B4A] uppercase tracking-widest">
            — Arifzyn Studio Colophon
          </span>
        </div>

      </div>
    </section>
  );
};
