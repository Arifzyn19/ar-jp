import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MONOGRAPH_PROJECTS } from '../data/portfolioData';
import { MonographProject } from '../types';

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorkSectionProps {
  darkMode: boolean;
  onSelectProject: (project: MonographProject) => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ darkMode, onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const sectionRef = useRef<HTMLDivElement>(null);
  const projectListRef = useRef<HTMLDivElement>(null);

  const categories = ['ALL', 'Design Architecture', 'Frontend Engineering', 'Interactive Systems'];

  const filteredProjects = activeCategory === 'ALL'
    ? MONOGRAPH_PROJECTS
    : MONOGRAPH_PROJECTS.filter(p => p.category === activeCategory);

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

  useEffect(() => {
    if (projectListRef.current) {
      const articles = projectListRef.current.children;
      gsap.fromTo(
        articles,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        }
      );
    }
  }, [activeCategory]);

  return (
    <section 
      id="selected-work" 
      data-section-name="Selected Works Index"
      ref={sectionRef} 
      className={`py-20 lg:py-28 transition-colors duration-300 border-t ${
        darkMode ? 'bg-[#161614] text-[#FDFBF7] border-[rgba(253,251,247,0.15)]' : 'bg-[#FDFBF7] text-[#1A1A1A] border-[rgba(26,26,26,0.15)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b gap-6 ${
          darkMode ? 'border-[rgba(253,251,247,0.15)]' : 'border-[rgba(26,26,26,0.15)]'
        }`}>
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="h-px w-6 bg-[#C66B4A]"></span>
              <span className="text-xs font-mono-editorial uppercase text-[#C66B4A] tracking-widest font-medium">
                MONOGRAPH INDEX — 2026
              </span>
            </div>
            <h2 className="font-serif-editorial text-[clamp(2.25rem,4.5vw,3.25rem)] font-normal tracking-tight leading-[1.05]">
              Selected Works
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-editorial">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 transition-all duration-200 uppercase tracking-wider ${
                  activeCategory === cat
                    ? 'bg-[#C66B4A] text-[#FDFBF7]'
                    : darkMode
                    ? 'text-[#FDFBF7]/60 hover:text-[#FDFBF7]'
                    : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Monograph List Grid */}
        <div ref={projectListRef} className="space-y-16 lg:space-y-24">
          {filteredProjects.map((project, index) => (
            <article 
              key={project.id}
              className="group flex flex-col lg:flex-row gap-8 lg:gap-12 items-start"
            >
              {/* Left Column: Image Plate (60% Desktop) */}
              <div className="w-full lg:w-[60%] order-2 lg:order-1">
                <div 
                  onClick={() => onSelectProject(project)}
                  className={`cursor-pointer overflow-hidden relative border transition-all duration-300 ${
                    darkMode ? 'border-[rgba(253,251,247,0.15)]' : 'border-[rgba(26,26,26,0.15)]'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="mt-2 flex justify-between items-center text-[10px] font-mono-editorial opacity-50 uppercase tracking-widest">
                  <span>PLATE 0{index + 1} — {project.title}</span>
                  <span>{project.location}</span>
                </div>
              </div>

              {/* Right Column: Typography & Case Study Details (40% Desktop) */}
              <div className="w-full lg:w-[40%] order-1 lg:order-2 flex flex-col justify-between self-stretch py-2 space-y-6">
                <div>
                  <div className="flex items-center space-x-3 text-xs font-mono-editorial text-[#C66B4A] uppercase tracking-widest mb-2">
                    <span>{project.issue}</span>
                    <span>•</span>
                    <span>{project.year}</span>
                    <span>•</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 
                    onClick={() => onSelectProject(project)}
                    className="font-serif-editorial text-3xl sm:text-4xl font-normal leading-tight mb-3 cursor-pointer hover:text-[#C66B4A] transition-colors"
                  >
                    {project.title}
                  </h3>

                  <p className="text-sm font-sans-editorial font-light leading-relaxed opacity-80 mb-6">
                    {project.summary}
                  </p>

                  {/* Materials List */}
                  <div className="space-y-2 mb-6">
                    <span className="block text-[10px] font-mono-editorial uppercase opacity-50 tracking-wider">
                      CRAFT & MATERIALS
                    </span>
                    <div className="flex flex-wrap gap-2 text-xs font-mono-editorial">
                      {project.materialsAndCraft.map((item, i) => (
                        <span 
                          key={i}
                          className={`px-2.5 py-1 text-[11px] border ${
                            darkMode ? 'bg-[#1C1C1A] border-[#FDFBF7]/10' : 'bg-[#F5F2EC] border-[#1A1A1A]/10'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Inspect Trigger */}
                <div className={`pt-4 border-t flex items-center justify-between text-xs font-mono-editorial ${
                  darkMode ? 'border-[rgba(253,251,247,0.15)]' : 'border-[rgba(26,26,26,0.15)]'
                }`}>
                  <span className="opacity-50">{project.readingTime}</span>
                  <button
                    onClick={() => onSelectProject(project)}
                    className="group/btn inline-flex items-center space-x-2 text-[#C66B4A] hover:underline font-medium"
                  >
                    <span>INSPECT MONOGRAPH</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
