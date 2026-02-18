'use client';

function SH({ num, tag, tagColor, title, highlight }: { num: number; tag: string; tagColor: string; title: string; highlight?: string }) {
    return (
        <div className="text-center mb-4 sm:mb-6">
            <div className={`neo-tag-${tagColor} inline-flex mb-2 sm:mb-3`}><span>{tag}</span></div>
            <h2 className="font-display text-xl sm:text-3xl md:text-4xl text-[#1A1A1A]">{title}{highlight && <> <span className="text-[#FF3366]">{highlight}</span></>}</h2>
            <div className="font-mono text-[9px] text-[#8A8A8A] mt-1">SECTION {String(num).padStart(2, '0')}</div>
        </div>
    );
}

function CB({ label, formula, result }: { label: string; formula: string; result: string }) {
    return (
        <div className="neo-card-flat bg-[#F5F0E8] p-3 mb-2">
            <span className="font-mono text-[8px] tracking-wider text-[#8A8A8A] block">{label}</span>
            <span className="font-mono text-[10px] text-[#4A4A4A] block mt-0.5">{formula}</span>
            <span className="font-display text-sm text-[#1A1A1A] font-bold block mt-0.5">{result}</span>
        </div>
    );
}

export function SectionCapitalDeploy() {
    const allocs = [
        { item: 'Hub 1 CAPEX', amt: '₹10,60,000', pct: '21.2%', when: 'Month 1', note: 'Machine + van + store + marketing + tech + supplies' },
        { item: 'Hub 2 CAPEX', amt: '₹8,90,000', pct: '17.8%', when: 'Month 5-6 (accelerated) or Month 13 (conservative)', note: 'Used van saves ₹1L, reduced marketing saves ₹50K' },
        { item: 'Hub 3 CAPEX', amt: '₹8,90,000', pct: '17.8%', when: 'Month 9-10 (accelerated) or Month 19 (conservative)', note: 'Same savings structure as Hub 2' },
        { item: 'Operating Losses (M1-5)', amt: '₹2,42,401', pct: '4.8%', when: 'Month 1-5', note: 'Company-level losses before profitability at M6' },
        { item: 'Buffer + Contingency', amt: '₹10,00,000', pct: '20.0%', when: 'Reserved', note: 'Emergency reserve. Never touched unless crisis.' },
        { item: 'Speed Reserve / Unallocated', amt: '₹9,17,599', pct: '18.4%', when: 'Conditional', note: 'Hub 2 acceleration if Hub 1 proves early profitability' },
    ];
    return (
        <div data-section="13" className="section-block">
            <div className="section-reveal">
                <SH num={13} tag="Capital Deployment" tagColor="pink" title="₹50L Allocation." highlight="Every Rupee Mapped." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Allocation</th><th>Amount</th><th>%</th><th>When</th><th>Notes</th></tr></thead>
                        <tbody>
                            {allocs.map((a, i) => (<tr key={i}><td className="font-bold">{a.item}</td><td className="font-bold">{a.amt}</td><td>{a.pct}</td><td>{a.when}</td><td className="text-[#8A8A8A]">{a.note}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold">TOTAL</td><td className="font-bold text-[#FF3366]">₹50,00,000</td><td className="font-bold">100%</td><td></td><td></td></tr>
                        </tbody>
                    </table>
                </div>
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CB label="WHY ₹50L NOT ₹45L" formula="Extra ₹5L = Speed Insurance" result="If Hub 1 profitable M3, open Hub 2 at M5-6 instead of waiting until M13. Speed of expansion IS the strategy." />
                    <CB label="CONSERVATIVE PLAN" formula="Hub 2 at Month 13, Hub 3 at Month 19" result="Safe, proven model. Each hub fully mature before next opens." />
                    <CB label="ACCELERATED PLAN" formula="Hub 2 at Month 5-6, Hub 3 at Month 9-10" result="3 hubs operational by Month 10-12. Requires Hub 1 to break even on schedule." />
                </div>
            </div>
        </div>
    );
}

export function SectionMultiHub() {
    const hubs = [
        { hub: 'Hub 1', loc: 'Avadi', opens: 'Month 1', capex: '₹10.6L', be: 'M3 (209/day)', why: 'Middle-class, military families, high density. Known market.' },
        { hub: 'Hub 2', loc: 'Ambattur', opens: 'Month 5-6', capex: '₹8.9L', be: 'M7-8 (209/day)', why: 'IT corridor, working professionals. Different demographic validates model.' },
        { hub: 'Hub 3', loc: 'Anna Nagar', opens: 'Month 9-10', capex: '₹8.9L', be: 'M11-12 (180/day)', why: 'Premium area, ₹15+ blended rate. Lower breakeven due to higher pricing.' },
    ];
    const scaling = [
        { hubs: '1 hub', be: '393 pcs/day', calc: '(₹64,000 + ₹56,500) / ₹11.80 / 26', why: 'Full ₹56,500 overhead on 1 hub' },
        { hubs: '2 hubs', be: '302 per hub', calc: '(₹64,000 + ₹28,250) / ₹11.80 / 26', why: 'Overhead split across 2' },
        { hubs: '3 hubs', be: '268 per hub', calc: '(₹64,000 + ₹18,833) / ₹11.80 / 26', why: 'Overhead diluted further' },
        { hubs: '5 hubs', be: '237 per hub', calc: '(₹64,000 + ₹11,300) / ₹11.80 / 26', why: 'Getting easier' },
        { hubs: '10 hubs', be: '215 per hub', calc: '(₹64,000 + ₹5,650) / ₹11.80 / 26', why: 'Nearly at hub-only breakeven' },
        { hubs: '50+ hubs', be: '~210 per hub', calc: '(₹64,000 + ₹1,130) / ₹11.80 / 26', why: 'Overhead per hub approaches zero' },
    ];
    return (
        <div data-section="14" className="section-block">
            <div className="section-reveal">
                <SH num={14} tag="Multi-Hub Scaling" tagColor="coral" title="24-Month View." highlight="3 Hubs by Year 1." />
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Hub Deployment Schedule</h3>
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Hub</th><th>Location</th><th>Opens</th><th>CAPEX</th><th>Breakeven</th><th>Why This Location</th></tr></thead>
                        <tbody>{hubs.map((h, i) => (<tr key={i}><td className="font-bold">{h.hub}</td><td>{h.loc}</td><td>{h.opens}</td><td>{h.capex}</td><td>{h.be}</td><td className="text-[#8A8A8A]">{h.why}</td></tr>))}</tbody>
                    </table>
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Month 13-24 Projections (All 3 Hubs Running)</h3>
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CB label="MONTH 12 COMBINED PROFIT (ACCELERATED)" formula="Hub 1: ₹1.10L + Hub 2: ~₹60-70K + Hub 3: ~₹30-50K - Overhead: ₹56,500" result="= ₹1.5-2.0L/month combined" />
                    <CB label="MONTH 18 COMBINED PROFIT" formula="All 3 hubs mature at ~₹1.10L each - Overhead ₹56,500" result="= ₹2.73L/month (₹3.30L hub profit - ₹56,500 overhead)" />
                    <CB label="MONTH 24 COMBINED PROFIT" formula="All 3 at steady state 570 pcs/day" result="= ₹2.67L/month" />
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Scaling Economics — Company Breakeven by Hub Count</h3>
                <div className="table-scroll-wrapper max-w-4xl mx-auto">
                    <table className="financial-table"><thead><tr><th>Hub Count</th><th>Company BE per Hub</th><th>Calculation</th><th>Why</th></tr></thead>
                        <tbody>{scaling.map((s, i) => (<tr key={i}><td className="font-bold">{s.hubs}</td><td className="font-bold">{s.be}</td><td className="font-mono text-[8px] text-[#8A8A8A]">{s.calc}</td><td className="text-[#8A8A8A]">{s.why}</td></tr>))}</tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export function SectionSensitivity() {
    const params = [
        { param: 'Month 1 Volume', worst: '100 pcs/day', base: '150 pcs/day', best: '200 pcs/day' },
        { param: 'Month 6 Volume', worst: '280 pcs/day', base: '420 pcs/day', best: '480 pcs/day' },
        { param: 'Month 12 Volume', worst: '400 pcs/day', base: '570 pcs/day', best: '640 pcs/day' },
        { param: 'Blended Rate (Mature)', worst: '₹12.50', base: '₹13.50', best: '₹14.50' },
        { param: 'Hub Breakeven Month', worst: 'M5-6', base: 'M3', best: 'M2' },
        { param: 'Company Breakeven Month', worst: 'M9-10', base: 'M5-6', best: 'M4' },
        { param: 'Year 1 Bank Balance', worst: '~₹33L', base: '~₹38L', best: '~₹42L' },
    ];
    return (
        <div data-section="15" className="section-block">
            <div className="section-reveal">
                <SH num={15} tag="Sensitivity Analysis" tagColor="pink" title="Three Scenarios." highlight="Stress-Tested." />
                <div className="table-scroll-wrapper max-w-4xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Parameter</th><th className="row-negative">Worst</th><th className="row-highlight">Base</th><th className="row-positive">Best</th></tr></thead>
                        <tbody>{params.map((p, i) => (<tr key={i}><td className="font-bold">{p.param}</td><td>{p.worst}</td><td className="font-bold">{p.base}</td><td>{p.best}</td></tr>))}</tbody>
                    </table>
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Ultimate Stress Test</h3>
                <div className="neo-card-flat bg-[#FFF3F3] p-4 max-w-3xl mx-auto mb-4 border-2 border-[#FFB4B4]">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-2">Scenario: 300 pcs/day max volume, ₹12 blended rate, +10% cost increase on everything</span>
                    <div className="space-y-2">
                        <CB label="HUB PROFITABILITY" formula="CM = ₹12 - ₹1.49 (₹1.35 x 1.10) = ₹10.51. Hub fixed = ₹70,400 (₹64K x 1.10)" result="Hub contribution: ₹10.51 x 300 x 26 = ₹81,978. Minus ₹70,400 = +₹11,578. Still profitable." />
                        <CB label="COMPANY RESULT" formula="₹81,978 hub contribution - ₹70,400 hub fixed - ₹62,150 overhead (₹56,500 x 1.10)" result="= -₹50,572/month loss. But bank stays at ₹35L+. Runway 40+ months." />
                    </div>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block mt-3">Outcome: Slow but alive. 40+ months to course-correct. The business does not die.</span>
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Honest Downsides</h3>
                <div className="space-y-3 max-w-3xl mx-auto">
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">1. Garment damage</span><span className="font-mono text-[9px] text-[#4A4A4A]">Will happen. 0.1% rate = ~13 pcs/month at 500/day. ₹5,000/month reserve baked into OPEX. Policy: we pay immediately, no arguments, no delays.</span></div>
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">2. Customer acquisition speed</span><span className="font-mono text-[9px] text-[#4A4A4A]">Biggest uncertainty. If 80 pcs/day M1 instead of 150, hub profitability shifts M3 to M6. ₹10L buffer covers the extended timeline. Business survives.</span></div>
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">3. Operator attrition</span><span className="font-mono text-[9px] text-[#4A4A4A]">Pay ₹12K in ₹8-10K local market, but people still leave. 1 week reduced capacity during replacement. Murahari + 2nd operator cover gap.</span></div>
                </div>
                <div className="neo-card-flat p-3 max-w-xl mx-auto mt-4 text-center">
                    <span className="font-mono text-[9px] text-[#4A4A4A]">None of these kill the business. They slow it. 89.7% contribution margin provides an enormous cushion against every downside.</span>
                </div>
            </div>
        </div>
    );
}

export function SectionCapitalProtection() {
    const assets = [
        { asset: 'Cash in bank (Year 1 end, base case)', value: '₹38-39L', note: 'From cash flow model — 76-78% preserved' },
        { asset: 'Steam press machine (resale, 1 year old)', value: '₹2.5-3.0L', note: 'Industrial machine holds value. Active resale market.' },
        { asset: 'Tata Ace van (resale)', value: '₹2.0-2.5L', note: 'Commercial vehicles depreciate slowly. High demand in Chennai.' },
        { asset: 'Store fixtures & equipment', value: '₹50K-75K', note: 'Racks, tables, billing counter, signage. Partial recovery.' },
    ];
    return (
        <div data-section="16" className="section-block">
            <div className="section-reveal">
                <SH num={16} tag="Capital Protection" tagColor="coral" title="Worst Case Shutdown." highlight="86-90% Recoverable." />
                <div className="table-scroll-wrapper max-w-4xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Asset</th><th>Recovery Value</th><th>Notes</th></tr></thead>
                        <tbody>
                            {assets.map((a, i) => (<tr key={i}><td className="font-bold">{a.asset}</td><td className="font-bold">{a.value}</td><td className="text-[#8A8A8A]">{a.note}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold">TOTAL RECOVERABLE</td><td className="font-bold text-[#FF3366]">₹43-45L</td><td></td></tr>
                        </tbody>
                    </table>
                </div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CB label="BASE CASE RECOVERY" formula="₹38-39L bank + ₹5-6L physical assets" result="= ₹43-45L recovered = 86-90% of ₹50L invested" />
                    <CB label="WORST CASE (SLOW RAMP) RECOVERY" formula="₹33L bank + ₹5-6L assets" result="= ₹38-39L = 76-78% recovery" />
                    <CB label="BEST CASE (FAST RAMP) RECOVERY" formula="₹42L bank + ₹5-6L assets" result="= ₹47-48L = 94-96% recovery" />
                    <CB label="MAX CAPITAL AT RISK" formula="₹50L - ₹38L (worst case recovery)" result="= ₹12L maximum downside. ₹8-10L if excluding resale value of assets." />
                </div>
            </div>
        </div>
    );
}

export function SectionCustomerEcon() {
    const customers = [
        { type: 'Regular Family (4 members)', pcs: '50', rev: '₹658', retention: '24 months', ltv: '₹15,792', calc: '₹658 x 24' },
        { type: 'Joint Family (6-8)', pcs: '90', rev: '₹1,215', retention: '30 months', ltv: '₹36,450', calc: '₹1,215 x 30' },
        { type: 'Military Household', pcs: '110', rev: '₹1,430', retention: '36 months', ltv: '₹51,480', calc: '₹1,430 x 36' },
        { type: 'Couple / Young Family', pcs: '30', rev: '₹405', retention: '18 months', ltv: '₹7,290', calc: '₹405 x 18' },
        { type: 'PG / Hostel (B2B)', pcs: '600', rev: '₹4,800', retention: '24 months', ltv: '₹1,15,200', calc: '₹4,800 x 24' },
    ];
    return (
        <div data-section="17" className="section-block">
            <div className="section-reveal">
                <SH num={17} tag="Customer Economics" tagColor="pink" title="LTV ₹15,792." highlight="CAC ₹400. LTV:CAC 39.5x." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Customer Type</th><th>Pcs/Month</th><th>Monthly Revenue</th><th>Retention</th><th>LTV Calculation</th><th>LTV</th></tr></thead>
                        <tbody>
                            {customers.map((c, i) => (<tr key={i}><td className="font-bold">{c.type}</td><td>{c.pcs}</td><td>{c.rev}</td><td>{c.retention}</td><td className="font-mono text-[8px] text-[#8A8A8A]">{c.calc}</td><td className="font-bold">{c.ltv}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold">Weighted Average</td><td>50</td><td className="font-bold">₹658</td><td>24 months</td><td></td><td className="font-bold text-[#FF3366]">₹15,792</td></tr>
                        </tbody>
                    </table>
                </div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CB label="LTV FORMULA" formula="Monthly Revenue x Average Retention Period = ₹658 x 24" result="= ₹15,792 per customer" />
                    <CB label="CAC CALCULATION" formula="(Vibhav salary ₹15K + marketing materials ₹3.5K) / ~46 new customers per month" result="= ₹402 per customer. Door-to-door acquisition, not digital ads." />
                    <CB label="LTV:CAC RATIO" formula="₹15,792 / ₹400" result="= 39.5x (benchmark: 3x is healthy, 5x is great, 39.5x is exceptional)" />
                    <CB label="CAC PAYBACK PERIOD" formula="CAC / Monthly Contribution per Customer = ₹400 / (₹658 x 89.7%)" result="= ₹400 / ₹590 = 0.68 months = approximately 20 days" />
                    <CB label="MONTHLY REVENUE PER FAMILY" formula="50 pieces x ₹13.15 blended rate" result="= ₹657.50 (rounded to ₹658)" />
                    <CB label="CHURN ASSUMPTION" formula="~4% monthly churn = ~96% monthly retention" result="Average customer stays 1/0.04 = 25 months. Model uses 24 months conservatively." />
                </div>
            </div>
        </div>
    );
}

export function SectionInvestorReturns() {
    const milestones = [
        { stage: 'Pre-Seed (now)', time: 'Month 0', val: '₹4.17 Cr', investor: '₹50L', mult: '1.0x', calc: '₹50L / 12% = ₹4.17 Cr' },
        { stage: 'Seed', time: 'M12-18', val: '₹15-25 Cr', investor: '₹1.5-2.5 Cr*', mult: '3-5x', calc: 'Revenue ₹70L x 20-30x multiple' },
        { stage: 'Series A', time: 'M24-30', val: '₹80-120 Cr', investor: '₹7-10 Cr*', mult: '14-20x', calc: '30+ hubs, proven multi-city model' },
        { stage: 'Series B', time: 'M36-42', val: '₹400-600 Cr', investor: '₹30-45 Cr*', mult: '60-90x', calc: '500+ hubs, national scale' },
        { stage: 'Series C', time: 'M48-54', val: '₹2,000-3,000 Cr', investor: '₹150-200 Cr*', mult: '300-400x', calc: 'Zepto-like trajectory, category leader' },
    ];
    return (
        <div data-section="18" className="section-block">
            <div className="section-reveal">
                <SH num={18} tag="Investor Returns" tagColor="coral" title="Return Projections." highlight="3-5x at Seed. 60-90x at Series B." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Stage</th><th>Timeline</th><th>Valuation</th><th>Investor 12%</th><th>Multiple</th><th>Valuation Basis</th></tr></thead>
                        <tbody>{milestones.map((m, i) => (<tr key={i}><td className="font-bold">{m.stage}</td><td>{m.time}</td><td>{m.val}</td><td className="font-bold">{m.investor}</td><td className="font-bold">{m.mult}</td><td className="text-[#8A8A8A] font-mono text-[8px]">{m.calc}</td></tr>))}</tbody>
                    </table>
                </div>
                <div className="font-mono text-[8px] text-[#8A8A8A] text-center mb-4">*After dilution from subsequent rounds (assumes ~15% dilution per round)</div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CB label="CONSERVATIVE FLOOR" formula="Seed at ₹10 Cr valuation. Investor 12% diluted to 10.2% after 15% seed dilution." result="10.2% of ₹10 Cr = ₹1.02 Cr. ₹50L becomes ₹1 Cr = 2x in 12-18 months." />
                    <CB label="RISK-REWARD FRAME" formula="₹50L in. Max capital at risk: ₹8-10L (CAPEX minus resale value)." result="Min recovery: 80%. Reward: ₹30-200 Cr depending on speed and scale." />
                    <CB label="IRR AT SEED (18 MONTHS)" formula="₹50L to ₹2.5 Cr in 18 months" result="IRR approximately 150%+ (PE benchmark: 20-25% is considered excellent)" />
                </div>
            </div>
        </div>
    );
}

export function SectionDilution() {
    const rounds = [
        { round: 'Pre-Seed', newEq: '12%', rohit: '44.0%', murahari: '22.0%', vibhav: '22.0%', preSeed: '12.0%', seed: '-', serA: '-' },
        { round: 'Seed (15%)', newEq: '15%', rohit: '37.4%', murahari: '18.7%', vibhav: '18.7%', preSeed: '10.2%', seed: '15%', serA: '-' },
        { round: 'Series A (18%)', newEq: '18%', rohit: '30.7%', murahari: '15.3%', vibhav: '15.3%', preSeed: '8.4%', seed: '12.3%', serA: '18%' },
        { round: 'Series B (15%)', newEq: '15%', rohit: '26.1%', murahari: '13.0%', vibhav: '13.0%', preSeed: '7.1%', seed: '10.5%', serA: '15.3%' },
    ];
    return (
        <div data-section="19" className="section-block">
            <div className="section-reveal">
                <SH num={19} tag="Dilution Schedule" tagColor="pink" title="Cap Table Through Series B." highlight="Percentage Down. Value Up." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Round</th><th>New Equity</th><th>Rohit</th><th>Murahari</th><th>Vibhav</th><th>Pre-Seed</th><th>Seed</th><th>Series A</th></tr></thead>
                        <tbody>{rounds.map((r, i) => (<tr key={i}><td className="font-bold">{r.round}</td><td>{r.newEq}</td><td>{r.rohit}</td><td>{r.murahari}</td><td>{r.vibhav}</td><td>{r.preSeed}</td><td>{r.seed}</td><td>{r.serA}</td></tr>))}</tbody>
                    </table>
                </div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CB label="DILUTION FORMULA" formula="Each existing holder: Current % x (1 - New Round %)" result="Example: Rohit at seed = 44% x (1 - 15%) = 44% x 0.85 = 37.4%" />
                    <CB label="ROHIT VALUE AT SERIES A" formula="30.7% of ₹83 Cr (mid-range Series A valuation)" result="= ₹25.5 Cr. Started at 50% of ₹0. Percentage went down. Value went up." />
                    <CB label="INVESTOR VALUE AT SEED" formula="12% diluted to 10.2% at Seed. 10.2% of ₹20 Cr" result="= ₹2.04 Cr on ₹50L invested = 4x return in 12-18 months." />
                </div>
            </div>
        </div>
    );
}

export function SectionRoadmap() {
    const phases = [
        { phase: 'Hub 1', time: 'M1-4', milestone: 'Prove model, hub profitable by M3', capital: '₹10.6L from pre-seed' },
        { phase: 'Hub 2', time: 'M5-8', milestone: 'Ambattur, different demographic validates model', capital: '₹8.9L from pre-seed' },
        { phase: 'Hub 3', time: 'M9-12', milestone: 'Anna Nagar, premium pricing, Seed-ready metrics', capital: '₹8.9L from pre-seed' },
        { phase: 'Seed', time: 'M12-18', milestone: '10-15 hubs Chennai, franchise model launch', capital: '₹3-5 Cr' },
        { phase: 'Expansion', time: 'M18-24', milestone: 'Bangalore + Hyderabad, 30+ hubs', capital: 'From Seed round' },
        { phase: 'Series A', time: 'M24-36', milestone: '100+ hubs, 5-8 cities, add wash+dry service', capital: '₹15-20 Cr' },
        { phase: 'Series B', time: 'M36-48', milestone: '500+ hubs, 15-20 cities, subscription model', capital: '₹50-80 Cr' },
        { phase: 'Series C', time: 'M48-60', milestone: '2,000+ hubs, pan-India, global pilot UAE/SEA', capital: '₹200+ Cr' },
    ];
    return (
        <div data-section="20" className="section-block">
            <div className="section-reveal">
                <SH num={20} tag="Growth Roadmap" tagColor="coral" title="Pre-Seed to Series C." highlight="4 Phases of Growth." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Phase</th><th>Timeline</th><th>Milestone</th><th>Capital</th></tr></thead>
                        <tbody>{phases.map((p, i) => (<tr key={i}><td className="font-bold">{p.phase}</td><td>{p.time}</td><td>{p.milestone}</td><td>{p.capital}</td></tr>))}</tbody>
                    </table>
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">The Four Phases</h3>
                <div className="space-y-3 max-w-3xl mx-auto">
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">Phase 1: IRON (Now to Year 2)</span><span className="font-mono text-[9px] text-[#4A4A4A]">Doorstep machine ironing. Prove the hub model works, is profitable, and repeatable. Build the operational playbook that becomes the franchise manual.</span></div>
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">Phase 2: WASH/DRY/IRON (Year 2-3)</span><span className="font-mono text-[9px] text-[#4A4A4A]">Add washing machines and dryers to existing hubs. Revenue per customer jumps from ₹658 to ₹2,000/month. Same hub, same delivery fleet, 3x revenue.</span></div>
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">Phase 3: SUBSCRIPTION (Year 3-4)</span><span className="font-mono text-[9px] text-[#4A4A4A]">₹999/month unlimited ironing plan. Become a household utility like electricity or internet. Predictable MRR, zero churn on committed plans.</span></div>
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">Phase 4: CLOTHING RENTAL (Year 5+)</span><span className="font-mono text-[9px] text-[#4A4A4A]">Circular fashion. Clothing rental and care combined. Zero new infrastructure needed — we already handle garments daily. Global expansion: UAE, Southeast Asia, Africa.</span></div>
                </div>
            </div>
        </div>
    );
}

export function SectionCompetition() {
    const competitors = [
        { player: 'Dhobi (10L+ across India)', price: '₹10/piece', model: 'Coal iron, roadside', advantage: '₹1 more for 10x quality + doorstep + zero damage (steam vs coal). Dhobi damage rate 2-5% vs our 0.1%.' },
        { player: 'UClean (500+ stores)', price: '₹40-60/piece', model: 'Store walk-in, franchise', advantage: '75% cheaper. Doorstep delivery vs customer walk-in. Dark hub model vs expensive retail rent.' },
        { player: 'Tumbledry (150+ stores)', price: '₹35-50/piece', model: 'Store walk-in', advantage: 'Same advantages as against UClean. We are 3-4x cheaper.' },
        { player: 'App Aggregators', price: '₹30-40/piece', model: 'Marketplace model', advantage: 'We own operations end-to-end. Quality control, pricing, delivery — all in our hands. Not a middleware.' },
    ];
    return (
        <div data-section="21" className="section-block">
            <div className="section-reveal">
                <SH num={21} tag="Competition" tagColor="pink" title="Competitive Landscape." highlight="75% Cheaper than Organised Players." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Player</th><th>Price</th><th>Model</th><th>Our Advantage</th></tr></thead>
                        <tbody>{competitors.map((c, i) => (<tr key={i}><td className="font-bold">{c.player}</td><td>{c.price}</td><td>{c.model}</td><td className="text-[#8A8A8A]">{c.advantage}</td></tr>))}</tbody>
                    </table>
                </div>
                <div className="neo-card-flat bg-[#F5F0E8] p-4 max-w-3xl mx-auto">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-2">Why UClean Cannot Copy Our Model</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block">Pricing at ₹11 would cannibalise their ₹40-60 revenue per piece. 500 franchise owners paying premium rents would revolt. This is a textbook Innovator&apos;s Dilemma — the incumbent cannot adopt the disruptor&apos;s model without destroying their existing business. Their franchise model requires high-rent retail storefronts. Our dark hub model requires nothing visible to the public.</span>
                </div>
            </div>
        </div>
    );
}

export function SectionKeyNumbers() {
    const metrics = [
        { metric: 'Machine Specifications', value: '₹4.6L, 5-foot, 4 units/hr, 150 pcs/hr (2 operators), 10 hours continuous operation' },
        { metric: 'Machine capacity', value: '1,500 pcs/day (we use 38% at steady state 570 pcs/day)' },
        { metric: 'Hub OPEX', value: '₹81,500/month (includes ₹5K damage reserve)' },
        { metric: 'Hub fixed costs', value: '₹64,000/month' },
        { metric: 'Hub breakeven', value: '209 pcs/day = 14% machine utilisation. Calculation: ₹64,000 / ₹11.80 / 26' },
        { metric: 'Company overhead', value: '₹56,500/month (flat regardless of hub count)' },
        { metric: 'Company breakeven', value: '393 pcs/day. Calculation: ₹120,500 / ₹11.80 / 26' },
        { metric: 'Variable cost per piece', value: '₹1.35 (₹17,500 variable costs / ~13,000 pieces)' },
        { metric: 'Contribution margin', value: '₹11.80 per piece (89.7%). Calculation: ₹13.15 - ₹1.35' },
        { metric: 'Electricity per piece', value: '₹0.27 (27 paisa). Machine 4 units/hr / 150 pcs/hr x ₹7.50/unit' },
        { metric: 'Damage rate', value: '0.1% (vs dhobi coal iron 2-5%). 20-50x safer.' },
        { metric: 'Hub profit at steady state', value: '~₹1,10,000/month at 570 pcs/day (55% margin)' },
        { metric: 'Year 1 bank balance', value: '~₹38-39L from ₹50L invested (76-78% capital preserved)' },
        { metric: 'Peak cumulative loss', value: '~₹2.42L at Month 5' },
        { metric: 'The Ask', value: '₹50L for 12% at ₹4.17 Cr post-money' },
        { metric: 'LTV', value: '₹15,792 (₹658/month x 24 months)' },
        { metric: 'CAC', value: '₹400 (door-to-door, not digital ads)' },
        { metric: 'LTV:CAC', value: '39.5x (benchmark: 3x healthy, 5x great)' },
        { metric: 'Tech cost', value: '₹3,000/month. CEO builds app via own dev studio Hitroo.' },
        { metric: 'Total CAPEX (3 hubs)', value: '₹28.4L (₹10.6L + ₹8.9L + ₹8.9L)' },
        { metric: 'Payback period', value: '₹10.6L CAPEX / ₹1.1L monthly profit = ~10 months' },
        { metric: 'Runway (worst case)', value: '₹35L / ₹55K monthly loss = 63 months = 5+ years' },
    ];
    return (
        <div data-section="22" className="section-block">
            <div className="section-reveal">
                <SH num={22} tag="Key Numbers" tagColor="coral" title="Cold Reference." highlight="Every Metric at a Glance." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto">
                    <table className="financial-table"><thead><tr><th>Metric</th><th>Value & Calculation</th></tr></thead>
                        <tbody>{metrics.map((m, i) => (<tr key={i}><td className="font-bold">{m.metric}</td><td>{m.value}</td></tr>))}</tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export function SectionFormulas() {
    const formulas = [
        { what: 'Contribution Margin', formula: 'Revenue/pc - Variable cost/pc', number: '₹13.15 - ₹1.35 = ₹11.80' },
        { what: 'CM %', formula: 'CM / Revenue per piece', number: '₹11.80 / ₹13.15 = 89.7%' },
        { what: 'Hub Breakeven', formula: 'Hub fixed / CM per piece / 26 days', number: '₹64,000 / ₹11.80 / 26 = 209/day' },
        { what: 'Company Breakeven', formula: '(Hub fixed + Co. OH) / CM / 26', number: '(₹64K + ₹56.5K) / ₹11.80 / 26 = 393/day' },
        { what: 'Gross Margin %', formula: '(Revenue - Variable) / Revenue', number: '(₹13.15 - ₹1.35) / ₹13.15 = 89.7%' },
        { what: 'Net Margin %', formula: 'Net Profit / Revenue', number: '₹53,614 / ₹1,94,883 = 27.5% at 570/day' },
        { what: 'LTV', formula: 'ARPU x Lifespan months', number: '₹658 x 24 = ₹15,792' },
        { what: 'CAC', formula: 'Marketing spend / Customers acquired', number: '~₹18,500 / ~46 = ~₹400' },
        { what: 'LTV:CAC', formula: 'LTV / CAC', number: '₹15,792 / ₹400 = 39.5x' },
        { what: 'Payback Period', formula: 'CAC / Monthly contribution per customer', number: '₹400 / ₹590 = 20 days' },
        { what: 'Post-Money Valuation', formula: 'Investment / Equity %', number: '₹50L / 12% = ₹4.17 Cr' },
        { what: 'Pre-Money', formula: 'Post-Money - Investment', number: '₹4.17 Cr - ₹50L = ₹3.67 Cr' },
        { what: 'Dilution', formula: 'Each holder x (1 - new %)', number: '50% x 0.88 = 44%' },
        { what: 'Utilisation', formula: 'Actual volume / Machine capacity', number: '570 / 1,500 = 38%' },
        { what: 'Runway', formula: 'Cash in bank / Monthly burn', number: '₹38L / ₹87K = 44 months' },
        { what: 'EBITDA', formula: 'Net profit + Depreciation', number: '₹53.6K + ₹7K = ₹60.6K' },
        { what: 'Burn Rate', formula: 'Total costs - Revenue (when negative)', number: 'Month 1: ₹87K' },
        { what: 'ROI', formula: '(Final value - Investment) / Investment', number: '(₹2.5Cr - ₹50L) / ₹50L = 4x' },
        { what: 'Monthly Revenue', formula: 'Pieces/day x Blended rate x 26', number: '570 x ₹13.15 x 26 = ₹1,94,883' },
        { what: 'Hub Profit at X pcs/day', formula: '(CM x X x 26) - Hub Fixed', number: '(₹11.80 x 570 x 26) - ₹64,000 = ₹1,10,764' },
        { what: 'CAPEX Payback', formula: 'CAPEX / Monthly Hub Profit', number: '₹10.6L / ₹1.1L = ~10 months' },
    ];
    return (
        <div data-section="23" className="section-block">
            <div className="section-reveal">
                <SH num={23} tag="Formulas" tagColor="pink" title="Complete Formula Reference." highlight="Every Calculation." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto">
                    <table className="financial-table"><thead><tr><th>What</th><th>Formula</th><th>Your Number</th></tr></thead>
                        <tbody>{formulas.map((f, i) => (<tr key={i}><td className="font-bold">{f.what}</td><td className="font-mono text-[8px] text-[#4A4A4A]">{f.formula}</td><td className="font-bold">{f.number}</td></tr>))}</tbody>
                    </table>
                </div>
                <div className="neo-card-flat p-3 max-w-xl mx-auto mt-4 text-center">
                    <span className="font-mono text-[9px] text-[#4A4A4A]">All costs are first-principles, supplier-verified. Machine specs from Coimbatore manufacturer. Electricity from TANGEDCO tariff. Van from Tata dealer quote. Operator salaries from Avadi local benchmarking. Nothing estimated. Everything sourced.</span>
                </div>
            </div>
        </div>
    );
}
