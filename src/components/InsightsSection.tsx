import React, { useState } from 'react';
import { BookOpen, Clock, ArrowRight, X, CheckCircle2 } from 'lucide-react';
import { INSIGHTS_ARTICLES, InsightArticle } from '../data/portfolioData';

export const InsightsSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(INSIGHTS_ARTICLES.map((a) => a.category)))];
  const visibleArticles =
    activeCategory === 'All'
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.category === activeCategory);

  return (
    <section id="insights" className="py-24 bg-[#F5EFE4] text-[#172A30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#073B43] mb-3">
              Professional Insights &amp; Thought Leadership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#073B43] leading-tight mb-3">
              Perspectives on Automotive Operations &amp; Bodyshop Excellence
            </h2>
            <p className="text-sm sm:text-base text-[#172A30]/80">
              Modular practice briefs on bodyshop productivity, insurance claim management,
              after-sales growth, dealer network expansion, and customer experience.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#073B43] text-[#C9A45C]'
                    : 'bg-white text-[#073B43] border border-[#073B43]/15 hover:border-[#073B43]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {visibleArticles.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-[#073B43]/12 p-7 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#C9A45C] font-semibold mb-4">
                  <span>{article.category}</span>
                  <span className="inline-flex items-center gap-1 text-[#3A4E55]">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#073B43] mb-3 leading-snug">
                  {article.title}
                </h3>

                <p className="text-sm text-[#172A30]/80 leading-relaxed mb-6">{article.excerpt}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedArticle(article)}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#073B43] hover:text-[#C9A45C] transition-colors pt-4 border-t border-[#073B43]/10"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read Practice Brief</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#052C32]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <div className="bg-white max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 sm:p-10 border border-[#C9A45C]/40 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="absolute top-5 right-5 p-2 text-[#073B43] hover:text-[#C9A45C]"
              aria-label="Close article"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A45C] mb-2">
              {selectedArticle.category} • {selectedArticle.readTime}
            </p>
            <h3
              id="article-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#073B43] mb-6 leading-tight"
            >
              {selectedArticle.title}
            </h3>

            <div className="space-y-4 text-sm sm:text-base text-[#172A30]/90 leading-relaxed mb-8">
              {selectedArticle.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="bg-[#FAF7F2] border border-[#073B43]/15 p-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#073B43] mb-3">
                Key Operational Takeaways
              </h4>
              <ul className="space-y-2">
                {selectedArticle.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#172A30]/85">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
