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

/* ── SECTION 10: CASH FLOW ── */
export function SectionCashFlow() {
    const deploy = [
        { item: 'Hub setup (Day 1)', amt: '₹7,70,000' },
        { item: 'Operating losses M1-2', amt: '₹1,00,000' },
        { item: 'Contingency buffer', amt: '₹3,00,000' },
        { item: 'Working capital', amt: '₹1,00,000' },
    ];
    return (
        <div data-section="10" className="section-block">
            <div className="section-reveal">
                <SH num={10} tag="Cash Flow" tagColor="coral" title="Where Your ₹15 Lakhs Goes." highlight="Every Rupee Mapped." />
                <div className="table-scroll-wrapper max-w-3xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Item</th><th>Amount</th></tr></thead>
                        <tbody>
                            {deploy.map((d, i) => (<tr key={i}><td>{d.item}</td><td className="font-bold">{d.amt}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold">Total deployed</td><td className="font-bold">₹12,70,000</td></tr>
                            <tr><td className="font-bold">Unallocated reserve</td><td className="font-bold text-[#FF3366]">₹2,30,000</td></tr>
                        </tbody>
                    </table>
                </div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CB label="FROM MONTH 3 ONWARDS" formula="The business funds itself." result="Profitable company — no further capital required for single-hub operation." />
                    <CB label="MONTH 12 BANK BALANCE" formula="₹15L invested - ₹12.7L deployed + cumulative profits M3-12" result="~₹18-20L. More than you started with." />
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 11: INVESTOR CAPITAL SECURITY ── */
export function SectionCapitalSecurity() {
    const timeline = [
        { when: 'Day 1 (before setup)', cash: '₹15.00L', assets: '₹0', total: '₹15.00L' },
        { when: 'Month 1 (post setup)', cash: '₹6.30L', assets: 'Machine ₹4.6L + fixtures ₹1.5L', total: '₹12.40L' },
        { when: 'Month 3 (breakeven)', cash: '₹5.30L', assets: 'Same assets', total: '₹11.40L' },
        { when: 'Month 6 (growing)', cash: '₹8.60L', assets: 'Same (depreciating)', total: '₹14.20L' },
        { when: 'Month 9', cash: '₹14.50L', assets: 'Assets ₹5.5L resale', total: '₹20.00L' },
        { when: 'Month 12', cash: '₹18-20L', assets: 'Assets ₹5L resale', total: '₹23-25L' },
    ];
    const liquidation = [
        { asset: 'Machine (industrial press, 5-foot)', value: '₹2.50-3.00L' },
        { asset: 'Hub fixtures, electrical, racks', value: '₹40-60K' },
        { asset: 'Tech devices', value: '₹10-15K' },
        { asset: 'Cash remaining in bank (worst case)', value: '₹5-7L' },
    ];
    return (
        <div data-section="11" className="section-block">
            <div className="section-reveal">
                <SH num={11} tag="Capital Security" tagColor="pink" title="Your Money Is Never Gone." highlight="Three Exit Options." />
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Where Is the Money at Any Given Point?</h3>
                <div className="table-scroll-wrapper max-w-4xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Timeline</th><th>Cash in Bank</th><th>Physical Assets</th><th>Total Recoverable</th></tr></thead>
                        <tbody>{timeline.map((t, i) => (<tr key={i}><td className="font-bold">{t.when}</td><td>{t.cash}</td><td className="text-[#8A8A8A]">{t.assets}</td><td className="font-bold">{t.total}</td></tr>))}</tbody>
                    </table>
                </div>
                <div className="neo-card-flat p-3 max-w-3xl mx-auto mb-4">
                    <span className="font-mono text-[9px] text-[#1A1A1A] block">Your money moves from cash to assets, then assets generate profit that rebuilds cash. By Month 9, cash in bank already exceeds the original ₹15L.</span>
                </div>

                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">If You Need Your Money Back at Month 12</h3>
                <div className="space-y-3 max-w-3xl mx-auto mb-4">
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">Option 1 — Buyback from Profits</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Company generates ₹2.5L/month profit by Month 12. Cumulative cash: ₹18-20L. Company buys back your 5% at original ₹15L from operating cash. You get money back. Company still has ₹3-5L cash plus a running profitable hub. Both sides whole.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">Option 2 — Secondary Sale at Seed Round</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">By Month 12-18, we raise Seed at ₹15-25 Cr valuation. Your 5% is worth ₹75L-1.25 Cr. Sell part or all of your stake to incoming Seed investor. Standard practice. 5-8x return.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">Option 3 — Liquidation Value (Absolute Worst Case)</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Business fails, you want out completely. Shut down, sell everything:</span>
                        <div className="table-scroll-wrapper mt-2">
                            <table className="financial-table"><thead><tr><th>Asset</th><th>Resale Value</th></tr></thead>
                                <tbody>
                                    {liquidation.map((l, i) => (<tr key={i}><td>{l.asset}</td><td className="font-bold">{l.value}</td></tr>))}
                                    <tr className="row-highlight"><td className="font-bold">Total recoverable</td><td className="font-bold text-[#FF3366]">₹8-10.5L</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div className="neo-card-flat bg-[#FFF3F3] p-4 max-w-3xl mx-auto mb-4 border-2 border-[#FFB4B4]">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-2">Maximum Downside: ₹5-7L. Not ₹15L.</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block">Even in the worst possible scenario where everything fails, you recover ₹8-10L of your ₹15L.</span>
                </div>
                <div className="neo-card p-4 max-w-3xl mx-auto mb-4">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-2">The Machine Is Your Insurance</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block">A 5-foot industrial steam press machine is a physical asset with real resale demand. Laundry shops, dry cleaners, tailors, other startups need these machines. ₹4.6L new, resale at ₹2.5-3L even after a year. It does not become worthless. It does not disappear. It is steel, it works, someone will buy it.</span>
                </div>
                <div className="neo-card p-4 max-w-3xl mx-auto mb-3">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-2">Why This Is Safer Than Most Pre-Seed Investments</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block">Most pre-seed startups burn investor money on salaries, ads, and software with zero recoverable value. If they fail, the money is gone. Our cost structure is different: ₹7.7L physical assets (60-70% recoverable), ₹1L operating losses (consumed but small), ₹3L contingency (never touched in base case), ₹1L working capital (recoverable). At no point is the full ₹15L burned. The majority is either sitting in the bank as cash, or sitting in the hub as a resalable machine.</span>
                </div>
                <div className="neo-card-flat bg-[#F5F0E8] p-3 max-w-3xl mx-auto">
                    <span className="font-mono text-[8px] tracking-wider text-[#8A8A8A] block">COMMITMENT</span>
                    <span className="font-mono text-[9px] text-[#1A1A1A] block mt-1">We are happy to structure a formal buyback clause — if at the end of 12 months you wish to exit, the company will buy back your equity at the original ₹15L investment amount from available cash reserves. This can be written into the investment agreement. Your downside is contractually capped.</span>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 12: EBITDA & NET MARGIN ── */
export function SectionEBITDA() {
    const metrics = [
        { metric: 'Revenue', monthly: '₹4,55,000', annually: '₹54,60,000' },
        { metric: 'Total operating cost', monthly: '₹2,05,000', annually: '₹24,60,000' },
        { metric: 'Net Profit', monthly: '₹2,50,000', annually: '₹30,00,000' },
        { metric: 'Depreciation (machine over 10 yrs)', monthly: '₹3,833', annually: '₹46,000' },
        { metric: 'EBITDA', monthly: '₹2,54,000', annually: '₹30,46,000' },
    ];
    return (
        <div data-section="12" className="section-block">
            <div className="section-reveal">
                <SH num={12} tag="EBITDA & Net Margin" tagColor="coral" title="55% Net Margin." highlight="56% EBITDA Margin." />
                <div className="table-scroll-wrapper max-w-4xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Metric</th><th>Monthly</th><th>Annually</th></tr></thead>
                        <tbody>{metrics.map((m, i) => (
                            <tr key={i} className={m.metric === 'Net Profit' || m.metric === 'EBITDA' ? 'row-highlight' : ''}>
                                <td className="font-bold">{m.metric}</td><td className="font-bold">{m.monthly}</td><td>{m.annually}</td>
                            </tr>
                        ))}</tbody>
                    </table>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto mb-4">
                    <div className="neo-card-solid-pink p-4 text-center shadow-[4px_4px_0px_#1A1A1A]">
                        <span className="stat-number text-2xl text-white">55%</span>
                        <span className="font-mono text-[8px] text-white/70 block mt-1">NET MARGIN</span>
                    </div>
                    <div className="neo-card p-4 text-center shadow-[4px_4px_0px_#1A1A1A]">
                        <span className="stat-number text-2xl text-[#1A1A1A]">56%</span>
                        <span className="font-mono text-[8px] text-[#8A8A8A] block mt-1">EBITDA MARGIN</span>
                    </div>
                </div>
                <div className="neo-card-flat p-3 max-w-3xl mx-auto">
                    <span className="font-mono text-[9px] text-[#4A4A4A]">Net profit is what is left after paying everyone and everything. EBITDA adds back depreciation — the machine loses value on paper over 10 years but no cash leaves your bank for it monthly. Investors look at EBITDA because it shows actual cash the business generates.</span>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 13: VALUATION JUSTIFICATION ── */
export function SectionValuation() {
    return (
        <div data-section="13" className="section-block">
            <div className="section-reveal">
                <SH num={13} tag="Valuation" tagColor="pink" title="Why ₹3 Crore." highlight="Five Justifications." />
                <div className="space-y-3 max-w-3xl mx-auto mb-4">
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">1. Revenue Multiple</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Year 1 projected revenue ₹54.6L. Early-stage on-demand service startups in India valued at 5-8x revenue at pre-seed. 5.5x x ₹54.6L = ₹3 Cr.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">2. Earnings Multiple</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Month 12 annualized profit ₹30L. At 10x earnings (conservative for scalable model): ₹3 Cr.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">3. Replication Value</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">One hub generates ₹30L annual profit from ₹7.7L CAPEX. That is a proven, repeatable unit. Each additional hub costs ₹6.5L and generates similar returns. The playbook — not just Hub 1 — is what is valued at ₹3 Cr.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">4. Technology Value</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Three proprietary applications (customer, rider, hub management) with real-time dispatch, GPS tracking, and auto-scaling infrastructure. Built in-house at near-zero cost. Replacing through an external agency: ₹15-25L. This IP has standalone value.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">5. Comparable Deals</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Pre-seed on-demand service startups in India routinely raise at ₹2-5 Cr post-money with less traction and higher burn.</span>
                    </div>
                </div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CB label="INVESTOR RETURN PATH — SEED (M12-18)" formula="Your 5% worth ₹75L-1.25 Cr at ₹15-25 Cr Seed valuation" result="5-8x return." />
                    <CB label="INVESTOR RETURN PATH — SERIES A (M24-30)" formula="Your 5% worth ₹4-6 Cr at ₹80-120 Cr Series A valuation" result="27-40x return." />
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 14: CUSTOMER ECONOMICS ── */
export function SectionCustomerEcon() {
    return (
        <div data-section="14" className="section-block">
            <div className="section-reveal">
                <SH num={14} tag="Customer Economics" tagColor="coral" title="LTV ₹14,000." highlight="CAC ₹300-400. LTV:CAC 35-47x." />
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CB label="MONTHLY REVENUE PER HOUSEHOLD" formula="Average household: 6-8 pieces per week at ₹25 blended" result="= ~₹700/month" />
                    <CB label="AVERAGE RETENTION" formula="Based on ironing being a recurring household need" result="18-24 months" />
                    <CB label="LTV (LIFETIME VALUE)" formula="₹700/month x 20 months (midpoint)" result="= ₹14,000" />
                    <CB label="CAC (CUSTOMER ACQUISITION COST)" formula="Door-to-door + society demos + referrals. Not digital ads." result="₹300-400 per customer" />
                    <CB label="LTV:CAC RATIO" formula="₹14,000 / ₹400 (conservative)" result="= 35x. At ₹300 CAC: 47x. Benchmark: 3x is healthy, 5x is great." />
                    <CB label="PAYBACK PERIOD" formula="₹400 CAC / ₹700 monthly revenue x 79% CM" result="Under 1 month. Most SaaS companies take 12-18 months." />
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 15: COMPETITION ── */
export function SectionCompetition() {
    const comp = [
        { player: 'Dhobi', price: '₹10', quality: 'Coal iron, burns', speed: '1-2 days', delivery: 'Customer carries', tech: 'None' },
        { player: 'UClean/Tumbledry', price: '₹40-60', quality: 'Machine, good', speed: '2-3 days', delivery: 'Store walk-in', tech: 'Basic POS' },
        { player: '2nd Hanger', price: '₹15-30', quality: 'Machine, excellent', speed: 'Under 1 hour to same day', delivery: 'Doorstep via app', tech: '3 real-time applications' },
    ];
    return (
        <div data-section="15" className="section-block">
            <div className="section-reveal">
                <SH num={15} tag="Competition" tagColor="pink" title="Competitive Landscape." highlight="The Gap Nobody Serves." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th></th><th>Price</th><th>Quality</th><th>Speed</th><th>Delivery</th><th>Tech</th></tr></thead>
                        <tbody>{comp.map((c, i) => (
                            <tr key={i} className={c.player === '2nd Hanger' ? 'row-highlight' : ''}>
                                <td className="font-bold">{c.player}</td><td>{c.price}</td><td>{c.quality}</td><td>{c.speed}</td><td>{c.delivery}</td><td>{c.tech}</td>
                            </tr>
                        ))}</tbody>
                    </table>
                </div>
                <div className="neo-card-flat p-3 max-w-3xl mx-auto">
                    <span className="font-mono text-[9px] text-[#4A4A4A]">The dhobi cannot match our speed or quality. Organised players cannot match our price without cannibalising their ₹40-60 revenue. We occupy the gap nobody serves.</span>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 16: SCALING ROADMAP ── */
export function SectionScaling() {
    return (
        <div data-section="16" className="section-block">
            <div className="section-reveal">
                <SH num={16} tag="Scaling" tagColor="coral" title="₹15L Proves One Hub." highlight="That Proof Unlocks Everything." />
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CB label="HUB 2 ONWARDS" formula="₹6.5L each (no launch marketing needed, no premium machine setup)" result="Company overhead ₹68,500 stays flat across all hubs." />
                    <CB label="POST PROOF" formula="Seed (₹3-5 Cr) for 10-15 hubs" result="Series A for franchise model. Series B for pan-India." />
                </div>
                <div className="neo-card-flat bg-[#F5F0E8] p-4 max-w-3xl mx-auto">
                    <span className="font-display text-sm text-[#1A1A1A] block text-center">We are not asking you to fund the vision.</span>
                    <span className="font-display text-sm text-[#FF3366] block text-center mt-1">We are asking you to fund the proof.</span>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 17: TEAM ── */
export function SectionTeam() {
    return (
        <div data-section="17" className="section-block">
            <div className="section-reveal">
                <SH num={17} tag="Team" tagColor="pink" title="Three Founders." highlight="Zero Fat." />
                <div className="space-y-3 max-w-3xl mx-auto mb-4">
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">Rohit — CEO/CTO (50% equity)</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Strategy, tech, finance. Builds all three apps through Hitroo (own dev studio). Salary: ₹20,000.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">Murahari — Operations (25% equity)</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">At hub daily. Quality, rider coordination. At machine factory today. Salary: ₹15,000.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">Vibhav — Growth (25% equity)</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Door-to-door, society demos, rider recruitment. Salary: ₹15,000.</span>
                    </div>
                </div>
                <CB label="TOTAL FOUNDER SALARIES" formula="₹20K + ₹15K + ₹15K" result="= ₹50,000/month. Part of the ₹68,500 company overhead." />
            </div>
        </div>
    );
}

/* ── SECTION 18: RISK ── */
export function SectionRisk() {
    return (
        <div data-section="18" className="section-block">
            <div className="section-reveal">
                <SH num={18} tag="Risk — Honest" tagColor="coral" title="Every Downside." highlight="None Kill the Business." />
                <div className="space-y-3 max-w-3xl mx-auto mb-4">
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">Volume grows slower?</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Breakeven moves from Month 3 to Month 5. ₹3L contingency covers it.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">Rider costs higher?</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Even at ₹7-8/piece variable, contribution margin is 68-72%. Breakeven at 105/day. Still works.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">Express demand low?</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Blended drops to ₹18-20. Breakeven at 110-120/day. Model survives without express.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">Everything fails?</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">₹8-10L recoverable from machine resale + remaining cash. Buyback clause protects you.</span>
                    </div>
                </div>
                <div className="neo-card-flat bg-[#F5F0E8] p-3 max-w-xl mx-auto text-center">
                    <span className="font-display text-sm text-[#1A1A1A]">This is a question of speed, not viability.</span>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 19: THE BOTTOM LINE ── */
export function SectionBottomLine() {
    return (
        <div data-section="19" className="section-block">
            <div className="section-reveal">
                <SH num={19} tag="The Bottom Line" tagColor="pink" title="₹15 Lakhs. 5% Equity." highlight="₹3 Crore Valuation." />
                <div className="neo-card p-4 max-w-3xl mx-auto mb-4">
                    <span className="font-mono text-[9px] text-[#4A4A4A] block">One hub. One machine. Two operators. Freelancer riders. Three proprietary apps.</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto mb-4">
                    <div className="neo-card p-3 text-center">
                        <span className="stat-number text-lg text-[#1A1A1A]">81 pcs/day</span>
                        <span className="font-mono text-[8px] text-[#8A8A8A] block mt-1">HUB BREAKEVEN — 40 FAMILIES</span>
                    </div>
                    <div className="neo-card p-3 text-center">
                        <span className="stat-number text-lg text-[#1A1A1A]">Month 3</span>
                        <span className="font-mono text-[8px] text-[#8A8A8A] block mt-1">COMPANY PROFITABLE</span>
                    </div>
                    <div className="neo-card p-3 text-center">
                        <span className="stat-number text-lg text-[#1A1A1A]">₹2.5L/mo</span>
                        <span className="font-mono text-[8px] text-[#8A8A8A] block mt-1">MONTH 12 PROFIT — 55% NET MARGIN</span>
                    </div>
                    <div className="neo-card p-3 text-center">
                        <span className="stat-number text-lg text-[#1A1A1A]">₹18-20L</span>
                        <span className="font-mono text-[8px] text-[#8A8A8A] block mt-1">MONTH 12 BANK — MORE THAN INVESTED</span>
                    </div>
                </div>
                <div className="neo-card-flat bg-[#F5F0E8] p-4 max-w-3xl mx-auto mb-4 text-center">
                    <span className="font-display text-sm text-[#1A1A1A] block">Sub-1-hour machine-pressed doorstep delivery.</span>
                    <span className="font-display text-sm text-[#FF3366] block mt-1">Nobody in India does this.</span>
                </div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CB label="₹15 LAKHS PROVES IT" formula="Seed scales it. Series A franchises it." result="Your money is protected. Your upside is uncapped." />
                </div>
            </div>
        </div>
    );
}
