/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { StudioPrinciplesSection } from './components/StudioPrinciplesSection';
import { JournalSection } from './components/JournalSection';
import { AtelierSection } from './components/AtelierSection';
import { ColophonSection } from './components/ColophonSection';
import { Footer } from './components/Footer';
import { CritiqueModal } from './components/CritiqueModal';
import { MonographDrawer } from './components/MonographDrawer';
import { EssayDrawer } from './components/EssayDrawer';
import { ContactDrawer } from './components/ContactDrawer';
import { MonographProject, EditorialEssay } from './types';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('arifzyn_theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [critiqueOpen, setCritiqueOpen] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<MonographProject | null>(null);
  const [selectedEssay, setSelectedEssay] = useState<EditorialEssay | null>(null);

  // Scroll Progress & Keyboard Navigation State
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [navToast, setNavToast] = useState<string | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('arifzyn_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('arifzyn_theme', 'light');
    }
  }, [darkMode]);

  // Handle Scroll Progress
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (totalHeight > 0) {
            const currentProgress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle 'j' and 'k' Keyboard Navigation Between Editorial Sections
  useEffect(() => {
    const sectionIds = ['hero', 'selected-work', 'principles', 'journal', 'atelier', 'colophon', 'footer'];

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      // Ignore keybindings if user is inside an input, textarea, or if a modal/drawer is active
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable ||
        critiqueOpen ||
        contactOpen ||
        selectedProject !== null ||
        selectedEssay !== null
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'j' || key === 'k') {
        e.preventDefault();

        const currentY = window.scrollY + 80;
        const sectionEls = sectionIds
          .map(id => document.getElementById(id))
          .filter((el): el is HTMLElement => el !== null);

        if (sectionEls.length === 0) return;

        if (key === 'j') {
          // Scroll to next section
          const next = sectionEls.find(el => el.offsetTop > currentY + 30);
          if (next) {
            next.scrollIntoView({ behavior: 'smooth' });
            const name = next.getAttribute('data-section-name') || next.id.toUpperCase();
            triggerNavToast(`[J] NEXT: ${name}`);
          }
        } else if (key === 'k') {
          // Scroll to previous section
          const prev = [...sectionEls].reverse().find(el => el.offsetTop < currentY - 60);
          if (prev) {
            prev.scrollIntoView({ behavior: 'smooth' });
            const name = prev.getAttribute('data-section-name') || prev.id.toUpperCase();
            triggerNavToast(`[K] PREV: ${name}`);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [critiqueOpen, contactOpen, selectedProject, selectedEssay]);

  let toastTimer: NodeJS.Timeout;
  const triggerNavToast = (msg: string) => {
    setNavToast(msg);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      setNavToast(null);
    }, 2200);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans-editorial relative ${
      darkMode ? 'bg-[#161614] text-[#FDFBF7]' : 'bg-[#FDFBF7] text-[#1A1A1A]'
    }`}>
      
      {/* Hairline Thin Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[100] h-[2px] bg-transparent pointer-events-none">
        <div 
          className="h-full bg-[#C66B4A] transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Keyboard Navigation Toast */}
      {navToast && (
        <div className={`fixed bottom-6 right-6 z-[90] px-4 py-2 border font-mono-editorial text-xs uppercase tracking-widest transition-all duration-200 animate-fade-in shadow-2xl ${
          darkMode ? 'bg-[#1C1C1A] text-[#FDFBF7] border-[#C66B4A]' : 'bg-[#FDFBF7] text-[#1A1A1A] border-[#C66B4A]'
        }`}>
          <span className="text-[#C66B4A] font-semibold">{navToast}</span>
        </div>
      )}

      {/* Editorial Navigation Header */}
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        onOpenCritique={() => setCritiqueOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Main Publication Container */}
      <main>
        {/* Hero Section */}
        <HeroSection 
          darkMode={darkMode}
          onOpenCritique={() => setCritiqueOpen(true)}
        />

        {/* Selected Work (Monographs) */}
        <SelectedWorkSection 
          darkMode={darkMode}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* Spatial & Architectural Manifesto */}
        <StudioPrinciplesSection darkMode={darkMode} />

        {/* Editorial Journal & Essays */}
        <JournalSection 
          darkMode={darkMode}
          onSelectEssay={(essay) => setSelectedEssay(essay)}
        />

        {/* Atelier & Engineering Standards */}
        <AtelierSection darkMode={darkMode} />

        {/* Publication Colophon */}
        <ColophonSection darkMode={darkMode} />
      </main>

      {/* Footer & Field Notes */}
      <Footer 
        darkMode={darkMode}
        onOpenContact={() => setContactOpen(true)}
        onOpenCritique={() => setCritiqueOpen(true)}
      />

      {/* Interactive Drawers & Modals */}
      <CritiqueModal 
        isOpen={critiqueOpen}
        onClose={() => setCritiqueOpen(false)}
        darkMode={darkMode}
      />

      <MonographDrawer 
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        darkMode={darkMode}
      />

      <EssayDrawer 
        essay={selectedEssay}
        onClose={() => setSelectedEssay(null)}
        darkMode={darkMode}
      />

      <ContactDrawer 
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        darkMode={darkMode}
      />

    </div>
  );
}
