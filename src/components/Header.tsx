import React from 'react';
import { Compass, Moon, Sun, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenCritique: () => void;
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  onOpenCritique,
  onOpenContact
}) => {
  return (
    <header className={`sticky top-0 z-40 w-full transition-colors duration-300 border-b ${
      darkMode 
        ? 'bg-[#161614]/90 text-[#FAF8F5] border-rgba(250,248,245,0.1) backdrop-blur-md' 
        : 'bg-[#FAF8F5]/90 text-[#1C1C1A] border-[rgba(28,28,26,0.08)] backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between text-xs font-mono-editorial uppercase tracking-widest">
        
        {/* Left: Brand Identity & Publication Name */}
        <div className="flex items-center space-x-6">
          <a href="#" className="font-serif-editorial text-xl tracking-tight normal-case font-medium hover:text-[#B85B42] transition-colors">
            Arifzyn <span className="font-mono-editorial text-[10px] text-[#B85B42] ml-1.5 align-top">STUDIO</span>
          </a>
          <span className="hidden md:inline-block text-[#B85B42]">•</span>
          <span className="hidden md:inline-block text-[10px] opacity-60 tracking-widest">
            ISSUE 01 — 2026
          </span>
        </div>

        {/* Center: Geographical Coordinates / Location */}
        <div className="hidden lg:flex items-center space-x-2 text-[10px] opacity-50 tracking-widest">
          <Compass className="w-3 h-3 text-[#B85B42]" />
          <span>35.6762° N, 139.6503° E — TOKYO / KYOTO</span>
        </div>

        {/* Right Nav Links & Controls */}
        <nav className="flex items-center space-x-6 lg:space-x-8">
          <a 
            href="#selected-work" 
            className="hover:text-[#B85B42] transition-colors hidden sm:inline-block"
          >
            INDEX
          </a>

          <a 
            href="#principles" 
            className="hover:text-[#B85B42] transition-colors hidden sm:inline-block"
          >
            MANIFESTO
          </a>

          <a 
            href="#journal" 
            className="hover:text-[#B85B42] transition-colors hidden md:inline-block"
          >
            ESSAYS
          </a>

          {/* Critique Trigger Button */}
          <button
            onClick={onOpenCritique}
            className="hover:text-[#B85B42] transition-colors flex items-center space-x-1 underline decoration-dotted underline-offset-4 text-[#B85B42]"
            title="View Editorial Critique of Hero Design"
          >
            <span>CRITIQUE (15)</span>
          </button>

          {/* Contact Inquiry Drawer Trigger */}
          <button
            onClick={onOpenContact}
            className={`px-3 py-1.5 border transition-all duration-200 flex items-center space-x-1 ${
              darkMode 
                ? 'border-[#FDFBF7]/20 hover:border-[#C66B4A] hover:text-[#C66B4A]' 
                : 'border-[#1A1A1A]/20 hover:border-[#C66B4A] hover:text-[#C66B4A]'
            }`}
          >
            <span>INQUIRE</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>

          {/* Mode Toggle (Ivory Paper vs Charcoal Night) */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-2.5 py-1 border flex items-center space-x-2 transition-all duration-300 text-[10px] font-mono-editorial tracking-widest ${
              darkMode
                ? 'border-[#C66B4A]/40 bg-[#1C1C1A] text-[#FDFBF7] hover:border-[#C66B4A]'
                : 'border-[#1A1A1A]/20 bg-[#F5F2EC] text-[#1A1A1A] hover:border-[#C66B4A]'
            }`}
            aria-label="Toggle Color Theme"
            title={darkMode ? 'Switch to Warm Ivory Light Mode' : 'Switch to Charcoal Night Mode'}
          >
            {darkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#C66B4A]" />
                <span className="hidden sm:inline-block">IVORY</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#1A1A1A]" />
                <span className="hidden sm:inline-block">NOCTURNE</span>
              </>
            )}
          </button>
        </nav>

      </div>
    </header>
  );
};
