import React, { useState } from 'react';
import { X, Send, Copy, Check, Mail, MapPin, Compass } from 'lucide-react';

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const ContactDrawer: React.FC<ContactDrawerProps> = ({ isOpen, onClose, darkMode }) => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '', projectType: 'Design & Code' });

  if (!isOpen) return null;

  const emailAddress = "aldashakila23@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-fade-in">
      {/* Drawer */}
      <div 
        className={`relative w-full max-w-xl h-full overflow-y-auto p-8 sm:p-12 transition-all duration-300 border-l shadow-2xl ${
          darkMode ? 'bg-[#161614] text-[#FAF8F5] border-[#FAF8F5]/10' : 'bg-[#FAF8F5] text-[#1C1C1A] border-[#1C1C1A]/10'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-hairline">
          <div className="flex items-center space-x-3 text-xs font-mono-editorial text-[#B85B42] uppercase tracking-widest">
            <span>INQUIRY & DISPATCH</span>
            <span>•</span>
            <span>ISSUE 01</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 opacity-60 hover:opacity-100 hover:text-[#B85B42] transition-colors"
            aria-label="Close contact drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-8 font-sans-editorial">
          <div>
            <h2 className="font-serif-editorial text-4xl font-normal mb-2">
              Initiate Monograph & Studio Project
            </h2>
            <p className="text-sm font-light opacity-80 leading-relaxed">
              Arifzyn Studio accepts a limited number of design, architecture, and engineering commissions per year.
            </p>
          </div>

          {/* Quick Copy Email Box */}
          <div className={`p-5 border flex items-center justify-between text-xs font-mono-editorial ${
            darkMode ? 'bg-[#1C1C1A] border-[#FAF8F5]/10' : 'bg-[#F5F2EC] border-[#1C1C1A]/10'
          }`}>
            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-[#B85B42]" />
              <span className="font-medium">{emailAddress}</span>
            </div>

            <button
              onClick={handleCopyEmail}
              className="flex items-center space-x-1.5 text-[#B85B42] hover:underline"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'COPIED' : 'COPY EMAIL'}</span>
            </button>
          </div>

          {/* Form */}
          {submitted ? (
            <div className={`p-8 text-center border space-y-3 ${
              darkMode ? 'bg-[#1C1C1A] border-[#B85B42]' : 'bg-[#F5F2EC] border-[#B85B42]'
            }`}>
              <Check className="w-8 h-8 text-[#B85B42] mx-auto" />
              <h3 className="font-serif-editorial text-2xl font-medium">Inquiry Received</h3>
              <p className="text-xs font-mono-editorial opacity-80">
                Thank you for dispatching your message. We will respond within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-4 py-2 text-xs font-mono-editorial uppercase bg-[#B85B42] text-[#FAF8F5]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-mono-editorial uppercase tracking-wider mb-2 opacity-70">
                  YOUR NAME OR ORGANISATION
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Kenzo Atelier"
                  className={`w-full p-3 text-sm border font-sans-editorial outline-none transition-colors ${
                    darkMode 
                      ? 'bg-[#1C1C1A] border-[#FAF8F5]/20 focus:border-[#B85B42]' 
                      : 'bg-[#F5F2EC] border-[#1C1C1A]/20 focus:border-[#B85B42]'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-mono-editorial uppercase tracking-wider mb-2 opacity-70">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@studio.com"
                  className={`w-full p-3 text-sm border font-sans-editorial outline-none transition-colors ${
                    darkMode 
                      ? 'bg-[#1C1C1A] border-[#FAF8F5]/20 focus:border-[#B85B42]' 
                      : 'bg-[#F5F2EC] border-[#1C1C1A]/20 focus:border-[#B85B42]'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-mono-editorial uppercase tracking-wider mb-2 opacity-70">
                  COMMISSION SCOPE
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className={`w-full p-3 text-sm border font-sans-editorial outline-none transition-colors ${
                    darkMode 
                      ? 'bg-[#1C1C1A] border-[#FAF8F5]/20 focus:border-[#B85B42]' 
                      : 'bg-[#F5F2EC] border-[#1C1C1A]/20 focus:border-[#B85B42]'
                  }`}
                >
                  <option value="Design & Code">Design & Code (Full Architecture)</option>
                  <option value="Frontend Craft">Frontend Craft & Motion</option>
                  <option value="Interactive System">Interactive System & WebGL</option>
                  <option value="Editorial Consulting">Editorial & Typographic Consulting</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono-editorial uppercase tracking-wider mb-2 opacity-70">
                  PROJECT SPECIFICATION & TIMELINE
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your vision, requirements, and target timeline..."
                  className={`w-full p-3 text-sm border font-sans-editorial outline-none transition-colors ${
                    darkMode 
                      ? 'bg-[#1C1C1A] border-[#FAF8F5]/20 focus:border-[#B85B42]' 
                      : 'bg-[#F5F2EC] border-[#1C1C1A]/20 focus:border-[#B85B42]'
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#B85B42] text-[#FAF8F5] text-xs font-mono-editorial uppercase tracking-widest hover:bg-[#9E4B35] transition-colors flex items-center justify-center space-x-2"
              >
                <span>DISPATCH INQUIRY</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}

          {/* Location details */}
          <div className="pt-6 border-t border-hairline flex items-center space-x-3 text-xs font-mono-editorial opacity-60">
            <Compass className="w-4 h-4 text-[#B85B42]" />
            <span>35.6762° N, 139.6503° E — TOKYO / KYOTO / REMOTE</span>
          </div>

        </div>

      </div>
    </div>
  );
};
