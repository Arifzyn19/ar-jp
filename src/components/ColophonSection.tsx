import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COLOPHON_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ColophonSectionProps {
  darkMode: boolean;
}

export const ColophonSection: React.FC<ColophonSectionProps> = ({ darkMode }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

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
  }, []);

  return (
    <section 
      id="colophon" 
      data-section-name="Colophon Specifications"
      ref={sectionRef} 
      className={`py-20 lg:py-24 transition-colors duration-300 border-t ${
        darkMode ? 'bg-[#161614] text-[#FDFBF7] border-[rgba(253,251,247,0.15)]' : 'bg-[#FDFBF7] text-[#1A1A1A] border-[rgba(26,26,26,0.15)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className={`pb-8 mb-12 border-b ${
          darkMode ? 'border-[rgba(253,251,247,0.15)]' : 'border-[rgba(26,26,26,0.15)]'
        }`}>
          <div className="flex items-center space-x-3 mb-2">
            <span className="h-px w-6 bg-[#C66B4A]"></span>
            <span className="text-xs font-mono-editorial uppercase text-[#C66B4A] tracking-widest font-medium">
              EDITORIAL COLOPHON & TYPOGRAPHIC SPECIFICATIONS
            </span>
          </div>
          <h2 className="font-serif-editorial text-[clamp(2.25rem,4.5vw,3.25rem)] font-normal tracking-tight leading-[1.05]">
            Colophon
          </h2>
        </div>

        {/* Colophon Grid Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 font-mono-editorial text-xs">
          
          {/* Column 1: Typography */}
          <div className="space-y-4">
            <h3 className="text-[#B85B42] font-semibold uppercase tracking-widest pb-2 border-b border-hairline">
              01. TYPOGRAPHY ARCHITECTURE
            </h3>
            <div className="space-y-3">
              <div>
                <span className="block opacity-50 uppercase text-[10px]">DISPLAY SERIF HEADINGS</span>
                <span className="font-serif-editorial text-lg text-[#B85B42] block">Newsreader Serif</span>
                <span className="opacity-70 text-[11px]">Optical size variable display for editorial headers</span>
              </div>
              <div>
                <span className="block opacity-50 uppercase text-[10px]">BODY TEXT</span>
                <span className="font-sans-editorial text-sm block">Plus Jakarta Sans</span>
                <span className="opacity-70 text-[11px]">Humanist geometric sans-serif tuned for readability</span>
              </div>
              <div>
                <span className="block opacity-50 uppercase text-[10px]">METADATA & DATA</span>
                <span className="font-mono-editorial text-xs block">JetBrains Mono</span>
                <span className="opacity-70 text-[11px]">Tabular monospaced figures for architectural coordinates</span>
              </div>
            </div>
          </div>

          {/* Column 2: Color Space */}
          <div className="space-y-4">
            <h3 className="text-[#B85B42] font-semibold uppercase tracking-widest pb-2 border-b border-hairline">
              02. COLOR SPECIFICATIONS
            </h3>
            <div className="space-y-3">
              {COLOPHON_DATA.palettes.map((p, i) => (
                <div key={i} className="flex items-center justify-between py-1 border-b border-hairline">
                  <div className="flex items-center space-x-2">
                    <span 
                      className="w-3.5 h-3.5 border border-black/20" 
                      style={{ backgroundColor: p.hex }}
                    />
                    <span>{p.name}</span>
                  </div>
                  <span className="opacity-60">{p.hex}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Publication & Engine */}
          <div className="space-y-4">
            <h3 className="text-[#B85B42] font-semibold uppercase tracking-widest pb-2 border-b border-hairline">
              03. PUBLICATION DETAILS
            </h3>
            <div className="space-y-3">
              <div>
                <span className="block opacity-50 uppercase text-[10px]">PUBLICATION TITLE</span>
                <span>{COLOPHON_DATA.publication}</span>
              </div>
              <div>
                <span className="block opacity-50 uppercase text-[10px]">ISSUE / VOLUME</span>
                <span>{COLOPHON_DATA.issue}</span>
              </div>
              <div>
                <span className="block opacity-50 uppercase text-[10px]">DESIGN & DEVELOPMENT</span>
                <span>{COLOPHON_DATA.designer}</span>
              </div>
              <div>
                <span className="block opacity-50 uppercase text-[10px]">LOCATION COORDINATES</span>
                <span>{COLOPHON_DATA.locationCoordinates}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
