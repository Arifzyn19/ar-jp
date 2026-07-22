import React, { useEffect, useRef } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDITORIAL_ESSAYS } from '../data/portfolioData';
import { EditorialEssay } from '../types';

gsap.registerPlugin(ScrollTrigger);

interface JournalSectionProps {
  darkMode: boolean;
  onSelectEssay: (essay: EditorialEssay) => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({ darkMode, onSelectEssay }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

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

    if (listRef.current) {
      const children = listRef.current.children;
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
            trigger: listRef.current,
            start: 'top 85%',
          },
        }
      );
    }
  }, []);

  return (
    <section 
      id="journal" 
      data-section-name="Editorial Journal"
      ref={sectionRef} 
      className={`py-20 lg:py-28 transition-colors duration-300 border-t ${
        darkMode ? 'bg-[#161614] text-[#FDFBF7] border-[rgba(253,251,247,0.15)]' : 'bg-[#FDFBF7] text-[#1A1A1A] border-[rgba(26,26,26,0.15)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b gap-4 ${
          darkMode ? 'border-[rgba(253,251,247,0.15)]' : 'border-[rgba(26,26,26,0.15)]'
        }`}>
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="h-px w-6 bg-[#C66B4A]"></span>
              <span className="text-xs font-mono-editorial uppercase text-[#C66B4A] tracking-widest font-medium">
                EDITORIAL JOURNAL & ESSAYS
              </span>
            </div>
            <h2 className="font-serif-editorial text-[clamp(2.25rem,4.5vw,3.25rem)] font-normal tracking-tight leading-[1.05]">
              Essays on Web Craft
            </h2>
          </div>

          <div className="text-xs font-mono-editorial text-[#C66B4A] uppercase tracking-widest">
            VOL 01 — 2026 EDITION
          </div>
        </div>

        {/* Essay List */}
        <div ref={listRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {EDITORIAL_ESSAYS.map((essay) => (
            <article 
              key={essay.id}
              onClick={() => onSelectEssay(essay)}
              className={`p-8 border cursor-pointer group transition-all duration-300 flex flex-col justify-between ${
                darkMode 
                  ? 'bg-[#1C1C1A] border-[#FDFBF7]/10 hover:border-[#C66B4A]' 
                  : 'bg-[#F5F2EC] border-[#1A1A1A]/10 hover:border-[#C66B4A]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono-editorial text-[#C66B4A] uppercase mb-4">
                  <span>{essay.issueNumber}</span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{essay.readTime}</span>
                  </span>
                </div>

                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal leading-snug mb-3 group-hover:text-[#C66B4A] transition-colors">
                  {essay.title}
                </h3>

                <p className="text-xs font-mono-editorial opacity-60 uppercase mb-4">
                  {essay.subtitle}
                </p>

                <p className="text-xs sm:text-sm font-sans-editorial font-light leading-relaxed opacity-80 mb-6">
                  {essay.excerpt}
                </p>
              </div>

              <div className={`pt-4 border-t flex items-center justify-between text-xs font-mono-editorial text-[#C66B4A] ${
                darkMode ? 'border-[rgba(253,251,247,0.15)]' : 'border-[rgba(26,26,26,0.15)]'
              }`}>
                <span className="uppercase tracking-widest font-medium">READ FULL ESSAY</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
