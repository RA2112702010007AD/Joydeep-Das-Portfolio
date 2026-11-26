import React from 'react';
import { CONTACT_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#052C32] text-[#F5EFE4]/80 border-t border-[#C9A45C]/30 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border border-[#C9A45C] flex items-center justify-center text-[#C9A45C] font-serif font-semibold">
                JD
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-white">{CONTACT_INFO.name}</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
                  {CONTACT_INFO.primaryDesignation}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#F5EFE4]/70 max-w-md leading-relaxed">
              &ldquo;{CONTACT_INFO.brandStatement}&rdquo;
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs">
            <p className="uppercase tracking-[0.16em] text-[#C9A45C] font-semibold mb-3">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-y-2">
              <a href="#home" className="hover:text-[#C9A45C]">Home</a>
              <a href="#about" className="hover:text-[#C9A45C]">About</a>
              <a href="#experience" className="hover:text-[#C9A45C]">Experience</a>
              <a href="#achievements" className="hover:text-[#C9A45C]">Achievements</a>
              <a href="#expertise" className="hover:text-[#C9A45C]">Expertise</a>
              <a href="#consulting" className="hover:text-[#C9A45C]">Consulting</a>
              <a href="#education" className="hover:text-[#C9A45C]">Education</a>
              <a href="#contact" className="hover:text-[#C9A45C]">Contact</a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs">
            <p className="uppercase tracking-[0.16em] text-[#C9A45C] font-semibold mb-3">
              Direct Channels
            </p>
            <p>{CONTACT_INFO.location}</p>
            <p>{CONTACT_INFO.phonePrimary}</p>
            <p>{CONTACT_INFO.email}</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F5EFE4]/55">
          <p>
            &copy; {new Date().getFullYear()} {CONTACT_INFO.name}. Executive Automotive Consulting
            Portfolio.
          </p>
          <p>
            Information compiled from verified LinkedIn &amp; Business Consulting Profile records.
          </p>
        </div>
      </div>
    </footer>
  );
};
