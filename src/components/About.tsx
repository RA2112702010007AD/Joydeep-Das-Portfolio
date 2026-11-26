import React from 'react';
import { Briefcase, Compass, Layers, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

const CORE_CAPABILITIES = [
  'Automotive business leadership & full P&L accountability',
  'Dealer and authorized service network development',
  'Sales and after-sales operations across multi-outlet networks',
  'Bodyshop, dent & paint, and collision repair management',
  'Automotive customer experience (CSI, SSI & NPS benchmarks)',
  'Workshop productivity & turnaround time (TAT) optimisation',
  'Insurance claim coordination & institutional fleet business',
  'Technical and managerial capability-building & training',
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#F5EFE4] text-[#172A30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#073B43] mb-3">
            Executive Profile — About Joydeep Das
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#073B43] leading-tight">
            Three Decades of Automotive Leadership. One Vision of Excellence.
          </h2>
        </div>

        {/* Main Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-relaxed text-[#172A30]/90">
            <p className="font-medium text-[#073B43] text-lg sm:text-xl leading-relaxed">
              {CONTACT_INFO.positioning}.
            </p>

            <p>
              With approximately 30 years of dedicated experience across the automotive passenger,
              commercial, and heavy vehicle industries, Joydeep Das brings a rare combination of
              boardroom commercial strategy and hands-on workshop floor mastery. His career spans
              leading OEMs and premier automotive dealership groups—including{' '}
              <span className="font-semibold text-[#073B43]">
                Daewoo Motors, Fiat India, Mahindra &amp; Mahindra, Toyota, Lexus, and Maruti Suzuki
                dealership operations
              </span>
              .
            </p>

            <p>
              From conducting urban, rural, and high-altitude product trials in India to holding
              full P&amp;L responsibility for large multi-workshop operations and leading
              international Toyota and Lexus businesses in{' '}
              <span className="font-semibold text-[#073B43]">Oman and Iraq</span>, he has
              consistently built high-performing sales and after-sales organisations. His leadership
              delivered top-three JD Power SSI &amp; CSI rankings in India, sustained SUV market
              share leadership, and the highest NPS benchmark across Toyota and Lexus outlets in
              Oman.
            </p>

            <p>
              As a specialist{' '}
              <span className="font-semibold text-[#073B43]">
                Automotive Business &amp; Bodyshop Management Consultant
              </span>
              , Joydeep bridges the workshop floor, the insurance surveyor desk, and the customer
              counter. Whether restructuring a 16-workshop service enterprise, mentoring paint and
              panel technicians, or designing institutional fleet maintenance contracts, his approach
              unites engineering rigour with MBA-trained management discipline.
            </p>

            {/* Core Capabilities Checklist */}
            <div className="pt-6 border-t border-[#073B43]/15">
              <h3 className="font-serif text-xl font-semibold text-[#073B43] mb-4">
                Integrated Strategic &amp; Operational Mandate
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CORE_CAPABILITIES.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" />
                    <span className="text-sm text-[#172A30]/90">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Executive Portrait & Dossier Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Executive Portrait Frame */}
            <div className="bg-white border border-[#C9A45C]/40 p-4 shadow-xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#FAF7F2] to-[#EAE1D0]">
                <img
                  src="/images/joydeep-das-profile.jpg"
                  alt="Joydeep Das — Automotive Business & Bodyshop Management Consultant"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#052C32]/90 via-[#052C32]/40 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="font-serif text-xl font-semibold text-white">Joydeep Das</p>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#C9A45C]">
                      ~30 Years Automotive Leadership
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#073B43] text-white p-8 sm:p-10 shadow-xl border border-[#C9A45C]/30">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C9A45C] mb-2">
                Executive Dossier
              </p>
              <h3 className="font-serif text-2xl font-semibold text-white mb-6">
                Dual-Lens Leadership
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4 pb-5 border-b border-white/10">
                  <div className="w-10 h-10 bg-[#052C32] border border-[#C9A45C]/40 flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5 text-[#C9A45C]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-medium text-white">
                      Enterprise &amp; P&amp;L Governance
                    </h4>
                    <p className="text-sm text-[#F5EFE4]/75 mt-1 leading-relaxed">
                      Managing multi-outlet operations, revenue generation, spare parts &amp; labour
                      profitability, channel partner networks, and corporate/government fleet
                      accounts.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-5 border-b border-white/10">
                  <div className="w-10 h-10 bg-[#052C32] border border-[#C9A45C]/40 flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5 text-[#C9A45C]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-medium text-white">
                      Bodyshop &amp; Paint Mastery
                    </h4>
                    <p className="text-sm text-[#F5EFE4]/75 mt-1 leading-relaxed">
                      Shop-floor expertise in collision repair, crash bench alignment, paint
                      refinishing, 4-stage quality audits, and surveyor estimate approvals.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#052C32] border border-[#C9A45C]/40 flex items-center justify-center shrink-0">
                    <Compass className="w-5 h-5 text-[#C9A45C]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-medium text-white">
                      Cross-Border Perspective
                    </h4>
                    <p className="text-sm text-[#F5EFE4]/75 mt-1 leading-relaxed">
                      Proven leadership across India, the Sultanate of Oman, and Iraq—guiding
                      multicultural teams across 10 nationalities.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-between text-xs text-[#F5EFE4]/75">
                <span>Languages: Bengali, Hindi, Punjabi</span>
                <span className="text-[#C9A45C] font-medium">IIM Kozhikode MBA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
