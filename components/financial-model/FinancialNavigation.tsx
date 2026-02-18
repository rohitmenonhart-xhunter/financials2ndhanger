'use client';

import { useState, useEffect } from 'react';

const SECTIONS = [
  'Changelog', 'The Ask', 'Founding Team', 'Technology', 'Pricing',
  'Hub OPEX', 'Company Overhead', 'Unit Economics', 'Breakeven',
  'Hub 1 CAPEX', 'Hub P&L', 'Company P&L', 'Cash Flow',
  'Capital Deploy', 'Multi-Hub', 'Sensitivity', 'Capital Protection',
  'Customer Econ', 'Investor Returns', 'Dilution', 'Roadmap',
  'Competition', 'Key Numbers', 'Formulas',
  'Margin Terms', 'Valuation Terms', 'Customer Metrics', 'Financial Statements',
  'Growth Metrics', 'Investment Terms', 'Operational Terms', 'Investor Q&A',
];

export function FinancialNavigation({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const [activeSection, setActiveSection] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      setScrollProgress((scrollTop / (scrollHeight - clientHeight)) * 100);

      const sections = container.querySelectorAll('[data-section]');
      let current = 0;
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= clientHeight * 0.4) current = index;
      });
      setActiveSection(current);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [containerRef]);

  const scrollToSection = (index: number) => {
    const container = containerRef.current;
    if (!container) return;
    const sections = container.querySelectorAll('[data-section]');
    sections[index]?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <nav className="financial-nav">
        {SECTIONS.map((name, i) => (
          <button
            key={i}
            className={`nav-dot ${activeSection === i ? 'active' : ''}`}
            onClick={() => scrollToSection(i)}
            aria-label={name}
          >
            <span className="nav-tooltip">{`${String(i + 1).padStart(2, '0')}. ${name}`}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
