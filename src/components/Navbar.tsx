import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Consulting', href: '#consulting' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#073B43]/95 backdrop-blur-md border-b border-[#C9A45C]/25 shadow-lg'
          : 'bg-gradient-to-b from-[#052C32]/90 via-[#073B43]/60 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Executive Monogram & Name */}
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Joydeep Das Home"
          >
            <div className="w-10 h-10 border border-[#C9A45C] bg-[#052C32] flex items-center justify-center text-[#C9A45C] font-serif text-lg font-semibold tracking-wider transition-colors group-hover:bg-[#C9A45C] group-hover:text-[#073B43]">
              JD
            </div>
            <div className="hidden sm:block">
              <p className="font-serif text-white text-base font-semibold tracking-wide leading-tight">
                Joydeep Das
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A45C]">
                Automotive Consulting
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.16em] text-[#F5EFE4]/85 hover:text-[#C9A45C] transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Primary CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#073B43] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#D9BC82] transition-colors"
            >
              <span>Discuss a Business Opportunity</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 text-[#F5EFE4] hover:text-[#C9A45C] transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#052C32] border-t border-[#C9A45C]/20 px-6 py-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs uppercase tracking-[0.16em] text-[#F5EFE4]/90 hover:text-[#C9A45C] py-2 border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 bg-[#C9A45C] text-[#073B43] text-xs font-semibold uppercase tracking-[0.14em]"
          >
            <span>Discuss a Business Opportunity</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
};
