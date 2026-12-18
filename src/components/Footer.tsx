import React from 'react';
import { ArrowUp } from 'lucide-react';
import { usePortfolioData } from '../data/usePortfolioData';

export const Footer: React.FC = () => {
  const { personalInfo, t } = usePortfolioData();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mx-auto max-w-[1440px] border-x border-b border-rule bg-paper">
      <div className="grid grid-cols-1 md:grid-cols-12 items-center">
        {/* Left Signature Statement */}
        <div className="md:col-span-8 border-b md:border-b-0 md:border-r border-rule px-6 sm:px-10 py-6">
          <p className="font-mono text-xs sm:text-sm font-semibold tracking-tight text-ink">
            {personalInfo.brand} — {t.footer.tagline}
          </p>
        </div>

        {/* Right Back-to-Top Action */}
        <div className="md:col-span-4 px-6 sm:px-10 py-5 flex items-center justify-between md:justify-end">
          <button
            type="button"
            onClick={scrollToTop}
            data-cursor="TOP"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-technical text-ink hover:opacity-70 transition-opacity"
          >
            <span>{t.footer.top}</span>
            <span className="inline-flex items-center justify-center w-6 h-6 border border-ink group-hover:bg-ink group-hover:text-paper transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};
