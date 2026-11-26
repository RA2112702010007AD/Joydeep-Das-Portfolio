import React, { useState } from 'react';
import { ArrowRight, Check, Wrench, ClipboardCheck, ShieldCheck } from 'lucide-react';
import { CONSULTING_SERVICES } from '../data/portfolioData';

interface ConsultingServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Diagnose',
    desc: 'Review workflow, bay use, cost, rework and customer feedback to find the real bottlenecks.',
  },
  {
    step: '02',
    title: 'Design',
    desc: 'Set targets, roles, process maps and KPIs matched to the workshop size and mix.',
  },
  {
    step: '03',
    title: 'Implement',
    desc: 'Coach managers and technicians on the new routines, side by side on the floor.',
  },
  {
    step: '04',
    title: 'Sustain',
    desc: 'Track KPIs, hold review cycles and adjust so gains stay in place.',
  },
];

const CLAIM_STEPS = [
  '1. Claim Intake',
  '2. Arrival Inspection',
  '3. Itemised Estimate',
  '4. Surveyor Approval',
  '5. Repair & Invoice',
  '6. Settlement Closure',
];

export const ConsultingServices: React.FC<ConsultingServicesProps> = ({ onSelectService }) => {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', 'Bodyshop & Technical', 'Operations & Claims', 'Growth & Experience'];

  const filtered =
    filter === 'All'
      ? CONSULTING_SERVICES
      : CONSULTING_SERVICES.filter((s) => s.category === filter);

  return (
    <section id="consulting" className="py-24 bg-white text-[#172A30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#073B43] mb-3">
              Specialist Consulting Practice
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#073B43] leading-tight mb-4">
              Raising Workshop Quality, Speed &amp; Insurer Confidence
            </h2>
            <p className="text-base text-[#172A30]/80 leading-relaxed">
              Dedicated advisory and shop-floor transformation for automotive workshop owners,
              authorized dealerships, and institutional fleet operators.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  filter === cat
                    ? 'bg-[#073B43] text-[#C9A45C]'
                    : 'bg-[#FAF7F2] text-[#073B43] border border-[#073B43]/15 hover:border-[#073B43]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 10 Specialist Consulting Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
          {filtered.map((service) => (
            <article
              key={service.id}
              className="bg-[#FAF7F2] border border-[#073B43]/12 flex flex-col justify-between overflow-hidden group hover:shadow-lg transition-shadow"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-[#052C32]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#052C32]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 px-2.5 py-1 bg-[#073B43]/90 text-[#C9A45C] text-[10px] font-semibold uppercase tracking-[0.15em]">
                    {service.category}
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="font-serif text-xl font-semibold text-[#073B43] mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#172A30]/85 leading-relaxed mb-5">
                    {service.shortDescription}
                  </p>

                  <ul className="space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#172A30]/85"
                      >
                        <Check className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#073B43]/10">
                <a
                  href="#contact"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center justify-between w-full text-xs font-semibold uppercase tracking-[0.14em] text-[#073B43] hover:text-[#C9A45C] transition-colors"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* 4-Step Turnaround Methodology & Claim/QC Frameworks */}
        <div className="bg-[#073B43] text-white p-8 sm:p-12 border border-[#C9A45C]/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C] mb-2">
                Consulting Methodology
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-6">
                Four-Phase Workshop Turnaround Framework
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {METHODOLOGY_STEPS.map((m) => (
                  <div key={m.step} className="bg-[#052C32] p-5 border border-[#C9A45C]/20">
                    <span className="font-serif text-2xl font-semibold text-[#C9A45C]">
                      {m.step}
                    </span>
                    <h4 className="font-serif text-lg font-semibold text-white mt-1 mb-1.5">
                      {m.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#F5EFE4]/75 leading-relaxed">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#052C32] p-6 border border-white/10">
                <div className="flex items-center gap-2.5 mb-3">
                  <ClipboardCheck className="w-5 h-5 text-[#C9A45C]" />
                  <h4 className="font-serif text-lg font-semibold text-white">
                    Insurance Claim Coordination Lifecycle
                  </h4>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#F5EFE4]/85">
                  {CLAIM_STEPS.map((step) => (
                    <div key={step} className="bg-[#073B43]/70 px-3 py-2 border border-white/10">
                      {step}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#052C32] p-6 border border-white/10">
                <div className="flex items-center gap-2.5 mb-3">
                  <ShieldCheck className="w-5 h-5 text-[#C9A45C]" />
                  <h4 className="font-serif text-lg font-semibold text-white">
                    4-Stage Quality Control Audit
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-[#F5EFE4]/80 leading-relaxed mb-3">
                  Pre-repair scope &amp; parts verification → In-process structural &amp; weld
                  inspection → Paint &amp; finish gloss/gap check → Delivery road trial &amp;
                  customer walk-around.
                </p>
                <div className="flex items-center gap-2 text-xs text-[#C9A45C] font-medium">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Includes Bodyshop Equipment &amp; Technician KPI Coaching</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
