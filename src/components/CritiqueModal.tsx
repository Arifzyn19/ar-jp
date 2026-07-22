import React from 'react';
import { X, CheckCircle2, AlertTriangle, ScrollText } from 'lucide-react';
import { HERO_CRITIQUE_POINTS } from '../data/portfolioData';

interface CritiqueModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const CritiqueModal: React.FC<CritiqueModalProps> = ({ isOpen, onClose, darkMode }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        className={`relative w-full max-w-4xl p-6 sm:p-10 my-8 overflow-hidden shadow-2xl transition-all duration-300 ${
          darkMode ? 'bg-[#1C1C1A] text-[#FAF8F5] border border-[#FAF8F5]/10' : 'bg-[#FAF8F5] text-[#1C1C1A] border border-[#1C1C1A]/10'
        }`}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-hairline">
          <div className="flex items-center space-x-3">
            <ScrollText className="w-5 h-5 text-[#B85B42]" />
            <div>
              <span className="block text-[10px] font-mono-editorial uppercase tracking-widest text-[#B85B42]">
                EDITORIAL CRITIQUE & ANATOMY
              </span>
              <h2 className="font-serif-editorial text-2xl font-normal">
                15 Concrete Weaknesses of Typical Developer Heroes
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 opacity-60 hover:opacity-100 hover:text-[#B85B42] transition-colors"
            aria-label="Close critique modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2 font-sans-editorial text-sm">
          <p className="text-sm leading-relaxed opacity-80 font-light">
            Conventional web developer portfolios rely heavily on SaaS landing page templates, loud buttons, card containers, and artificial gradients. Below is our formal architectural critique listing 15 specific anti-patterns we identified and eliminated in this redesign:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HERO_CRITIQUE_POINTS.map((point, index) => {
              const [title, description] = point.split(': ');
              return (
                <div 
                  key={index} 
                  className={`p-4 border transition-colors ${
                    darkMode 
                      ? 'bg-[#161614] border-[#FAF8F5]/10 hover:border-[#B85B42]/50' 
                      : 'bg-[#F5F2EC] border-[#1C1C1A]/10 hover:border-[#B85B42]/50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <span className="font-mono-editorial text-xs font-bold text-[#B85B42] mt-0.5">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <div>
                      <h3 className="font-serif-editorial text-base font-medium mb-1 text-[#B85B42]">
                        {title}
                      </h3>
                      <p className="text-xs font-light leading-relaxed opacity-80">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Redesign Commitment Statement */}
          <div className={`p-5 mt-6 border-l-2 border-[#B85B42] text-xs font-mono-editorial ${
            darkMode ? 'bg-[#161614]' : 'bg-[#EAE5DB]/50'
          }`}>
            <span className="font-bold text-[#B85B42] block mb-1">
              THE EDITORIAL REDESIGN GUARANTEE
            </span>
            <span>
              Every line of code, spacing token, font weight, and color choice in Arifzyn’s portfolio has been rebuilt from scratch to achieve the quiet, timeless luxury of Kinfolk, Wallpaper*, MUJI, and Kengo Kuma’s spatial architecture.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-hairline flex justify-between items-center text-xs font-mono-editorial">
          <span className="opacity-50">ARIFZYN STUDIO • 2026</span>
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-mono-editorial uppercase tracking-widest bg-[#B85B42] text-[#FAF8F5] hover:bg-[#9E4B35] transition-colors"
          >
            Close Critique
          </button>
        </div>

      </div>
    </div>
  );
};
