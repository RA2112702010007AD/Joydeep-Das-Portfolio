import React from 'react';
import { ArrowRight, ChevronDown, Award, Globe2, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#052C32]"
    >
      {/* Background Cinematic Dealership & Workshop Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-workshop.jpg"
          alt="Luxury automotive dealership service bay and precision bodyshop"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#052C32]/95 via-[#073B43]/85 to-[#073B43]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#052C32] via-transparent to-[#052C32]/40" />
      </div>

      {/* Subtle architectural hairline */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          {/* Executive Identity Eyebrow */}
          <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2 border border-[#C9A45C]/40 bg-[#052C32]/75 backdrop-blur-sm mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              {CONTACT_INFO.name}
            </span>
            <span className="w-1 h-1 rounded-full bg-[#C9A45C]" />
            <span className="text-xs uppercase tracking-[0.16em] text-[#F5EFE4]/90">
              {CONTACT_INFO.primaryDesignation}
            </span>
          </div>

          {/* Main Executive Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-white leading-[1.12] tracking-tight mb-6">
            Transforming Automotive Businesses Through Experience, Strategy &amp; Excellence.
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg lg:text-xl text-[#F5EFE4]/85 font-light leading-relaxed max-w-3xl mb-8">
            Three decades of automotive industry leadership spanning business operations, dealership
            development, after-sales management, customer experience and bodyshop excellence.
          </p>

          {/* Brand Statement */}
          <blockquote className="border-l-2 border-[#C9A45C] pl-5 py-1 mb-10 max-w-2xl">
            <p className="font-serif italic text-base sm:text-lg text-[#C9A45C]">
              &ldquo;{CONTACT_INFO.brandStatement}&rdquo;
            </p>
          </blockquote>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-14">
            <a
              href="#expertise"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C9A45C] text-[#073B43] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#D9BC82] transition-colors"
            >
              <span>Explore My Expertise</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#C9A45C] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#C9A45C]/15 transition-colors"
            >
              <span>Discuss a Business Opportunity</span>
            </a>

            <a
              href="#experience"
              className="inline-flex items-center gap-2 px-5 py-3.5 text-[#F5EFE4]/90 hover:text-[#C9A45C] text-xs font-medium uppercase tracking-[0.16em] transition-colors"
            >
              <span>View Professional Journey</span>
              <ChevronDown className="w-4 h-4" />
            </a>
          </div>

          {/* Bottom Executive Credentials Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/15">
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">
                  30 Years of Automotive Industry Experience
                </p>
                <p className="text-xs text-[#F5EFE4]/70 mt-0.5">
                  Passenger, Commercial &amp; Heavy Vehicle Businesses
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Globe2 className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">
                  International Leadership Exposure
                </p>
                <p className="text-xs text-[#F5EFE4]/70 mt-0.5">
                  India • Sultanate of Oman • Iraq
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Strategy &amp; Shop-Floor Execution
                </p>
                <p className="text-xs text-[#F5EFE4]/70 mt-0.5">
                  IIM Kozhikode MBA • After-Sales &amp; Bodyshop Specialist
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
