import React, { useState } from 'react';
import { ArrowUp, Compass, Sparkles, BookOpen, ExternalLink, RefreshCw } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  onOpenContact: () => void;
  onOpenCritique: () => void;
}

interface FieldNoteItem {
  id: string;
  category: 'TYPOGRAPHY' | 'SUBTRACTIVE UI' | 'DIGITAL WABI-SABI' | 'CRAFT ARCHITECTURE';
  title: string;
  source: string;
  summary: string;
  date: string;
}

const FIELD_NOTES_DATA: FieldNoteItem[] = [
  {
    id: 'fn-01',
    category: 'TYPOGRAPHY',
    title: 'Optical Variable Serif & Optical Size Tuning',
    source: 'Schick Toikka / Type Study 2026',
    summary: 'High-contrast serif headings with variable optical sizing (opsz 6–72) replace static web fonts, restoring tactile print dignity to digital publications.',
    date: '2026.07'
  },
  {
    id: 'fn-02',
    category: 'SUBTRACTIVE UI',
    title: 'Elimination of Visual Noise & Cluttered Cards',
    source: 'Its Nice That & Studio8585',
    summary: 'Replacing arbitrary drop shadows and nested cards with 1px hairline rules and generous negative space reduces cognitive load by up to 40%.',
    date: '2026.06'
  },
  {
    id: 'fn-03',
    category: 'DIGITAL WABI-SABI',
    title: 'Warm Ivory Canvases & Organic Vermilion Rules',
    source: 'Kinfolk / MUJI Digital Monograph',
    summary: 'Warm paper backdrops (#FDFBF7 / #161614) paired with muted vermilion accents (#C66B4A) create calm, eye-safe publication environments.',
    date: '2026.07'
  },
  {
    id: 'fn-04',
    category: 'CRAFT ARCHITECTURE',
    title: 'Keyboard-First Editorial Reader Controls',
    source: 'Arifzyn Atelier Research',
    summary: 'Integrating j/k key pagination allows power users and digital bibliophiles to navigate long-form monographs without breaking reading momentum.',
    date: '2026.07'
  }
];

export const Footer: React.FC<FooterProps> = ({ darkMode, onOpenContact, onOpenCritique }) => {
  const [activeTab, setActiveTab] = useState<string>('ALL');
  const [expandedNote, setExpandedNote] = useState<string | null>(null);

  const categories = ['ALL', 'TYPOGRAPHY', 'SUBTRACTIVE UI', 'DIGITAL WABI-SABI', 'CRAFT ARCHITECTURE'];

  const filteredNotes = activeTab === 'ALL'
    ? FIELD_NOTES_DATA
    : FIELD_NOTES_DATA.filter(n => n.category === activeTab);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      id="footer"
      data-section-name="Footer & Field Notes"
      className={`pt-16 pb-12 border-t transition-colors duration-300 text-xs font-mono-editorial ${
        darkMode ? 'bg-[#161614] text-[#FDFBF7]/80 border-[rgba(253,251,247,0.15)]' : 'bg-[#FDFBF7] text-[#1A1A1A]/80 border-[rgba(26,26,26,0.15)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
        
        {/* Field Notes: Current Editorial Landscape & Design Trends */}
        <div className={`p-6 sm:p-8 border relative ${
          darkMode ? 'bg-[#1C1C1A] border-[#FDFBF7]/15' : 'bg-[#F5F2EC] border-[#1A1A1A]/15'
        }`}>
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 mb-6 border-b border-hairline gap-4">
            <div className="flex items-center space-x-3">
              <span className="w-2 h-2 rounded-full bg-[#C66B4A] animate-pulse"></span>
              <span className="text-xs font-mono-editorial uppercase text-[#C66B4A] tracking-widest font-semibold">
                FIELD NOTES — CURRENT EDITORIAL LANDSCAPE & DESIGN TRENDS
              </span>
            </div>

            <div className="flex items-center space-x-2 text-[11px] opacity-60">
              <Compass className="w-3.5 h-3.5 text-[#C66B4A]" />
              <span>LIVE OBSERVER • 2026 EDITION</span>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-2.5 py-1 text-[10px] uppercase tracking-wider transition-all border ${
                  activeTab === cat
                    ? 'bg-[#C66B4A] text-[#FDFBF7] border-[#C66B4A]'
                    : darkMode
                    ? 'border-[#FDFBF7]/10 text-[#FDFBF7]/60 hover:text-[#FDFBF7]'
                    : 'border-[#1A1A1A]/10 text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Field Notes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredNotes.map((note) => (
              <div 
                key={note.id}
                onClick={() => setExpandedNote(expandedNote === note.id ? null : note.id)}
                className={`p-4 border cursor-pointer transition-all duration-200 ${
                  darkMode 
                    ? 'bg-[#161614] border-[#FDFBF7]/10 hover:border-[#C66B4A]' 
                    : 'bg-[#FDFBF7] border-[#1A1A1A]/10 hover:border-[#C66B4A]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-[#C66B4A] uppercase tracking-wider mb-1.5">
                  <span>{note.category}</span>
                  <span>{note.date}</span>
                </div>

                <h4 className="font-serif-editorial text-base font-normal mb-1.5 leading-snug">
                  {note.title}
                </h4>

                <p className="text-xs font-sans-editorial font-light opacity-80 leading-relaxed">
                  {note.summary}
                </p>

                <div className="mt-3 pt-2 border-t border-hairline flex items-center justify-between text-[10px] opacity-50">
                  <span>{note.source}</span>
                  <span className="text-[#C66B4A] uppercase">Inspect Note →</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Brand & Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-4">
          
          {/* Brand & Rights */}
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
            <span className="font-serif-editorial text-lg text-[#C66B4A] normal-case">Arifzyn Studio</span>
            <span className="hidden sm:inline-block opacity-40">•</span>
            <span className="opacity-60">© 2026 ARIFZYN PRESS. ALL RIGHTS RESERVED.</span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center space-x-6">
            <button 
              onClick={onOpenContact} 
              className="hover:text-[#C66B4A] transition-colors uppercase tracking-wider"
            >
              INQUIRE
            </button>

            <button 
              onClick={onOpenCritique} 
              className="hover:text-[#C66B4A] transition-colors uppercase tracking-wider text-[#C66B4A]"
            >
              CRITIQUE (15)
            </button>

            <a 
              href="#colophon" 
              className="hover:text-[#C66B4A] transition-colors uppercase tracking-wider"
            >
              COLOPHON
            </a>

            <button
              onClick={scrollToTop}
              className={`p-2 border transition-colors flex items-center space-x-1 ${
                darkMode ? 'border-[#FDFBF7]/20 hover:border-[#C66B4A] hover:text-[#C66B4A]' : 'border-[#1A1A1A]/20 hover:border-[#C66B4A] hover:text-[#C66B4A]'
              }`}
              title="Return to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>TOP</span>
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};
