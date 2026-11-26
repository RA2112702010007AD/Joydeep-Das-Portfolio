import React from 'react';
import { GraduationCap, AlertCircle } from 'lucide-react';
import { EDUCATION_CREDENTIALS } from '../data/portfolioData';

export const EducationCredentials: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-[#F5EFE4] text-[#172A30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#073B43] mb-3">
            Education &amp; Executive Development
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#073B43] leading-tight mb-4">
            Academic &amp; Management Credentials
          </h2>
          <p className="text-base text-[#172A30]/80 leading-relaxed">
            Combining formal automobile engineering foundations with executive management education
            from the Indian Institutes of Management (IIM Kozhikode &amp; IIM Bangalore).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {EDUCATION_CREDENTIALS.map((edu) => (
            <div
              key={edu.id}
              className="bg-white border border-[#073B43]/12 p-7 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 bg-[#073B43] text-[#C9A45C] flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A45C]">
                    {edu.duration}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#073B43] mb-2 leading-snug">
                  {edu.degree}
                </h3>
                <p className="text-sm font-semibold text-[#172A30] mb-3">{edu.institution}</p>
                <p className="text-sm text-[#172A30]/75 leading-relaxed">{edu.focus}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#073B43]/10 text-[11px] uppercase tracking-[0.14em] text-[#3A4E55]">
                Source: {edu.source}
              </div>
            </div>
          ))}
        </div>

        {/* Pre-Publication Verification Note for Engineering Qualification */}
        <div className="bg-white border-l-4 border-[#C9A45C] p-5 flex items-start gap-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-[#172A30]/85 leading-relaxed">
            <strong className="text-[#073B43]">Qualification Note (Pending Confirmation):</strong>{' '}
            The LinkedIn profile records{' '}
            <em>Associate&rsquo;s Degree, Automobile Engineering</em> (Board of Technical
            Education, Bhopal, 1988–1990) and <em>Automobile Engineering</em> (Rustamji Institute
            Of Technology), whereas the Business Consulting Profile cites{' '}
            <em>BE (Mechanical) / BE – Mechanical Engineering</em>. Both are noted here transparently
            pending final confirmation prior to publication.
          </div>
        </div>
      </div>
    </section>
  );
};
