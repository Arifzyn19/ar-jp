import React, { useEffect, useRef } from 'react';
import { Terminal, Cpu, Layout, Code2, ShieldCheck, Sparkles } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AtelierSectionProps {
  darkMode: boolean;
}

export const AtelierSection: React.FC<AtelierSectionProps> = ({ darkMode }) => {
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

  const craftStack = [
    {
      category: 'LANGUAGES & RUNTIMES',
      items: ['TypeScript 5.8', 'Node.js ESM', 'React 19', 'WebGL / Canvas2D', 'Web Audio API']
    },
    {
      category: 'DESIGN ARCHITECTURE',
      items: ['Subtractive UI', 'Modular Grid Systems', 'Kinfolk / MUJI Aesthetic', 'Accessibility (WCAG AA)']
    },
    {
      category: 'BUILD & STYLING',
      items: ['Vite 6', 'Tailwind CSS v4', 'Motion 12', 'ESBuild Bundler', 'Strict Type Stripping']
    },
    {
      category: 'PERFORMANCE BENCHMARKS',
      items: ['100/100 Lighthouse Speed', 'Sub-10ms DOM Hydration', 'Zero Unsolicited Packages', '60FPS Animations']
    }
  ];

  return (
    <section 
      id="atelier" 
      data-section-name="Atelier & Standards"
      ref={sectionRef} 
      className={`py-20 lg:py-24 transition-colors duration-300 border-t ${
        darkMode ? 'bg-[#1C1C1A] text-[#FDFBF7] border-[rgba(253,251,247,0.15)]' : 'bg-[#F5F2EC] text-[#1A1A1A] border-[rgba(26,26,26,0.15)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Title */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b gap-4 ${
          darkMode ? 'border-[rgba(253,251,247,0.15)]' : 'border-[rgba(26,26,26,0.15)]'
        }`}>
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="h-px w-6 bg-[#C66B4A]"></span>
              <span className="text-xs font-mono-editorial uppercase text-[#C66B4A] tracking-widest font-medium">
                THE ATELIER & CRAFT INVENTORY
              </span>
            </div>
            <h2 className="font-serif-editorial text-[clamp(2.25rem,4.5vw,3.25rem)] font-normal tracking-tight leading-[1.05]">
              Engineering Standards
            </h2>
          </div>

          <div className="text-xs font-mono-editorial opacity-60 uppercase tracking-widest">
            100% SPECIFICATION ACCURACY
          </div>
        </div>

        {/* 4 Category Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {craftStack.map((group, idx) => (
            <div key={idx} className="space-y-4">
              <div className="text-xs font-mono-editorial text-[#B85B42] uppercase tracking-widest font-medium pb-2 border-b border-hairline">
                {group.category}
              </div>

              <ul className="space-y-2.5 text-xs font-mono-editorial">
                {group.items.map((item, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-[#B85B42] inline-block"></span>
                    <span className="opacity-80 font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
