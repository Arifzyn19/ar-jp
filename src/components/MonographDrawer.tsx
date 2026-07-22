import React from 'react';
import { X, ExternalLink, Github, Sparkles, BookOpen, Layers, Cpu, Palette } from 'lucide-react';
import { MonographProject } from '../types';

interface MonographDrawerProps {
  project: MonographProject | null;
  onClose: () => void;
  darkMode: boolean;
}

export const MonographDrawer: React.FC<MonographDrawerProps> = ({ project, onClose, darkMode }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-fade-in">
      {/* Slide-over Drawer Sheet */}
      <div 
        className={`relative w-full max-w-2xl h-full overflow-y-auto p-8 sm:p-12 transition-all duration-300 border-l shadow-2xl ${
          darkMode ? 'bg-[#161614] text-[#FAF8F5] border-[#FAF8F5]/10' : 'bg-[#FAF8F5] text-[#1C1C1A] border-[#1C1C1A]/10'
        }`}
      >
        {/* Top Sticky Header */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-hairline">
          <div className="flex items-center space-x-3 text-xs font-mono-editorial text-[#B85B42] uppercase tracking-widest">
            <span>MONOGRAPH ISSUE</span>
            <span>•</span>
            <span>{project.issue}</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 opacity-60 hover:opacity-100 hover:text-[#B85B42] transition-colors"
            aria-label="Close project drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Project Content */}
        <div className="space-y-8 font-sans-editorial">
          
          {/* Header Metadata */}
          <div>
            <div className="flex items-center space-x-3 text-xs font-mono-editorial opacity-60 uppercase mb-2">
              <span>{project.category}</span>
              <span>•</span>
              <span>{project.year}</span>
              <span>•</span>
              <span>{project.location}</span>
            </div>

            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal leading-tight mb-3">
              {project.title}
            </h2>

            <p className="text-base font-light opacity-80 leading-relaxed italic font-serif-editorial">
              "{project.subtitle}"
            </p>
          </div>

          {/* Project Image Plate */}
          <div className="relative w-full">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover block border border-hairline"
            />
            <div className="mt-2 text-[10px] font-mono-editorial opacity-40 uppercase tracking-widest flex justify-between">
              <span>PLATE ARCHIVE</span>
              <span>{project.readingTime}</span>
            </div>
          </div>

          {/* Color Palette Swatches */}
          <div className="py-4 border-t border-b border-hairline flex items-center justify-between">
            <span className="text-xs font-mono-editorial uppercase opacity-60">
              PALETTE SPECIFICATION
            </span>
            <div className="flex space-x-2">
              {project.colorPaletteHex.map((hex, i) => (
                <div key={i} className="flex items-center space-x-1 text-[10px] font-mono-editorial">
                  <span 
                    className="w-3.5 h-3.5 inline-block border border-black/20" 
                    style={{ backgroundColor: hex }}
                  />
                  <span className="opacity-70">{hex}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-xs font-mono-editorial uppercase text-[#B85B42] tracking-widest mb-2 flex items-center space-x-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>PROJECT OVERVIEW</span>
            </h3>
            <p className="text-sm font-light leading-relaxed opacity-90">
              {project.summary}
            </p>
          </div>

          {/* Architectural Notes */}
          <div>
            <h3 className="text-xs font-mono-editorial uppercase text-[#B85B42] tracking-widest mb-3 flex items-center space-x-2">
              <Cpu className="w-3.5 h-3.5" />
              <span>SYSTEM ARCHITECTURE & INNOVATIONS</span>
            </h3>
            <ul className="space-y-2 text-xs font-mono-editorial">
              {project.architectureNotes.map((note, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <span className="text-[#B85B42]">—</span>
                  <span className="opacity-80 leading-relaxed">{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Materials & Craft */}
          <div>
            <h3 className="text-xs font-mono-editorial uppercase text-[#B85B42] tracking-widest mb-3 flex items-center space-x-2">
              <Layers className="w-3.5 h-3.5" />
              <span>MATERIALS & CRAFT SPECIFICATIONS</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.materialsAndCraft.map((item, i) => (
                <span 
                  key={i}
                  className={`px-3 py-1.5 text-xs font-mono-editorial border ${
                    darkMode ? 'bg-[#1C1C1A] border-[#FAF8F5]/10' : 'bg-[#F5F2EC] border-[#1C1C1A]/10'
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Links & CTA */}
          <div className="pt-6 border-t border-hairline flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-[#B85B42] text-[#FAF8F5] text-xs font-mono-editorial uppercase tracking-widest hover:bg-[#9E4B35] transition-colors flex items-center space-x-2"
              >
                <span>VISIT LIVE PUBLICATION</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={onClose}
              className={`px-6 py-3 text-xs font-mono-editorial uppercase tracking-widest border transition-colors ${
                darkMode ? 'border-[#FAF8F5]/20 hover:border-[#B85B42]' : 'border-[#1C1C1A]/20 hover:border-[#B85B42]'
              }`}
            >
              CLOSE MONOGRAPH
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
