import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight, Eye, ShieldCheck, Compass } from 'lucide-react';
import { gsap } from 'gsap';

interface HeroSectionProps {
  darkMode: boolean;
  onOpenCritique: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ darkMode, onOpenCritique }) => {
  const topRuleRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const footerRuleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Top rule animation
      if (topRuleRef.current) {
        gsap.fromTo(
          topRuleRef.current,
          { opacity: 0, y: -15 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.1 }
        );
      }

      // Hero elements stagger animation
      if (heroContentRef.current) {
        const elements = heroContentRef.current.children;
        gsap.fromTo(
          elements,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.15,
            ease: 'power3.out',
            delay: 0.2,
          }
        );
      }

      // Footer rule animation
      if (footerRuleRef.current) {
        gsap.fromTo(
          footerRuleRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1.2, ease: 'power2.out', delay: 0.8 }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="hero"
      data-section-name="Hero & Overview"
      className={`relative w-full pt-8 pb-16 lg:py-20 transition-colors duration-300 ${
        darkMode ? 'bg-[#161614] text-[#FDFBF7]' : 'bg-[#FDFBF7] text-[#1A1A1A]'
      }`}
    >
      {/* Container with wide maximum width and generous editorial margins */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Top Hairline Metadata Rule */}
        <div 
          ref={topRuleRef}
          className={`w-full py-3 mb-10 lg:mb-16 border-t border-b flex flex-wrap items-center justify-between text-[11px] font-mono-editorial uppercase tracking-widest ${
            darkMode ? 'border-[rgba(253,251,247,0.15)] text-[#FDFBF7]/60' : 'border-[rgba(26,26,26,0.15)] text-[#1A1A1A]/60'
          }`}
        >
          <div className="flex items-center space-x-6 py-1">
            <span className="text-[#C66B4A] font-semibold">ISSUE 01</span>
            <span className="hidden sm:inline-block">•</span>
            <span className="hidden sm:inline-block">2026 MONOGRAPH</span>
            <span className="hidden md:inline-block">•</span>
            <span className="hidden md:inline-block">INDEPENDENT DEVELOPER</span>
          </div>

          <div className="flex items-center space-x-6 py-1">
            <span>TOKYO / KYOTO / REMOTE</span>
            <span className="hidden sm:inline-block">•</span>
            <span className="hidden sm:inline-block">READING TIME: 3 MIN</span>
          </div>
        </div>

        {/* Hero Main Typography Block */}
        <div className="max-w-4xl py-4">
          <div ref={heroContentRef} className="flex flex-col space-y-8">
            
            {/* Small Editorial Label */}
            <div className="flex items-center space-x-3">
              <span className="h-px w-8 bg-[#C66B4A] inline-block"></span>
              <span className="text-[11px] font-mono-editorial uppercase tracking-[0.25em] text-[#C66B4A] font-bold">
                DESIGN & CODE
              </span>
            </div>

            {/* Large Elegant Serif Heading using Modular Scale (Major Third) */}
            <h1 className="font-serif-editorial italic font-medium text-[clamp(3.5rem,8.5vw,7.25rem)] tracking-tight leading-[0.88] -ml-1">
              Arifzyn
            </h1>

            {/* Supporting Copy */}
            <p className={`text-base sm:text-xl font-sans-editorial font-light leading-relaxed max-w-2xl ${
              darkMode ? 'text-[#FDFBF7]/80' : 'text-[#1A1A1A]/80'
            }`}>
              Crafting thoughtful digital experiences through design, engineering and obsessive attention to detail.
            </p>

            {/* Micro Metadata Table / Details */}
            <div className={`py-4 my-2 border-t border-b grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs font-mono-editorial max-w-2xl ${
              darkMode ? 'border-[rgba(253,251,247,0.15)] text-[#FDFBF7]/70' : 'border-[rgba(26,26,26,0.15)] text-[#1A1A1A]/70'
            }`}>
              <div>
                <span className="block text-[10px] opacity-50 uppercase tracking-wider">DISCIPLINE</span>
                <span className="font-medium">Web Architecture & Craft</span>
              </div>
              <div>
                <span className="block text-[10px] opacity-50 uppercase tracking-wider">ESTABLISHED</span>
                <span className="font-medium">Tokyo / Kyoto • 2026</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-[10px] opacity-50 uppercase tracking-wider">ISSUE</span>
                <span className="font-medium">No. 01 • Independent Dev</span>
              </div>
            </div>

            {/* CTA Buttons & Interactive Indicators */}
            <div className="pt-2 flex flex-wrap items-center gap-6 sm:gap-8 text-sm font-sans-editorial">
              
              {/* Primary CTA */}
              <a
                href="#selected-work"
                className="group inline-flex items-center space-x-2 font-bold text-xs font-mono-editorial uppercase tracking-[0.2em] border-b border-[#1A1A1A] pb-1 text-[#C66B4A] hover:border-[#C66B4A] transition-all"
              >
                <span>Selected Work</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-200" />
              </a>

              {/* Secondary CTA / Scroll Indicator */}
              <a
                href="#selected-work"
                className={`inline-flex items-center space-x-2 text-xs font-mono-editorial uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity ${
                  darkMode ? 'text-[#FDFBF7]' : 'text-[#1A1A1A]'
                }`}
              >
                <span>Scroll</span>
                <ArrowDown className="w-3 h-3 animate-bounce text-[#C66B4A]" />
              </a>

              {/* Critique Modal Button */}
              <button
                onClick={onOpenCritique}
                className="inline-flex items-center space-x-1.5 text-xs font-mono-editorial opacity-70 hover:opacity-100 text-[#C66B4A] hover:underline transition-all"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Editorial Critique</span>
              </button>

            </div>

          </div>
        </div>

        {/* Bottom Hairline Divider */}
        <div 
          ref={footerRuleRef}
          className={`mt-16 lg:mt-24 pt-6 border-t flex flex-wrap justify-between items-center text-xs font-mono-editorial ${
            darkMode ? 'border-[rgba(253,251,247,0.15)] text-[#FDFBF7]/50' : 'border-[rgba(26,26,26,0.15)] text-[#1A1A1A]/50'
          }`}
        >
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C66B4A]" />
            <span>ACCESSIBLE & LIGHTWEIGHT SINGLE-PAGE PUBLICATION</span>
          </div>
          <div className="mt-2 sm:mt-0 font-serif-editorial italic text-sm text-[#C66B4A]">
            "Architecture is a backdrop for life." — Kengo Kuma
          </div>
        </div>

      </div>
    </section>
  );
};
