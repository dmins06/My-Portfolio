import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  scrollProgress,
  theme,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-paper/95 backdrop-blur-sm border-b border-rule">
      {/* Top Scroll Progress Line */}
      <div className="h-[2px] w-full bg-rule overflow-hidden">
        <div
          className="h-full bg-ink transition-transform duration-75 ease-out origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <div className="mx-auto max-w-[1440px] border-x border-rule">
        <div className="grid grid-cols-12 items-center">
          {/* Brand Logo */}
          <div className="col-span-6 md:col-span-2 border-r border-rule px-4 sm:px-6 py-4 flex items-center">
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, 'hero')}
              data-cursor="HOME"
              className="font-mono text-lg sm:text-xl font-bold tracking-tight text-ink hover:opacity-70 transition-opacity"
            >
              {PERSONAL_INFO.brand}
            </a>
          </div>

          {/* Primary Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex md:col-span-5 border-r border-rule px-6 py-4 items-center justify-around"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className="group relative py-1 font-mono text-xs uppercase tracking-technical transition-colors"
                >
                  <span className={isActive ? 'text-ink font-semibold' : 'text-muted group-hover:text-ink'}>
                    {item.label}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-ink transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Availability Indicator */}
          <div className="hidden md:flex md:col-span-2 border-r border-rule px-4 py-4 items-center justify-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ink opacity-50" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-ink" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-technical text-ink truncate">
              Available
            </span>
          </div>

          {/* Theme Toggle, Download CV & Get in Touch CTAs */}
          <div className="col-span-6 md:col-span-3 px-4 sm:px-5 py-3 flex items-center justify-end md:justify-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              data-cursor="THEME"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center p-2 border border-ink bg-paper text-ink hover:bg-ink hover:text-paper transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ink"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <a
              href={PERSONAL_INFO.cvUrl}
              download={PERSONAL_INFO.cvFileName}
              data-cursor="CV"
              className="hidden md:inline-flex items-center gap-1.5 bg-paper text-ink px-3 py-2 font-mono text-[11px] uppercase tracking-technical hover:bg-ink hover:text-paper border border-ink transition-colors duration-200"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CV</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              data-cursor="CONNECT"
              className="hidden md:inline-flex items-center gap-1.5 bg-ink text-paper px-3.5 py-2 font-mono text-[11px] uppercase tracking-technical hover:bg-paper hover:text-ink border border-ink transition-colors duration-200"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center p-2 border border-ink text-ink hover:bg-ink hover:text-paper transition-colors"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-rule bg-paper divide-y divide-rule">
            <div className="px-6 py-3 flex items-center gap-2 bg-paper">
              <span className="inline-block h-2 w-2 rounded-full bg-ink" />
              <span className="font-mono text-[11px] uppercase tracking-technical text-muted">
                {PERSONAL_INFO.availability}
              </span>
            </div>
            <nav className="flex flex-col divide-y divide-rule">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className="px-6 py-4 flex items-center justify-between font-mono text-sm uppercase tracking-technical text-ink hover:bg-ink hover:text-paper transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ))}
            </nav>
            <div className="p-4 flex flex-col gap-2.5">
              <a
                href={PERSONAL_INFO.cvUrl}
                download={PERSONAL_INFO.cvFileName}
                className="w-full inline-flex items-center justify-center gap-2 border border-ink bg-paper text-ink py-3 font-mono text-xs uppercase tracking-technical"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="w-full inline-flex items-center justify-center gap-2 bg-ink text-paper py-3 font-mono text-xs uppercase tracking-technical"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
