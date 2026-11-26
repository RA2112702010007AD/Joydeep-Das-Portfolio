import React from 'react';
import { Award } from 'lucide-react';
import { AUTOMOTIVE_BRANDS } from '../data/portfolioData';

export const BrandExperience: React.FC = () => {
  return (
    <section className="py-20 bg-white text-[#172A30] border-t border-[#073B43]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#073B43] mb-3">
              Automotive Industry Experience
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#073B43] leading-tight">
              Leadership Across Leading Global &amp; Indian Automotive Marques
            </h2>
          </div>

          <p className="text-xs text-[#3A4E55] max-w-md leading-relaxed">
            Represents historical professional career experience across OEMs and authorized
            dealership operations; does not imply current affiliation or official brand endorsement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AUTOMOTIVE_BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="bg-[#FAF7F2] border border-[#073B43]/12 p-7 hover:border-[#C9A45C] transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-2xl font-semibold text-[#073B43] tracking-tight">
                  {brand.name}
                </h3>
                <Award className="w-5 h-5 text-[#C9A45C] shrink-0" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A45C] mb-2">
                {brand.roleContext}
              </p>
              <p className="text-sm text-[#172A30]/80 leading-relaxed">{brand.scope}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
