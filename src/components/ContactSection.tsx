import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  Linkedin,
  MessageSquare,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { CONTACT_INFO, CONSULTING_SERVICES } from '../data/portfolioData';

interface ContactSectionProps {
  preselectedService: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    businessType: 'Authorized Dealership',
    requirement: preselectedService || 'Automotive Bodyshop Consulting',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, requirement: preselectedService }));
    }
  }, [preselectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          businessType: formData.businessType,
          requirement: formData.requirement,
          message: formData.message,
          _subject: `New Consulting Enquiry: ${formData.requirement} (${formData.company})`,
          _template: 'table',
        }),
      });

      if (!response.ok) {
        throw new Error('Submission service returned an error.');
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        'Direct submission could not be completed automatically. Please use the Email Direct or WhatsApp options below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white text-[#172A30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#073B43] mb-3">
            Contact &amp; Business Enquiries
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#073B43] leading-tight mb-4">
            Let&rsquo;s Build Better Automotive Businesses Together.
          </h2>
          <p className="text-base text-[#172A30]/80 leading-relaxed">
            Available for executive advisory, dealership and bodyshop turnarounds, technician &amp;
            managerial training, and institutional fleet after-sales engagements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Executive Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#073B43] text-white p-8 sm:p-10 border border-[#C9A45C]/30 shadow-xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C9A45C] bg-[#FAF7F2] shrink-0">
                  <img
                    src="/images/joydeep-das-profile.jpg"
                    alt={CONTACT_INFO.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C9A45C] mb-1">
                    Direct Executive Contact
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-white leading-tight">
                    {CONTACT_INFO.name}
                  </h3>
                  <p className="text-xs text-[#F5EFE4]/80 mt-0.5">
                    {CONTACT_INFO.primaryDesignation}
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <a
                  href={`tel:${CONTACT_INFO.phonePrimary.replace(/\s+/g, '')}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 bg-[#052C32] border border-[#C9A45C]/40 flex items-center justify-center shrink-0 group-hover:bg-[#C9A45C] group-hover:text-[#073B43] transition-colors">
                    <Phone className="w-4 h-4 text-[#C9A45C] group-hover:text-[#073B43]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#F5EFE4]/65">
                      Telephone / Mobile
                    </p>
                    <p className="text-base font-medium text-white group-hover:text-[#C9A45C] transition-colors">
                      {CONTACT_INFO.phonePrimary}
                    </p>
                  </div>
                </a>

                <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-[#052C32] border border-[#C9A45C]/40 flex items-center justify-center shrink-0 group-hover:bg-[#C9A45C] group-hover:text-[#073B43] transition-colors">
                    <Mail className="w-4 h-4 text-[#C9A45C] group-hover:text-[#073B43]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#F5EFE4]/65">Email</p>
                    <p className="text-base font-medium text-white group-hover:text-[#C9A45C] transition-colors">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 bg-[#052C32] border border-[#C9A45C]/40 flex items-center justify-center shrink-0 group-hover:bg-[#C9A45C] group-hover:text-[#073B43] transition-colors">
                    <Linkedin className="w-4 h-4 text-[#C9A45C] group-hover:text-[#073B43]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#F5EFE4]/65">
                      LinkedIn Profile
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-[#C9A45C] transition-colors break-all">
                      linkedin.com/in/joydeep71
                    </p>
                  </div>
                </a>
              </div>

              {/* Quick Direct Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mt-8 pt-6 border-t border-white/15">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Joydeep, I would like to discuss an automotive consulting opportunity.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 bg-[#C9A45C] text-[#073B43] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#D9BC82] transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                    'Automotive Business & Bodyshop Consulting Enquiry'
                  )}`}
                  className="flex items-center justify-center gap-2 py-3 border border-[#C9A45C] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C9A45C]/15 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Direct</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Consultation Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#073B43]/15 p-8 sm:p-10">
            <h3 className="font-serif text-2xl font-semibold text-[#073B43] mb-2">
              Consultation Enquiry Form
            </h3>
            <p className="text-sm text-[#3A4E55] mb-8">
              Share your dealership, workshop, or fleet objectives to schedule an executive
              discussion.
            </p>

            {submitted ? (
              <div className="bg-white border border-[#C9A45C] p-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#073B43] mx-auto" />
                <h4 className="font-serif text-2xl font-semibold text-[#073B43]">
                  Enquiry Prepared for Joydeep Das
                </h4>
                <p className="text-sm text-[#172A30]/80 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold">{formData.name}</span>. Your
                  consultation brief regarding{' '}
                  <span className="font-semibold">{formData.requirement}</span> has been recorded.
                  You can also send it directly via email or WhatsApp below.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      `Consulting Enquiry: ${formData.requirement} (${formData.company})`
                    )}&body=${encodeURIComponent(
                      `Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nBusiness Type: ${formData.businessType}\nRequirement: ${formData.requirement}\n\nMessage:\n${formData.message}`
                    )}`}
                    className="px-6 py-3 bg-[#073B43] text-[#C9A45C] text-xs font-semibold uppercase tracking-[0.14em]"
                  >
                    Open in Email Client
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 border border-[#073B43]/25 text-[#073B43] text-xs font-semibold uppercase tracking-[0.14em]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#073B43] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full px-4 py-3 bg-white border border-[#073B43]/20 text-sm focus:outline-none focus:border-[#073B43]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#073B43] mb-2"
                    >
                      Company / Dealership Group *
                    </label>
                    <input
                      id="company"
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Organisation name"
                      className="w-full px-4 py-3 bg-white border border-[#073B43]/20 text-sm focus:outline-none focus:border-[#073B43]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#073B43] mb-2"
                    >
                      Business Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 bg-white border border-[#073B43]/20 text-sm focus:outline-none focus:border-[#073B43]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#073B43] mb-2"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 ..."
                      className="w-full px-4 py-3 bg-white border border-[#073B43]/20 text-sm focus:outline-none focus:border-[#073B43]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="businessType"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#073B43] mb-2"
                    >
                      Business Type
                    </label>
                    <select
                      id="businessType"
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#073B43]/20 text-sm focus:outline-none focus:border-[#073B43]"
                    >
                      <option>Authorized Dealership</option>
                      <option>Independent Multi-Brand Bodyshop</option>
                      <option>OEM / Manufacturer</option>
                      <option>Corporate / Government Fleet Operator</option>
                      <option>Insurance &amp; Claims Partner</option>
                      <option>Other Automotive Enterprise</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="requirement"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#073B43] mb-2"
                    >
                      Consultation Requirement
                    </label>
                    <select
                      id="requirement"
                      value={formData.requirement}
                      onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#073B43]/20 text-sm focus:outline-none focus:border-[#073B43]"
                    >
                      {CONSULTING_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Executive After-Sales Advisory">
                        Executive After-Sales Advisory
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#073B43] mb-2"
                  >
                    Project Scope &amp; Objectives *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your workshop count, current turnaround/profitability goals, or training needs..."
                    className="w-full px-4 py-3 bg-white border border-[#073B43]/20 text-sm focus:outline-none focus:border-[#073B43]"
                  />
                </div>

                {submitError && (
                  <div className="p-4 bg-red-50 border border-red-200 text-xs text-red-800 space-y-2">
                    <p>{submitError}</p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                        `Consulting Enquiry: ${formData.requirement} (${formData.company})`
                      )}&body=${encodeURIComponent(
                        `Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nBusiness Type: ${formData.businessType}\nRequirement: ${formData.requirement}\n\nMessage:\n${formData.message}`
                      )}`}
                      className="inline-block font-semibold underline text-[#073B43]"
                    >
                      Open pre-filled email in your mail client
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 bg-[#073B43] text-[#C9A45C] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#052C32] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>
                    {isSubmitting ? 'Sending Enquiry...' : 'Submit Consultation Enquiry'}
                  </span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
