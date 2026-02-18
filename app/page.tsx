'use client';

import { useRef, useEffect } from 'react';
import { GrainOverlay } from '@/components/deck/GrainOverlay';
import { FinancialNavigation } from '@/components/financial-model/FinancialNavigation';
import { SearchBar } from '@/components/financial-model/SearchBar';
import {
  SectionAsk, SectionWhatWeDo, SectionPricing, SectionBlendedRate,
  SectionHubSetup, SectionRunningCost, SectionContributionMargin,
  SectionBreakeven, SectionProjection,
} from '@/components/financial-model/SectionsPartOne';
import {
  SectionCashFlow, SectionCapitalSecurity, SectionEBITDA, SectionValuation,
  SectionCustomerEcon, SectionCompetition, SectionScaling, SectionTeam,
  SectionRisk, SectionBottomLine,
} from '@/components/financial-model/SectionsPartTwo';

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
          <p className="font-mono text-[10px] sm:text-xs text-[#8A8A8A] mt-2">India&apos;s First Sub-1-Hour Doorstep Ironing Service</p>
          <div className="w-24 h-1 bg-[#FF3366] mx-auto mt-4" />
        </div>
        <p className="font-mono text-[10px] sm:text-xs tracking-widest text-[#8A8A8A] mt-4 animate-fade-in animate-delay-1">FINANCIAL MODEL — FEBRUARY 2026 — PRE-SEED ROUND — CONFIDENTIAL</p>
        <div className="flex items-center justify-center gap-3 mt-4 animate-fade-in animate-delay-2">
          <span className="neo-tag-pink text-[8px]">₹15L RAISE</span>
          <span className="neo-tag-yellow text-[8px]">5% EQUITY</span>
          <span className="neo-tag text-[8px] bg-white">₹3 CR VALUATION</span>
        </div>
      </div>

      <div className="relative z-10">
        <SectionAsk /><div className="section-divider" />
        <SectionWhatWeDo /><div className="section-divider" />
        <SectionPricing /><div className="section-divider" />
        <SectionBlendedRate /><div className="section-divider" />
        <SectionHubSetup /><div className="section-divider" />
        <SectionRunningCost /><div className="section-divider" />
        <SectionContributionMargin /><div className="section-divider" />
        <SectionBreakeven /><div className="section-divider" />
        <SectionProjection /><div className="section-divider" />
        <SectionCashFlow /><div className="section-divider" />
        <SectionCapitalSecurity /><div className="section-divider" />
        <SectionEBITDA /><div className="section-divider" />
        <SectionValuation /><div className="section-divider" />
        <SectionCustomerEcon /><div className="section-divider" />
        <SectionCompetition /><div className="section-divider" />
        <SectionScaling /><div className="section-divider" />
        <SectionTeam /><div className="section-divider" />
        <SectionRisk /><div className="section-divider" />
        <SectionBottomLine />

        <div className="py-12 text-center">
          <div className="w-16 h-1 bg-[#FF3366] mx-auto mb-4" />
          <p className="font-display text-sm text-[#1A1A1A]">2nd Hanger — Financial Model</p>
          <p className="font-mono text-[8px] text-[#8A8A8A] mt-1">February 2026 — Confidential</p>
        </div>
      </div>
    </div>
  );
}
