'use client';

import { useRef, useEffect } from 'react';
import { GrainOverlay } from '@/components/deck/GrainOverlay';
import { FinancialNavigation } from '@/components/financial-model/FinancialNavigation';
import { SearchBar } from '@/components/financial-model/SearchBar';
import {
  SectionChangelog, SectionAsk, SectionTeam, SectionHitroo, SectionPricing,
  SectionHubOpex, SectionOverhead, SectionUnitEconomics, SectionBreakeven,
  SectionCapex, SectionHubPL, SectionCompanyPL, SectionCashFlow,
} from '@/components/financial-model/SectionsPartOne';
import {
  SectionCapitalDeploy, SectionMultiHub, SectionSensitivity, SectionCapitalProtection,
  SectionCustomerEcon, SectionInvestorReturns, SectionDilution, SectionRoadmap,
  SectionCompetition, SectionKeyNumbers, SectionFormulas,
} from '@/components/financial-model/SectionsPartTwo';
import {
  SectionMarginTerms, SectionValuationTerms, SectionCustomerMetrics, SectionFinancialStatements,
} from '@/components/financial-model/GlossaryPartOne';
import {
  SectionGrowthMetrics, SectionInvestmentTerms, SectionOperationalTerms, SectionInvestorQA,
} from '@/components/financial-model/GlossaryPartTwo';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); }); },
      { root: container, threshold: 0.1 }
    );
    const reveals = container.querySelectorAll('.section-reveal');
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="financial-page retro-grid">
      <GrainOverlay />
      <FinancialNavigation containerRef={containerRef} />
      <SearchBar containerRef={containerRef} />

      <div className="relative z-10 pt-12 sm:pt-16 pb-6 text-center px-4">
        <div className="animate-slide-up">
          <h1 className="font-display text-3xl sm:text-5xl md:text-7xl text-[#1A1A1A] tracking-tight">2nd Hanger</h1>
          <div className="w-24 h-1 bg-[#FF3366] mx-auto mt-4" />
        </div>
        <p className="font-mono text-[10px] sm:text-xs tracking-widest text-[#8A8A8A] mt-4 animate-fade-in animate-delay-1">FINANCIAL MODEL v5 (FINAL) — FEBRUARY 2026 — PRE-SEED ROUND — CONFIDENTIAL</p>
        <div className="flex items-center justify-center gap-3 mt-4 animate-fade-in animate-delay-2">
          <span className="neo-tag-pink text-[8px]">₹50L RAISE</span>
          <span className="neo-tag-yellow text-[8px]">12% EQUITY</span>
          <span className="neo-tag text-[8px] bg-white">31 SECTIONS</span>
        </div>
      </div>

      <div className="relative z-10">
        <SectionChangelog /><div className="section-divider" />
        <SectionAsk /><div className="section-divider" />
        <SectionTeam /><div className="section-divider" />
        <SectionHitroo /><div className="section-divider" />
        <SectionPricing /><div className="section-divider" />
        <SectionHubOpex /><div className="section-divider" />
        <SectionOverhead /><div className="section-divider" />
        <SectionUnitEconomics /><div className="section-divider" />
        <SectionBreakeven /><div className="section-divider" />
        <SectionCapex /><div className="section-divider" />
        <SectionHubPL /><div className="section-divider" />
        <SectionCompanyPL /><div className="section-divider" />
        <SectionCashFlow /><div className="section-divider" />
        <SectionCapitalDeploy /><div className="section-divider" />
        <SectionMultiHub /><div className="section-divider" />
        <SectionSensitivity /><div className="section-divider" />
        <SectionCapitalProtection /><div className="section-divider" />
        <SectionCustomerEcon /><div className="section-divider" />
        <SectionInvestorReturns /><div className="section-divider" />
        <SectionDilution /><div className="section-divider" />
        <SectionRoadmap /><div className="section-divider" />
        <SectionCompetition /><div className="section-divider" />
        <SectionKeyNumbers /><div className="section-divider" />
        <SectionFormulas /><div className="section-divider" />

        {/* Glossary & Reference */}
        <SectionMarginTerms /><div className="section-divider" />
        <SectionValuationTerms /><div className="section-divider" />
        <SectionCustomerMetrics /><div className="section-divider" />
        <SectionFinancialStatements /><div className="section-divider" />
        <SectionGrowthMetrics /><div className="section-divider" />
        <SectionInvestmentTerms /><div className="section-divider" />
        <SectionOperationalTerms /><div className="section-divider" />
        <SectionInvestorQA />

        <div className="py-12 text-center">
          <div className="w-16 h-1 bg-[#FF3366] mx-auto mb-4" />
          <p className="font-display text-sm text-[#1A1A1A]">2nd Hanger — Financial Model v5 (Final)</p>
          <p className="font-mono text-[8px] text-[#8A8A8A] mt-1">Updated February 2026 — Confidential — All costs first-principles, supplier-verified</p>
        </div>
      </div>
    </div>
  );
}
