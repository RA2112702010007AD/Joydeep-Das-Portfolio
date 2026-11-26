import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, Calendar, Building2, Check } from 'lucide-react';
import { CAREER_TIMELINE } from '../data/portfolioData';

export const CareerTimeline: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    premsons: true,
    'saud-bahwan': true,
  });

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    CAREER_TIMELINE.forEach((role) => {
      all[role.id] = true;
    });
    setExpandedIds(all);
  };

  const collapseAll = () => {
    setExpandedIds({});
  };

  return (
    <section id="experience" className="py-24 bg-white text-[#172A30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#073B43] mb-3">
              Professional Career Journey (1995 – Present)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#073B43] leading-tight">
              Three Decades Across Premier Automotive OEMs &amp; Dealership Groups
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={expandAll}
              className="px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium border border-[#073B43]/25 text-[#073B43] hover:bg-[#073B43] hover:text-white transition-colors"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium border border-[#073B43]/25 text-[#073B43] hover:bg-[#073B43] hover:text-white transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Interactive Vertical Executive Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-[#C9A45C]/40 space-y-8">
          {CAREER_TIMELINE.map((role) => {
            const isExpanded = !!expandedIds[role.id];

            return (
              <div key={role.id} className="relative">
                {/* Timeline Node */}
                <span
                  className={`absolute -left-[33px] sm:-left-[49px] top-7 w-4 h-4 rounded-full border-2 transition-colors ${
                    isExpanded
                      ? 'bg-[#C9A45C] border-[#073B43]'
                      : 'bg-white border-[#C9A45C]'
                  }`}
                />

                <div className="bg-[#FAF7F2] border border-[#073B43]/12 shadow-sm hover:shadow-md transition-shadow">
                  {/* Clickable Card Header */}
                  <button
                    type="button"
                    onClick={() => toggleCard(role.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 focus:outline-none"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-block px-3 py-1 bg-[#073B43] text-[#C9A45C] text-[11px] font-semibold uppercase tracking-[0.16em]">
                          {role.periodShort}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#3A4E55] font-medium">
                          <MapPin className="w-3.5 h-3.5 text-[#C9A45C]" />
                          {role.location}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-[#073B43]">
                        {role.organisation}
                      </h3>

                      {role.subLabel && (
                        <p className="text-xs uppercase tracking-[0.14em] text-[#3A4E55] font-medium">
                          {role.subLabel}
                        </p>
                      )}

                      <p className="text-base font-semibold text-[#172A30]">{role.designation}</p>
                    </div>

                    <div className="flex items-center justify-between lg:justify-end gap-4 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#073B43]/10">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#3A4E55]">
                        <Calendar className="w-3.5 h-3.5 text-[#C9A45C]" />
                        {role.duration}
                      </span>
                      <span className="w-9 h-9 border border-[#073B43]/20 flex items-center justify-center text-[#073B43] shrink-0">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </div>
                  </button>

                  {/* Expandable Details */}
                  {isExpanded && (
                    <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-[#073B43]/10 space-y-6">
                      <p className="text-sm sm:text-base text-[#172A30]/85 leading-relaxed">
                        {role.summary}
                      </p>

                      {/* Multi-Role Breakdown (Saud Bahwan) */}
                      {role.subRoles && role.subRoles.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#073B43]">
                            Leadership Roles Held Within Saud Bahwan Group LLC
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {role.subRoles.map((sub) => (
                              <div
                                key={sub.title}
                                className="bg-white p-5 border border-[#073B43]/12"
                              >
                                <div className="flex items-start justify-between gap-2 mb-2">
                                  <h5 className="font-serif text-lg font-semibold text-[#073B43]">
                                    {sub.title}
                                  </h5>
                                </div>
                                <p className="text-xs text-[#C9A45C] font-semibold uppercase tracking-[0.12em] mb-3">
                                  {sub.duration} • {sub.location}
                                </p>
                                <ul className="space-y-1.5">
                                  {sub.details.map((detail) => (
                                    <li
                                      key={detail}
                                      className="text-xs sm:text-sm text-[#172A30]/85 flex items-start gap-2"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A45C] mt-1.5 shrink-0" />
                                      <span>{detail}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Responsibilities */}
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#073B43] mb-3 flex items-center gap-2">
                            <Building2 className="w-3.5 h-3.5 text-[#C9A45C]" />
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2">
                            {role.responsibilities.map((item) => (
                              <li
                                key={item}
                                className="text-sm text-[#172A30]/85 flex items-start gap-2.5 leading-relaxed"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#073B43] mt-2 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Operational Contributions */}
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#073B43] mb-3 flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-[#C9A45C]" />
                            Documented Operational Contributions
                          </h4>
                          <ul className="space-y-2">
                            {role.contributions.map((item) => (
                              <li
                                key={item}
                                className="text-sm text-[#172A30]/85 flex items-start gap-2.5 leading-relaxed"
                              >
                                <Check className="w-4 h-4 text-[#C9A45C] mt-0.5 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
