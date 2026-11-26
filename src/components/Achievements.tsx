import React, { useEffect, useRef, useState } from 'react';
import { Building, Shield, Info } from 'lucide-react';
import { ACHIEVEMENT_METRICS } from '../data/portfolioData';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  active: boolean;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  prefix = '',
  suffix = '',
  active,
}) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = window.setInterval(() => {
      start += increment;
      if (start >= target) {
        setDisplay(target);
        window.clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, stepTime);

    return () => window.clearInterval(timer);
  }, [active, target]);

  return (
    <span className="font-serif text-4xl sm:text-5xl font-semibold text-[#C9A45C] tracking-tight">
      {prefix}
      {active ? display.toLocaleString() : 0}
      {suffix}
    </span>
  );
};

export const Achievements: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="py-24 bg-[#073B43] text-white editorial-grid-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C] mb-3">
            Leadership &amp; Business Scale
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-4">
            Proven Operational Scope Across High-Volume Dealership &amp; Service Enterprises
          </h2>
          <p className="text-sm sm:text-base text-[#F5EFE4]/80 leading-relaxed">
            Every figure below is drawn directly from documented leadership mandates in Joydeep
            Das&rsquo;s professional profile.
          </p>
        </div>

        {/* Animated Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {ACHIEVEMENT_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="bg-[#052C32]/90 border border-[#C9A45C]/25 p-8 flex flex-col justify-between hover:border-[#C9A45C]/60 transition-colors"
            >
              <div>
                <AnimatedCounter
                  target={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  active={visible}
                />
                <h3 className="font-serif text-xl font-semibold text-white mt-3 mb-2">
                  {metric.label}
                </h3>
                <p className="text-sm text-[#F5EFE4]/75 leading-relaxed">{metric.context}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#C9A45C]/85">
                <span>Documented Scale</span>
                <span>{metric.sourceNote}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Institutional & Fleet Highlight Banner */}
        <div className="bg-[#052C32] border border-[#C9A45C]/30 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 bg-[#073B43] border border-[#C9A45C]/40 flex items-center justify-center shrink-0">
              <Building className="w-5 h-5 text-[#C9A45C]" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold text-white">
                Government, Corporate, Fleet &amp; Institutional Account Leadership
              </h3>
              <p className="text-sm text-[#F5EFE4]/80 mt-1 leading-relaxed max-w-3xl">
                Managed large-scale fleet after-sales portfolios spanning Government Ministries,
                Defence, Police, Banking, Petroleum &amp; Oil Fields, Mining, Infrastructure,
                Leasing &amp; Rental, Hospitality, and Tourism sectors.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C9A45C] shrink-0">
            <Shield className="w-4 h-4" />
            <span>Top-3 JD Power SSI/CSI &amp; Highest Oman NPS</span>
          </div>
        </div>

        {/* Mandatory Accuracy Disclosure */}
        <div className="flex items-start gap-3 text-xs text-[#F5EFE4]/70 bg-[#052C32]/60 border border-white/10 px-5 py-4">
          <Info className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#F5EFE4]">Scope Disclosure:</strong> These metrics reflect
            historical operational responsibilities and business scales documented in Joydeep
            Das&rsquo;s LinkedIn professional profile across specific past and leadership tenures,
            and do not represent current financial guarantees or third-party audit figures.
          </p>
        </div>
      </div>
    </section>
  );
};
