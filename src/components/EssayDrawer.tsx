import React from 'react';
import { X, BookOpen, Clock, Tag } from 'lucide-react';
import { EditorialEssay } from '../types';

interface EssayDrawerProps {
  essay: EditorialEssay | null;
  onClose: () => void;
  darkMode: boolean;
}

export const EssayDrawer: React.FC<EssayDrawerProps> = ({ essay, onClose, darkMode }) => {
  if (!essay) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-fade-in">
      {/* Slide-over Drawer Sheet */}
      <div 
        className={`relative w-full max-w-2xl h-full overflow-y-auto p-8 sm:p-12 transition-all duration-300 border-l shadow-2xl ${
          darkMode ? 'bg-[#161614] text-[#FAF8F5] border-[#FAF8F5]/10' : 'bg-[#FAF8F5] text-[#1C1C1A] border-[#1C1C1A]/10'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-hairline">
          <div className="flex items-center space-x-3 text-xs font-mono-editorial text-[#B85B42] uppercase tracking-widest">
            <span>{essay.issueNumber}</span>
            <span>•</span>
            <span>{essay.date}</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 opacity-60 hover:opacity-100 hover:text-[#B85B42] transition-colors"
            aria-label="Close essay modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Essay Content */}
        <div className="space-y-8 font-sans-editorial">
          
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono-editorial opacity-60 uppercase mb-2">
              <Tag className="w-3.5 h-3.5 text-[#B85B42]" />
              <span>{essay.category}</span>
              <span>•</span>
              <Clock className="w-3.5 h-3.5 text-[#B85B42]" />
              <span>{essay.readTime}</span>
            </div>

            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal leading-tight mb-4">
              {essay.title}
            </h2>

            <p className="text-base font-serif-editorial italic opacity-80 leading-relaxed border-l-2 border-[#B85B42] pl-4 py-1">
              {essay.subtitle}
            </p>
          </div>

          {/* Key Takeaways Box */}
          <div className={`p-6 border ${
            darkMode ? 'bg-[#1C1C1A] border-[#FAF8F5]/10' : 'bg-[#F5F2EC] border-[#1C1C1A]/10'
          }`}>
            <h3 className="text-xs font-mono-editorial uppercase text-[#B85B42] tracking-widest mb-3 flex items-center space-x-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>ESSAY ESSENCE & TAKEAWAYS</span>
            </h3>
            <ul className="space-y-2 text-xs font-mono-editorial">
              {essay.keyTakeaways.map((takeaway, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <span className="text-[#B85B42]">•</span>
                  <span className="opacity-90 leading-relaxed">{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Markdown Body Text Rendered cleanly */}
          <div className="prose prose-neutral max-w-none space-y-6 text-sm sm:text-base font-light leading-relaxed opacity-90 font-sans-editorial">
            {essay.contentMarkdown.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="font-serif-editorial text-2xl font-normal text-[#B85B42] pt-4 mb-2">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.trim().startsWith('- ')) {
                return (
                  <ul key={index} className="space-y-2 pl-4 text-xs font-mono-editorial my-4">
                    {paragraph.split('\n').map((li, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-[#B85B42]">—</span>
                        <span>{li.replace('- ', '')}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={index} className="leading-relaxed font-light">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Close Action */}
          <div className="pt-8 border-t border-hairline flex justify-between items-center">
            <span className="text-xs font-mono-editorial opacity-50">PUBLISHED BY ARIFZYN PRESS</span>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-[#B85B42] text-[#FAF8F5] text-xs font-mono-editorial uppercase tracking-widest hover:bg-[#9E4B35] transition-colors"
            >
              FINISH READING
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
