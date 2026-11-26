import React from 'react';
import { Users, Settings, TrendingUp } from 'lucide-react';

const PILLARS = [
  {
    icon: Users,
    number: '01',
    title: 'People',
    description:
      'Building capable teams, developing paint & panel technicians, mentoring service leaders, and instilling technical and soft-skills discipline across multicultural workforces.',
  },
  {
    icon: Settings,
    number: '02',
    title: 'Process',
    description:
      'Standardising workshop operations, implementing 4-stage repair quality audits, structuring insurance claim workflows, and optimising bay scheduling from intake to delivery.',
  },
  {
    icon: TrendingUp,
    number: '03',
    title: 'Performance',
    description:
      'Improving bay and technician productivity, driving service and parts profitability, elevating CSI/SSI/NPS benchmarks, and sustaining long-term operational efficiency.',
  },
];

export const BusinessPhilosophy: React.FC = () => {
  return (
    <section className="py-24 bg-[#172A30] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C] mb-3">
            Business Philosophy
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
            Operational Excellence Is Built on People, Process and Performance.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-[#073B43]/60 border border-[#C9A45C]/30 p-8 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-[#052C32] border border-[#C9A45C]/40 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#C9A45C]" />
                    </div>
                    <span className="font-serif text-3xl font-semibold text-[#C9A45C]/40">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-white mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#F5EFE4]/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
