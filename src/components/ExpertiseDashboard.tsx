import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { EXPERTISE_CATEGORIES } from '../data/portfolioData';

export const ExpertiseDashboard: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('all');

  const visibleCategories =
    activeId === 'all'
      ? EXPERTISE_CATEGORIES
      : EXPERTISE_CATEGORIES.filter((cat) => cat.id === activeId);

  return (
    <section id="expertise" className="py-24 bg-[#F5EFE4] text-[#172A30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#073B43] mb-3">
            Core Business Expertise
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#073B43] leading-tight mb-4">
            Executive Capability Dashboard
          </h2>
          <p className="text-base text-[#172A30]/80 leading-relaxed">
            Six integrated pillars of automotive leadership—combining general management,
            after-sales profitability, dealer expansion, and collision repair excellence.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveId('all')}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
              activeId === 'all'
                ? 'bg-[#073B43] text-[#C9A45C]'
                : 'bg-white text-[#073B43] border border-[#073B43]/20 hover:border-[#073B43]'
            }`}
          >
            All 6 Domains
          </button>
          {EXPERTISE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeId === cat.id
                  ? 'bg-[#073B43] text-[#C9A45C]'
                  : 'bg-white text-[#073B43] border border-[#073B43]/20 hover:border-[#073B43]'
              }`}
            >
              {cat.code}. {cat.title}
            </button>
          ))}
        </div>

        {/* Expertise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white border border-[#073B43]/12 p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-9 h-9 bg-[#073B43] text-[#C9A45C] font-serif font-semibold flex items-center justify-center text-base">
                    {cat.code}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#3A4E55]">
                    {cat.items.length} Capabilities
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#073B43] mb-2">
                  {cat.title}
                </h3>
                <p className="text-xs text-[#3A4E55] mb-6 leading-relaxed">{cat.subtitle}</p>

                <ul className="space-y-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#172A30]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#073B43]/10">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#073B43] hover:text-[#C9A45C] transition-colors"
                >
                  <span>Enquire About {cat.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
