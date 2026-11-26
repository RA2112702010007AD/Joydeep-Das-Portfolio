import React, { useState } from 'react';
import { Globe2, MapPin, CheckCircle2 } from 'lucide-react';

interface CountryHighlight {
  id: 'india' | 'oman' | 'iraq';
  name: string;
  years: string;
  roleSummary: string;
  organisations: string;
  highlights: string[];
  coords: { x: number; y: number };
}

const COUNTRIES: CountryHighlight[] = [
  {
    id: 'india',
    name: 'India',
    years: '1995 – 2018 & 2024 – Present',
    roleSummary: 'OEM Head Office, Regional Leadership & Multi-Workshop Dealership Operations',
    organisations:
      'Daewoo Motors • Fiat India Ltd. • Mahindra & Mahindra Ltd. • Premsons Motor Udyog Pvt. Ltd. (Maruti Suzuki)',
    highlights: [
      'Full P&L responsibility for 16 service workshops and 6 major body dent & paint workshops in Eastern India.',
      '15+ years at Mahindra & Mahindra HO Mumbai leading sales, after-sales, dealer onboarding, and SUV market share.',
      'Top-three JD Power SSI & CSI rankings multiple times; Palio launch & authorized service network expansion in East India.',
    ],
    coords: { x: 420, y: 175 },
  },
  {
    id: 'oman',
    name: 'Sultanate of Oman',
    years: 'July 2018 – January 2023',
    roleSummary: 'Toyota & Lexus Service Operations, Sales Operations & Fleet After-Sales',
    organisations: 'Saud Bahwan Automotive / Saud Bahwan Group LLC',
    highlights: [
      'Head of Toyota Service Operations at Wattayah, Muscat (~350 daily vehicle inflow, USD 2M turnover).',
      'Head of Sales Operations across 25 outlets (operations planning, resource allocation & profitability).',
      'Head of Service Marketing driving Oman’s largest fleet after-sales business across Government, Oil & Gas, Mining, Banking & Leasing.',
      'Branch Incharge (Lexus & Toyota Service) leading 135 professionals from 10 nationalities with the highest NPS in Oman.',
    ],
    coords: { x: 255, y: 168 },
  },
  {
    id: 'iraq',
    name: 'Iraq',
    years: 'January 2023 – December 2023',
    roleSummary: 'General Manager – Dealer Principal (Authorized Toyota Dealership)',
    organisations: 'Rukn Al-Sayarat for Automotive Trading',
    highlights: [
      'Served as Dealer Principal for the Authorized Toyota dealership operations at Erbil (Kurdistan) and Baghdad, Iraq.',
      'Executive commercial and operational stewardship across multi-city authorized dealership operations.',
    ],
    coords: { x: 165, y: 108 },
  },
];

export const InternationalExperience: React.FC = () => {
  const [selected, setSelected] = useState<'india' | 'oman' | 'iraq'>('oman');
  const activeCountry = COUNTRIES.find((c) => c.id === selected) ?? COUNTRIES[1];

  return (
    <section className="py-24 bg-[#073B43] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C] mb-3">
            International Automotive Experience
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-4">
            Automotive Leadership Beyond Borders
          </h2>
          <p className="text-base text-[#F5EFE4]/80 leading-relaxed">
            Documented executive and operational leadership across{' '}
            <span className="text-[#C9A45C] font-medium">India, Oman, and Iraq</span>—spanning
            Toyota and Lexus operations, Dealer Principal governance, and institutional fleet
            after-sales management.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Geographical Map Visual */}
          <div className="lg:col-span-6 bg-[#052C32] border border-[#C9A45C]/25 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C9A45C]">
                <Globe2 className="w-4 h-4" />
                <span>Documented Operating Markets</span>
              </div>
              <span className="text-[11px] text-[#F5EFE4]/60">Select a market to inspect</span>
            </div>

            {/* Clean Architectural SVG Corridor Map */}
            <div className="relative my-4">
              <svg
                viewBox="0 0 560 280"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive map showing documented leadership markets: Iraq, Oman, and India"
              >
                <defs>
                  <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path
                      d="M 28 0 L 0 0 0 28"
                      fill="none"
                      stroke="rgba(201,164,92,0.1)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="560" height="280" fill="url(#grid)" />

                {/* Subtle stylized landmass silhouettes for Middle East & Indian Subcontinent */}
                <path
                  d="M95,75 L195,70 L235,105 L275,138 L292,168 L255,198 L205,190 L165,155 L110,120 Z"
                  fill="rgba(255,255,255,0.04)"
                  stroke="rgba(201,164,92,0.25)"
                  strokeWidth="1"
                />
                <path
                  d="M365,95 L445,95 L495,145 L468,200 L432,248 L405,230 L380,175 L355,135 Z"
                  fill="rgba(255,255,255,0.04)"
                  stroke="rgba(201,164,92,0.25)"
                  strokeWidth="1"
                />

                {/* Strategic Leadership Corridor Arcs */}
                <path
                  d="M 420 175 Q 340 130 255 168"
                  fill="none"
                  stroke="#C9A45C"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />
                <path
                  d="M 255 168 Q 210 128 165 108"
                  fill="none"
                  stroke="#C9A45C"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />

                {/* Country Interactive Nodes */}
                {COUNTRIES.map((c) => {
                  const isActive = c.id === selected;
                  return (
                    <g
                      key={c.id}
                      onClick={() => setSelected(c.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${c.name} experience`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelected(c.id);
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={c.coords.x}
                          cy={c.coords.y}
                          r="22"
                          fill="rgba(201,164,92,0.18)"
                          stroke="#C9A45C"
                          strokeWidth="1"
                        />
                      )}
                      <circle
                        cx={c.coords.x}
                        cy={c.coords.y}
                        r={isActive ? 9 : 7}
                        fill={isActive ? '#C9A45C' : '#073B43'}
                        stroke="#C9A45C"
                        strokeWidth="2"
                      />
                      <text
                        x={c.coords.x}
                        y={c.coords.y - 16}
                        textAnchor="middle"
                        fill={isActive ? '#C9A45C' : '#F5EFE4'}
                        fontSize="12"
                        fontWeight="600"
                        letterSpacing="1.5"
                      >
                        {c.name.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Country Selector Pills */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
              {COUNTRIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelected(c.id)}
                  className={`py-2.5 px-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    selected === c.id
                      ? 'bg-[#C9A45C] text-[#073B43]'
                      : 'bg-[#073B43] text-[#F5EFE4] border border-white/15 hover:border-[#C9A45C]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Country Executive Detail Panel */}
          <div className="lg:col-span-6 bg-[#052C32] border border-[#C9A45C]/25 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A45C]">
                  <MapPin className="w-4 h-4" />
                  {activeCountry.name}
                </span>
                <span className="text-xs text-[#F5EFE4]/70">{activeCountry.years}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-2">
                {activeCountry.roleSummary}
              </h3>

              <p className="text-xs uppercase tracking-[0.14em] text-[#C9A45C]/90 mb-6 pb-4 border-b border-white/10">
                {activeCountry.organisations}
              </p>

              <ul className="space-y-3.5">
                {activeCountry.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#F5EFE4]/85 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 text-xs text-[#F5EFE4]/65">
              Scope strictly reflects documented career assignments in India, the Sultanate of Oman,
              and Iraq.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
