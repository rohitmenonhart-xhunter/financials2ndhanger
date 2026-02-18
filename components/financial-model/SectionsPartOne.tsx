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

function CalcBlock({ label, formula, result }: { label: string; formula: string; result: string }) {
    return (
        <div className="neo-card-flat bg-[#F5F0E8] p-3 mb-2">
            <span className="font-mono text-[8px] tracking-wider text-[#8A8A8A] block">{label}</span>
            <span className="font-mono text-[10px] text-[#4A4A4A] block mt-0.5">{formula}</span>
            <span className="font-display text-sm text-[#1A1A1A] font-bold block mt-0.5">{result}</span>
        </div>
    );
}

export function SectionChangelog() {
    const changes = [
        { item: 'Machine cost', from: '₹4L', to: '₹4.6L', note: 'Supplier-verified, Murahari at factory in Coimbatore' },
        { item: 'Hub 1 CAPEX', from: '₹10L', to: '₹10.6L', note: 'Updated machine cost flows through' },
        { item: 'Hub 2/3 CAPEX', from: '₹8.3L each', to: '₹8.9L each', note: 'Same machine cost update' },
        { item: 'Damage reserve', from: 'Not included', to: '₹5,000/month', note: 'New line item added to hub OPEX' },
        { item: 'Hub OPEX', from: '₹76,500', to: '₹81,500', note: 'Damage reserve + cost adjustments' },
        { item: 'Hub fixed costs', from: '₹59,000', to: '₹64,000', note: 'Damage reserve classified as fixed' },
        { item: 'Variable cost/piece', from: '₹1.30', to: '₹1.35', note: '₹17,500 / ~13,000 pieces' },
        { item: 'Contribution margin', from: '₹11.85 (90.1%)', to: '₹11.80 (89.7%)', note: '₹13.15 - ₹1.35' },
        { item: 'Hub breakeven', from: '192 pcs/day', to: '209 pcs/day', note: '₹64,000 / ₹11.80 / 26 days' },
        { item: 'Company breakeven', from: '375 pcs/day', to: '393 pcs/day', note: '₹120,500 / ₹11.80 / 26 days' },
        { item: 'Ask', from: '₹45L for 12%', to: '₹50L for 12%', note: 'Higher CAPEX + speed reserve' },
        { item: 'Post-money valuation', from: '₹3.75 Cr', to: '₹4.17 Cr', note: '₹50L / 12% = ₹4.17 Cr' },
        { item: 'Technology', from: 'External dev team', to: 'Hitroo (Rohit\'s own studio)', note: 'CEO = CTO, tech cost near zero' },
        { item: 'Company overhead', from: 'Previous structure', to: '₹56,500/month', note: 'Rohit ₹20K + Murahari ₹15K + Vibhav ₹15K + Admin ₹6.5K' },
    ];
    return (
        <div data-section="changelog" className="section-block">
            <div className="section-reveal">
                <SH num={0} tag="Changelog" tagColor="coral" title="What Changed from v4." highlight="Supplier-Verified Updates." />
                <div className="table-scroll-wrapper max-w-4xl mx-auto">
                    <table className="financial-table"><thead><tr><th>Item</th><th>v4</th><th>v5</th><th>Reason</th></tr></thead>
                        <tbody>{changes.map((c, i) => (<tr key={i}><td className="font-bold">{c.item}</td><td className="row-negative">{c.from}</td><td className="row-positive">{c.to}</td><td className="text-[#8A8A8A]">{c.note}</td></tr>))}</tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export function SectionAsk() {
    return (
        <div data-section="1" className="section-block">
            <div className="section-reveal">
                <SH num={1} tag="The Ask" tagColor="pink" title="Raising ₹50,00,000." highlight="12% Equity." />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto mb-4">
                    <div className="neo-card-solid-pink p-4 text-center shadow-[4px_4px_0px_#1A1A1A]">
                        <span className="stat-number text-2xl sm:text-3xl text-white">₹50L</span>
                        <span className="font-mono text-[8px] text-white/70 block mt-1">RAISING</span>
                    </div>
                    <div className="neo-card-yellow p-4 text-center">
                        <span className="stat-number text-2xl sm:text-3xl text-[#1A1A1A]">12%</span>
                        <span className="font-mono text-[8px] text-[#4A4A4A] block mt-1">EQUITY OFFERED</span>
                    </div>
                    <div className="neo-card-mint p-4 text-center">
                        <span className="stat-number text-2xl sm:text-3xl text-[#1A1A1A]">₹4.17 Cr</span>
                        <span className="font-mono text-[8px] text-[#4A4A4A] block mt-1">POST-MONEY VALUATION</span>
                    </div>
                </div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CalcBlock label="POST-MONEY VALUATION" formula="Investment / Equity % = ₹50,00,000 / 0.12" result="= ₹4,16,66,667 (~₹4.17 Crore)" />
                    <CalcBlock label="PRE-MONEY VALUATION" formula="Post-Money - Investment = ₹4,16,66,667 - ₹50,00,000" result="= ₹3,66,66,667 (~₹3.67 Crore)" />
                    <CalcBlock label="DILUTION FACTOR" formula="100% - New Equity = 100% - 12%" result="= 88% (all existing shareholders multiplied by 0.88)" />
                </div>
            </div>
        </div>
    );
}

export function SectionTeam() {
    const team = [
        { name: 'Rohit', role: 'CEO, Strategy, Tech, Finance', equity: '50%', postEq: '44%', salary: '₹20,000', note: 'Also CTO. Builds app via Hitroo (own dev studio). Handles investor relations, finances, product decisions.' },
        { name: 'Murahari', role: 'Operations', equity: '25%', postEq: '22%', salary: '₹15,000', note: 'At hub daily. Currently at factory in Coimbatore evaluating machine specs. Quality control, vendor management.' },
        { name: 'Vibhav', role: 'Marketing & Growth', equity: '25%', postEq: '22%', salary: '₹15,000', note: 'Door-to-door customer acquisition. PG partnerships. Field marketing. Referral program management.' },
    ];
    return (
        <div data-section="2" className="section-block">
            <div className="section-reveal">
                <SH num={2} tag="Founding Team & Equity" tagColor="coral" title="Three Founders." highlight="Skin in the Game." />
                <div className="table-scroll-wrapper max-w-4xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Founder</th><th>Role</th><th>Pre-Investment Equity</th><th>Monthly Salary</th><th>Notes</th></tr></thead>
                        <tbody>{team.map((t, i) => (<tr key={i}><td className="font-bold">{t.name}</td><td>{t.role}</td><td>{t.equity}</td><td>{t.salary}</td><td className="text-[#8A8A8A]">{t.note}</td></tr>))}</tbody>
                    </table>
                </div>
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CalcBlock label="POST-DILUTION: ROHIT" formula="50% x (1 - 12%) = 50% x 0.88" result="= 44.0%" />
                    <CalcBlock label="POST-DILUTION: MURAHARI" formula="25% x (1 - 12%) = 25% x 0.88" result="= 22.0%" />
                    <CalcBlock label="POST-DILUTION: VIBHAV" formula="25% x (1 - 12%) = 25% x 0.88" result="= 22.0%" />
                </div>
                <div className="neo-card-flat p-3 max-w-xl mx-auto text-center">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-2">Post Pre-Seed Cap Table</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A]">Rohit 44% | Murahari 22% | Vibhav 22% | Investor 12% | Total 100%</span>
                </div>
            </div>
        </div>
    );
}

export function SectionHitroo() {
    return (
        <div data-section="3" className="section-block">
            <div className="section-reveal">
                <SH num={3} tag="Technology" tagColor="pink" title="The Hitroo Advantage." highlight="95% Cost Savings on Tech." />
                <div className="neo-card-flat p-4 max-w-3xl mx-auto mb-4">
                    <span className="font-display text-sm text-[#1A1A1A] block mb-2">What is Hitroo</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block">Hitroo is Rohit&apos;s own development studio. Rohit is the developer. Small team of interns combined with AI-assisted development. This means zero external tech dependency — no agency invoices, no ₹1-2L/month developer costs.</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto mb-4">
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">Zero External Tech Cost</span><span className="font-mono text-[9px] text-[#4A4A4A]">No agency invoices. No ₹1-2L/month developer costs. CEO is the CTO. Full ownership of codebase.</span></div>
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">₹3,000/month Total Tech Budget</span><span className="font-mono text-[9px] text-[#4A4A4A]">Servers + hosting + SMS credits + payment gateway. That is the entire technology budget at pre-seed stage.</span></div>
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">Ship Same Night</span><span className="font-mono text-[9px] text-[#4A4A4A]">If the app needs a feature tomorrow, Rohit builds it that night. Full control over product roadmap and execution speed.</span></div>
                    <div className="neo-card p-3"><span className="font-display text-xs text-[#1A1A1A] block mb-1">AI-Leveraged Development</span><span className="font-mono text-[9px] text-[#4A4A4A]">1 developer with AI tools produces the output of a 3-4 person team. At pre-seed with 200 customers, app needs three capabilities: take orders, track delivery, process payment.</span></div>
                </div>
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CalcBlock label="OUR ANNUAL TECH COST" formula="₹3,000/month x 12 months" result="= ₹36,000/year" />
                    <CalcBlock label="TYPICAL STARTUP TECH COST" formula="₹1.5L/month x 12 months (conservative)" result="= ₹15-20,00,000/year" />
                    <CalcBlock label="COST ADVANTAGE" formula="(₹18,00,000 - ₹36,000) / ₹18,00,000 x 100" result="= 98% cost savings on technology" />
                </div>
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                    <div className="neo-tag text-[8px] bg-[#F5F0E8]">Kotlin Frontend</div>
                    <div className="neo-tag text-[8px] bg-[#F5F0E8]">Express.js Backend</div>
                    <div className="neo-tag text-[8px] bg-[#F5F0E8]">Built by Rohit via Hitroo</div>
                </div>
                <div className="neo-card-flat p-3 max-w-3xl mx-auto">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-1">Seed Stage Plan (15-30 hubs)</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A]">Hire 1-2 developers INTO the existing codebase Rohit built. Onboarding is fast because the CEO knows every line of code. No knowledge transfer delays, no documentation gaps.</span>
                </div>
            </div>
        </div>
    );
}

export function SectionPricing() {
    const tiers = [
        { tier: 'Standard', price: '₹11/piece', mix: '75%', calc: '₹11 x 0.75', contribution: '₹8.25' },
        { tier: 'Delicate', price: '₹18-20/piece', mix: '10%', calc: '₹19 x 0.10', contribution: '₹1.90' },
        { tier: 'Saree/Suit', price: '₹30/piece', mix: '8%', calc: '₹30 x 0.08', contribution: '₹2.40' },
        { tier: 'Aroma Add-on', price: '+₹3/piece', mix: '20% of all', calc: '₹3 x 0.20', contribution: '₹0.60' },
    ];
    return (
        <div data-section="4" className="section-block">
            <div className="section-reveal">
                <SH num={4} tag="Pricing Structure" tagColor="coral" title="Multi-Tier Pricing." highlight="₹13.15 Blended Rate." />
                <div className="table-scroll-wrapper max-w-3xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Tier</th><th>Price</th><th>Mix %</th><th>Calculation</th><th>Contribution to Blend</th></tr></thead>
                        <tbody>
                            {tiers.map((t, i) => (<tr key={i}><td className="font-bold">{t.tier}</td><td>{t.price}</td><td>{t.mix}</td><td className="text-[#8A8A8A]">{t.calc}</td><td className="font-bold">{t.contribution}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold" colSpan={4}>BLENDED RATE = Sum of all contributions</td><td className="font-bold text-[#FF3366]">₹13.15</td></tr>
                        </tbody>
                    </table>
                </div>
                <CalcBlock label="BLENDED RATE FORMULA" formula="Sum(Price x Mix%) = ₹8.25 + ₹1.90 + ₹2.40 + ₹0.60" result="= ₹13.15 per piece" />
                <div className="neo-card-flat p-3 max-w-3xl mx-auto mt-4">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-2">Blended Rate Evolution Over Time</span>
                    <div className="table-scroll-wrapper">
                        <table className="financial-table"><thead><tr><th>Month</th><th>Blended Rate</th><th>Why</th></tr></thead>
                            <tbody>
                                <tr><td>M1</td><td>₹12.00</td><td className="text-[#8A8A8A]">Mostly standard pieces, new customers, conservative mix</td></tr>
                                <tr><td>M3</td><td>₹12.75</td><td className="text-[#8A8A8A]">Delicate and saree orders start increasing</td></tr>
                                <tr><td>M5</td><td>₹13.15</td><td className="text-[#8A8A8A]">Full mix achieved, aroma adoption growing</td></tr>
                                <tr><td>M7+</td><td>₹13.50</td><td className="text-[#8A8A8A]">Higher aroma uptake, more premium garments</td></tr>
                                <tr className="row-highlight"><td>M10+ (Mature)</td><td className="font-bold">₹14.00</td><td>Mature customer base ordering more premium items</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function SectionHubOpex() {
    const expenses = [
        { n: 1, item: 'Store Rent (300-400 sq ft)', amt: '₹10,000', type: 'Fixed', note: 'Interior road, dark hub, no walk-in traffic needed. No main road premium.' },
        { n: 2, item: 'Operator 1', amt: '₹12,000', type: 'Fixed', note: 'Machine operator, trained semi-skilled. Runs the steam press.' },
        { n: 3, item: 'Operator 2 (from Day 1)', amt: '₹12,000', type: 'Fixed', note: 'Folds, quality checks, sorts garments. Required for 150 pcs/hr throughput.' },
        { n: 4, item: 'Van Driver', amt: '₹12,000', type: 'Fixed', note: 'Pickup and delivery runs. Tata Ace, 40-50 km/day routes.' },
        { n: 5, item: 'Staff Benefits/Insurance', amt: '₹2,000', type: 'Fixed', note: 'Festival bonus amortised monthly + accident insurance for all staff.' },
        { n: 6, item: 'Electricity', amt: '₹6,000', type: 'Semi-var', note: 'Machine 3kW x 6hrs = 18 units x ₹7.5/unit = ₹4,500 + store lighting/fans ₹1,500.' },
        { n: 7, item: 'Van Fuel', amt: '₹7,000', type: 'Variable', note: 'Tata Ace diesel. 40-50 km/day x 26 days. ₹87/L diesel, ~6 km/L.' },
        { n: 8, item: 'Van Maintenance + Insurance', amt: '₹3,000', type: 'Fixed avg', note: 'Servicing ₹2,000/month avg + Insurance ₹1,000/month amortised.' },
        { n: 9, item: 'Water', amt: '₹1,500', type: 'Variable', note: 'Steam machine consumes 30-60 litres/day depending on volume.' },
        { n: 10, item: 'Aroma Supplies', amt: '₹1,000', type: 'Variable', note: '6-7 bottles/month at ₹150 each. Applied to 20% of orders.' },
        { n: 11, item: 'Packaging & Consumables', amt: '₹3,000', type: 'Variable', note: 'Garment covers, bags, hangers, tags. Scales with volume.' },
        { n: 12, item: 'Machine Consumables', amt: '₹1,000', type: 'Variable', note: 'Press pad replacement, descaling solution, lubricating oil.' },
        { n: 13, item: 'Phone/Internet/CCTV', amt: '₹1,500', type: 'Fixed', note: 'Broadband ₹600 + phone recharge ₹400 + CCTV subscription ₹500.' },
        { n: 14, item: 'Marketing Materials', amt: '₹1,500', type: 'Semi-var', note: 'Pamphlets printing, referral reward payouts, society board fees.' },
        { n: 15, item: 'Office Maintenance', amt: '₹2,000', type: 'Fixed', note: 'Cleaning, minor repairs, pest control, miscellaneous upkeep.' },
        { n: 16, item: 'Damage Compensation Reserve', amt: '₹5,000', type: 'Fixed', note: 'NEW in v5. 0.1% damage rate, ~13 pcs/month at 500/day, avg ₹300/pc compensation.' },
        { n: 17, item: 'Misc/Contingency', amt: '₹1,000', type: 'Buffer', note: 'Unforeseen expenses buffer.' },
    ];
    return (
        <div data-section="5" className="section-block">
            <div className="section-reveal">
                <SH num={5} tag="Hub-Level OPEX" tagColor="pink" title="₹81,500/month." highlight="17 Line Items. Every Rupee Accounted." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>#</th><th>Expense</th><th>Amount</th><th>Type</th><th>Notes & Source</th></tr></thead>
                        <tbody>
                            {expenses.map((e) => (<tr key={e.n}><td>{e.n}</td><td>{e.item}</td><td className="font-bold">{e.amt}</td><td><span className={`neo-tag text-[6px] ${e.type === 'Variable' ? 'bg-[#FFE5DE]' : e.type === 'Fixed' ? 'bg-[#E0F0FA]' : e.type === 'Buffer' ? 'bg-[#FFF3D0]' : 'bg-[#EDE5FF]'}`}>{e.type}</span></td><td className="text-[#8A8A8A]">{e.note}</td></tr>))}
                            <tr className="row-highlight"><td></td><td className="font-bold">HUB TOTAL</td><td className="font-bold text-[#FF3366]">₹81,500</td><td></td><td></td></tr>
                        </tbody>
                    </table>
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Damage Reserve Mathematics</h3>
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CalcBlock label="STEAM PRESS DAMAGE RATE" formula="Industry benchmark: 0.1% (vs dhobi coal iron 2-5%)" result="Steam press is 20-50x safer than traditional ironing" />
                    <CalcBlock label="MONTHLY PIECES AT SCALE" formula="500 pcs/day x 26 working days" result="= 13,000 pieces/month" />
                    <CalcBlock label="DAMAGED PIECES PER MONTH" formula="0.1% x 13,000 pieces" result="= 13 damaged pieces/month" />
                    <CalcBlock label="COMPENSATION COST" formula="13 pieces x ₹300 avg compensation per piece" result="= ₹3,900/month actual cost" />
                    <CalcBlock label="BUDGETED AMOUNT" formula="₹3,900 actual + ₹1,100 buffer" result="= ₹5,000/month (₹1,100 safety margin)" />
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Fixed vs Variable Cost Split</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
                    <div className="neo-card-blue p-3 text-center"><span className="stat-number text-lg text-[#1A1A1A]">₹64,000</span><span className="font-mono text-[8px] text-[#4A4A4A] block mt-1">FIXED COSTS/MONTH</span><span className="font-mono text-[7px] text-[#8A8A8A] block">Rent + staff + benefits + insurance + phone + maintenance + damage reserve</span></div>
                    <div className="neo-card-peach p-3 text-center"><span className="stat-number text-lg text-[#1A1A1A]">₹17,500</span><span className="font-mono text-[8px] text-[#4A4A4A] block mt-1">VARIABLE COSTS/MONTH</span><span className="font-mono text-[7px] text-[#8A8A8A] block">At ~13,000 pcs/month base volume</span></div>
                    <div className="neo-card-yellow p-3 text-center"><span className="stat-number text-lg text-[#1A1A1A]">₹1.35</span><span className="font-mono text-[8px] text-[#4A4A4A] block mt-1">VARIABLE COST/PIECE</span><span className="font-mono text-[7px] text-[#8A8A8A] block">₹17,500 / ~13,000 pieces</span></div>
                </div>
                <div className="neo-card-flat p-3 max-w-xl mx-auto mt-4 text-center">
                    <span className="font-mono text-[9px] text-[#4A4A4A]">Policy: Any garment damaged is compensated immediately. No arguments, no delays. Customer trust is non-negotiable.</span>
                </div>
            </div>
        </div>
    );
}

export function SectionOverhead() {
    const items = [
        { n: 1, item: 'Rohit (CEO/CTO)', amt: '₹20,000', note: 'Strategy, tech (builds app via Hitroo), finance, investor relations' },
        { n: 2, item: 'Murahari (Operations)', amt: '₹15,000', note: 'Hub supervision, quality control, daily ops management' },
        { n: 3, item: 'Vibhav (Marketing)', amt: '₹15,000', note: 'Door-to-door acquisition, PG partnerships, field marketing' },
        { n: 4, item: 'Software & Servers', amt: '₹3,000', note: 'Hosting, SMS credits, payment gateway. Rohit builds the app — this is the ENTIRE tech budget.' },
        { n: 5, item: 'CA / Accounting', amt: '₹2,500', note: 'Monthly bookkeeping, GST filing, compliance' },
        { n: 6, item: 'Company Licenses', amt: '₹1,000', note: 'Trade license, Shops & Establishment Act, annual renewals amortised' },
    ];
    return (
        <div data-section="6" className="section-block">
            <div className="section-reveal">
                <SH num={6} tag="Company-Level Overhead" tagColor="coral" title="₹56,500/month." highlight="Flat. 1 Hub or 10 Hubs." />
                <div className="table-scroll-wrapper max-w-4xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>#</th><th>Expense</th><th>Amount</th><th>Notes</th></tr></thead>
                        <tbody>
                            {items.map((e) => (<tr key={e.n}><td>{e.n}</td><td>{e.item}</td><td className="font-bold">{e.amt}</td><td className="text-[#8A8A8A]">{e.note}</td></tr>))}
                            <tr className="row-highlight"><td></td><td className="font-bold">COMPANY TOTAL</td><td className="font-bold text-[#FF3366]">₹56,500</td><td>Stays flat regardless of hub count</td></tr>
                        </tbody>
                    </table>
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Total Monthly Cost by Hub Count</h3>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CalcBlock label="1 HUB TOTAL MONTHLY COST" formula="Hub OPEX ₹81,500 + Company Overhead ₹56,500" result="= ₹1,38,000/month" />
                    <CalcBlock label="2 HUBS TOTAL MONTHLY COST" formula="(₹81,500 x 2) + ₹56,500 = ₹1,63,000 + ₹56,500" result="= ₹2,19,500/month" />
                    <CalcBlock label="3 HUBS TOTAL MONTHLY COST" formula="(₹81,500 x 3) + ₹56,500 = ₹2,44,500 + ₹56,500" result="= ₹3,01,000/month" />
                    <CalcBlock label="OVERHEAD PER HUB (1 HUB)" formula="₹56,500 / 1" result="= ₹56,500 per hub" />
                    <CalcBlock label="OVERHEAD PER HUB (3 HUBS)" formula="₹56,500 / 3" result="= ₹18,833 per hub (66% reduction)" />
                    <CalcBlock label="OVERHEAD PER HUB (10 HUBS)" formula="₹56,500 / 10" result="= ₹5,650 per hub (90% reduction)" />
                </div>
            </div>
        </div>
    );
}

export function SectionUnitEconomics() {
    return (
        <div data-section="7" className="section-block">
            <div className="section-reveal">
                <SH num={7} tag="Unit Economics" tagColor="pink" title="89.7% Contribution Margin." highlight="Built to Scale." />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-3xl mx-auto mb-4">
                    {[
                        { label: 'BLENDED RATE', value: '₹13.15', sub: 'per piece', color: 'neo-card-yellow' },
                        { label: 'VARIABLE COST', value: '₹1.35', sub: 'per piece', color: 'neo-card-peach' },
                        { label: 'CONTRIBUTION MARGIN', value: '₹11.80', sub: 'per piece (89.7%)', color: 'neo-card-mint' },
                        { label: 'ELECTRICITY/PIECE', value: '₹0.27', sub: '27 paisa', color: 'neo-card-blue' },
                        { label: 'MACHINE THROUGHPUT', value: '150 pcs/hr', sub: '2 operators', color: 'neo-card-lavender' },
                        { label: 'MACHINE POWER', value: '4 units/hr', sub: '₹7-8 per unit', color: 'neo-card-flat bg-[#F5F0E8]' },
                    ].map((m, i) => (
                        <div key={i} className={`${m.color} p-3 text-center`}>
                            <span className="stat-number text-lg sm:text-xl text-[#1A1A1A]">{m.value}</span>
                            <span className="font-mono text-[7px] text-[#4A4A4A] block mt-1">{m.label}</span>
                            <span className="font-mono text-[7px] text-[#8A8A8A] block">{m.sub}</span>
                        </div>
                    ))}
                </div>
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CalcBlock label="CONTRIBUTION MARGIN" formula="Blended Rate - Variable Cost = ₹13.15 - ₹1.35" result="= ₹11.80 per piece" />
                    <CalcBlock label="CONTRIBUTION MARGIN %" formula="₹11.80 / ₹13.15 x 100" result="= 89.7%" />
                    <CalcBlock label="ELECTRICITY PER PIECE" formula="Machine 4 units/hr / 150 pcs/hr x ₹7.50/unit" result="= ₹0.20 per piece (machine only). Store overhead adds to ₹0.27 total." />
                    <CalcBlock label="LTV (REGULAR FAMILY)" formula="Monthly Revenue x Retention = ₹658/month x 24 months" result="= ₹15,792 lifetime value" />
                    <CalcBlock label="MONTHLY REVENUE PER FAMILY" formula="50 pieces/month x ₹13.15 blended rate" result="= ₹657.50 (~₹658)" />
                    <CalcBlock label="CAC (BLENDED)" formula="Marketing spend / Customers acquired = ~₹18,500 / ~46 customers" result="= ₹400 per customer (door-to-door, not digital ads)" />
                    <CalcBlock label="LTV:CAC RATIO" formula="₹15,792 / ₹400" result="= 39.5x (benchmark: 3x is considered healthy)" />
                    <CalcBlock label="CAC PAYBACK PERIOD" formula="CAC / Monthly Contribution = ₹400 / (₹658 x 89.7%)" result="= ₹400 / ₹590 = 0.68 months = ~20 days" />
                </div>
            </div>
        </div>
    );
}

export function SectionBreakeven() {
    const rates = [
        { rate: '₹12.00 (M1)', cm: '₹10.65', hubCalc: '₹64,000/₹10.65/26', hub: '231/day', coCalc: '₹120,500/₹10.65/26', co: '435/day' },
        { rate: '₹12.50', cm: '₹11.15', hubCalc: '₹64,000/₹11.15/26', hub: '221/day', coCalc: '₹120,500/₹11.15/26', co: '416/day' },
        { rate: '₹13.00', cm: '₹11.65', hubCalc: '₹64,000/₹11.65/26', hub: '211/day', coCalc: '₹120,500/₹11.65/26', co: '398/day' },
        { rate: '₹13.15 (Base)', cm: '₹11.80', hubCalc: '₹64,000/₹11.80/26', hub: '209/day', coCalc: '₹120,500/₹11.80/26', co: '393/day' },
        { rate: '₹13.50', cm: '₹12.15', hubCalc: '₹64,000/₹12.15/26', hub: '203/day', coCalc: '₹120,500/₹12.15/26', co: '382/day' },
        { rate: '₹14.00', cm: '₹12.65', hubCalc: '₹64,000/₹12.65/26', hub: '195/day', coCalc: '₹120,500/₹12.65/26', co: '367/day' },
        { rate: '₹15.00 (Premium)', cm: '₹13.65', hubCalc: '₹64,000/₹13.65/26', hub: '180/day', coCalc: '₹120,500/₹13.65/26', co: '340/day' },
    ];
    return (
        <div data-section="8" className="section-block">
            <div className="section-reveal">
                <SH num={8} tag="Breakeven Analysis" tagColor="coral" title="209 pcs/day Hub Breakeven." highlight="14% Machine Utilisation." />
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CalcBlock label="HUB-LEVEL BREAKEVEN FORMULA" formula="Hub Fixed Costs / Contribution Margin per piece / 26 working days" result="= ₹64,000 / ₹11.80 / 26 = 209 pieces/day" />
                    <CalcBlock label="HUB BREAKEVEN IN PIECES/MONTH" formula="₹64,000 / ₹11.80" result="= 5,424 pieces/month" />
                    <CalcBlock label="MACHINE TIME AT BREAKEVEN" formula="209 pieces / 150 pcs per hour" result="= 1.4 hours of machine time per day" />
                    <CalcBlock label="MACHINE UTILISATION AT BREAKEVEN" formula="1.4 hours / 10 hours available per day x 100" result="= 14% utilisation. Machine runs 10 hrs/day, breakeven needs only 1.4 hrs." />
                </div>
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CalcBlock label="COMPANY-LEVEL BREAKEVEN FORMULA" formula="(Hub Fixed + Company Overhead) / CM per piece / 26 days" result="= (₹64,000 + ₹56,500) / ₹11.80 / 26 = 393 pieces/day" />
                    <CalcBlock label="COMPANY BREAKEVEN IN PIECES/MONTH" formula="₹1,20,500 / ₹11.80" result="= 10,212 pieces/month. Achievable by Month 5-6." />
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Breakeven at Different Blended Rates</h3>
                <div className="table-scroll-wrapper max-w-4xl mx-auto">
                    <table className="financial-table"><thead><tr><th>Blended Rate</th><th>CM (Rate - ₹1.35)</th><th>Hub BE/day</th><th>Company BE/day</th></tr></thead>
                        <tbody>{rates.map((r, i) => (<tr key={i} className={r.rate.includes('Base') ? 'row-highlight' : ''}><td>{r.rate}</td><td>{r.cm}</td><td>{r.hub}</td><td>{r.co}</td></tr>))}</tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export function SectionCapex() {
    const hub1 = [
        { item: 'Industrial Steam Press Machine', amt: '₹4,60,000', spec: '5-foot, commercial grade, 150 pcs/hr capacity, 4 units power/hr, 2-year warranty. Supplier-verified by Murahari at Coimbatore factory.' },
        { item: 'Tata Ace Gold (New)', amt: '₹3,00,000', spec: 'On-road price, diesel, 750kg payload. New vehicle with warranty for Hub 1 reliability.' },
        { item: 'Store Setup', amt: '₹1,50,000', spec: '3-month deposit ₹30K + interior work ₹50K + racks/shelving ₹30K + billing counter ₹15K + signage ₹25K.' },
        { item: 'Launch Marketing', amt: '₹1,00,000', spec: 'Door-to-door materials, society banners, WhatsApp campaign, launch promos, social media setup.' },
        { item: 'Technology Infrastructure', amt: '₹30,000', spec: 'Server 6-month prepaid, domain/SSL, payment gateway setup, SMS credits bulk purchase.' },
        { item: 'Packaging & Supplies', amt: '₹20,000', spec: 'Initial stock: garment covers, hangers, tags, aroma bottles, bags.' },
    ];
    const comparison = [
        { item: 'Machine', h1: '₹4,60,000', h23: '₹4,60,000', saving: '₹0', why: 'No compromise on machine quality. Same supplier, same specs.' },
        { item: 'Van', h1: '₹3,00,000', h23: '₹1,50,000-2,00,000', saving: '₹1,00,000-1,50,000', why: 'Used Tata Ace (2-3 years old). By Hub 2 we know mechanics, know what to inspect. Less breakdown risk with experience.' },
        { item: 'Store Setup', h1: '₹1,50,000', h23: '₹1,50,000', saving: '₹0', why: 'Same requirements: electrical, plumbing, flooring, racks.' },
        { item: 'Marketing', h1: '₹1,00,000', h23: '₹50,000', saving: '₹50,000', why: 'Templates/designs exist. Hub 1 customers refer to new area. Word of mouth pre-seeds expansion. Less cold marketing.' },
        { item: 'Tech', h1: '₹30,000', h23: '₹10,000', saving: '₹20,000', why: 'App already built. Systems set up. Just need one tablet and maybe a printer.' },
        { item: 'Supplies', h1: '₹20,000', h23: '₹20,000', saving: '₹0', why: 'Same initial stock needs.' },
    ];
    return (
        <div data-section="9" className="section-block">
            <div className="section-reveal">
                <SH num={9} tag="Hub 1 CAPEX" tagColor="pink" title="₹10,60,000 Total." highlight="Every Item Supplier-Verified." />
                <div className="table-scroll-wrapper max-w-4xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Item</th><th>Amount</th><th>Specification & Source</th></tr></thead>
                        <tbody>
                            {hub1.map((e, i) => (<tr key={i}><td>{e.item}</td><td className="font-bold">{e.amt}</td><td className="text-[#8A8A8A]">{e.spec}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold">TOTAL HUB 1 CAPEX</td><td className="font-bold text-[#FF3366]">₹10,60,000</td><td></td></tr>
                        </tbody>
                    </table>
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Hub 1 vs Hub 2/3 CAPEX Comparison</h3>
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Item</th><th>Hub 1</th><th>Hub 2/3</th><th>Saving</th><th>Why Cheaper</th></tr></thead>
                        <tbody>
                            {comparison.map((c, i) => (<tr key={i}><td className="font-bold">{c.item}</td><td>{c.h1}</td><td>{c.h23}</td><td className="row-positive font-bold">{c.saving}</td><td className="text-[#8A8A8A]">{c.why}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold">TOTAL</td><td className="font-bold">₹10,60,000</td><td className="font-bold">₹8,90,000</td><td className="font-bold text-[#4CAF50]">₹1,70,000</td><td></td></tr>
                        </tbody>
                    </table>
                </div>
                <CalcBlock label="SAVINGS OVER 2 ADDITIONAL HUBS" formula="₹1,70,000 x 2 hubs" result="= ₹3,40,000 saved. Meaningful when total raise is ₹50L." />
            </div>
        </div>
    );
}

export function SectionHubPL() {
    const months = [
        { m: 'M1', pcs: 150, rate: '12.00', rev: '46,800', opex: '72,750', profit: '-25,950', cum: '-25,950' },
        { m: 'M2', pcs: 200, rate: '12.25', rev: '63,700', opex: '75,000', profit: '-11,300', cum: '-37,250' },
        { m: 'M3', pcs: 260, rate: '12.75', rev: '86,190', opex: '77,700', profit: '+8,490', cum: '-28,760' },
        { m: 'M4', pcs: 310, rate: '13.00', rev: '1,04,780', opex: '79,950', profit: '+24,830', cum: '-3,930' },
        { m: 'M5', pcs: 370, rate: '13.15', rev: '1,26,529', opex: '82,500', profit: '+44,029', cum: '+40,099' },
        { m: 'M6', pcs: 420, rate: '13.30', rev: '1,45,236', opex: '84,200', profit: '+61,036', cum: '+1,01,135' },
        { m: 'M7', pcs: 450, rate: '13.40', rev: '1,56,780', opex: '85,200', profit: '+71,580', cum: '+1,72,715' },
        { m: 'M8', pcs: 480, rate: '13.50', rev: '1,68,480', opex: '86,200', profit: '+82,280', cum: '+2,54,995' },
        { m: 'M9', pcs: 500, rate: '13.50', rev: '1,75,500', opex: '87,000', profit: '+88,500', cum: '+3,43,495' },
        { m: 'M10', pcs: 530, rate: '13.50', rev: '1,86,030', opex: '88,200', profit: '+97,830', cum: '+4,41,325' },
        { m: 'M11', pcs: 550, rate: '13.50', rev: '1,92,885', opex: '89,000', profit: '+1,03,885', cum: '+5,45,210' },
        { m: 'M12', pcs: 570, rate: '13.50', rev: '1,99,914', opex: '89,800', profit: '+1,10,114', cum: '+6,55,324' },
    ];
    return (
        <div data-section="10" className="section-block">
            <div className="section-reveal">
                <SH num={10} tag="Hub-Level P&L" tagColor="coral" title="12-Month Projection." highlight="Hub Profitable Month 3." />
                <div className="neo-card-flat p-3 max-w-3xl mx-auto mb-4">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-1">Revenue Calculation Formula</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A]">Monthly Revenue = Pieces/Day x Blended Rate x 26 working days. Example M1: 150 x ₹12.00 x 26 = ₹46,800</span>
                </div>
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Month</th><th>Pcs/Day</th><th>Blended ₹</th><th>Revenue</th><th>Hub OPEX</th><th>Hub Profit</th><th>Cumulative</th></tr></thead>
                        <tbody>{months.map((r, i) => (<tr key={i} className={r.profit.startsWith('+') ? 'row-positive' : 'row-negative'}><td className="font-bold">{r.m}</td><td>{r.pcs}</td><td>{r.rate}</td><td>₹{r.rev}</td><td>₹{r.opex}</td><td className="font-bold">₹{r.profit}</td><td>₹{r.cum}</td></tr>))}</tbody>
                    </table>
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Profit at Different Volume Levels (Same Machine, No Additional CAPEX)</h3>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CalcBlock label="570 PCS/DAY (STEADY STATE)" formula="(₹11.80 x 570 x 26) - ₹64,000 fixed" result="= ₹1,74,876 - ₹64,000 = ₹1,10,876/month (55% margin)" />
                    <CalcBlock label="1,000 PCS/DAY" formula="(₹11.80 x 1,000 x 26) - ₹64,000 fixed" result="= ₹3,06,800 - ₹64,000 = ₹2,42,800/month" />
                    <CalcBlock label="1,500 PCS/DAY (FULL CAPACITY)" formula="(₹11.80 x 1,500 x 26) - ₹64,000 fixed" result="= ₹4,60,200 - ₹64,000 = ₹3,96,200/month" />
                </div>
            </div>
        </div>
    );
}

export function SectionCompanyPL() {
    const months = [
        { m: 'M1', rev: '46,800', hub: '72,750', co: '56,500', total: '1,29,250', net: '-82,450', cum: '-82,450' },
        { m: 'M2', rev: '63,700', hub: '75,000', co: '56,500', total: '1,31,500', net: '-67,800', cum: '-1,50,250' },
        { m: 'M3', rev: '86,190', hub: '77,700', co: '56,500', total: '1,34,200', net: '-48,010', cum: '-1,98,260' },
        { m: 'M4', rev: '1,04,780', hub: '79,950', co: '56,500', total: '1,36,450', net: '-31,670', cum: '-2,29,930' },
        { m: 'M5', rev: '1,26,529', hub: '82,500', co: '56,500', total: '1,39,000', net: '-12,471', cum: '-2,42,401' },
        { m: 'M6', rev: '1,45,236', hub: '84,200', co: '56,500', total: '1,40,700', net: '+4,536', cum: '-2,37,865' },
        { m: 'M7', rev: '1,56,780', hub: '85,200', co: '56,500', total: '1,41,700', net: '+15,080', cum: '-2,22,785' },
        { m: 'M8', rev: '1,68,480', hub: '86,200', co: '56,500', total: '1,42,700', net: '+25,780', cum: '-1,97,005' },
        { m: 'M9', rev: '1,75,500', hub: '87,000', co: '56,500', total: '1,43,500', net: '+32,000', cum: '-1,65,005' },
        { m: 'M10', rev: '1,86,030', hub: '88,200', co: '56,500', total: '1,44,700', net: '+41,330', cum: '-1,23,675' },
        { m: 'M11', rev: '1,92,885', hub: '89,000', co: '56,500', total: '1,45,500', net: '+47,385', cum: '-76,290' },
        { m: 'M12', rev: '1,99,914', hub: '89,800', co: '56,500', total: '1,46,300', net: '+53,614', cum: '-22,676' },
    ];
    return (
        <div data-section="11" className="section-block">
            <div className="section-reveal">
                <SH num={11} tag="Company-Level P&L" tagColor="pink" title="12-Month Projection." highlight="Company Profitable Month 5-6." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Month</th><th>Revenue</th><th>Hub OPEX</th><th>Co. Overhead</th><th>Total OPEX</th><th>Net Profit</th><th>Cumulative</th></tr></thead>
                        <tbody>{months.map((r, i) => (<tr key={i} className={r.net.startsWith('+') ? 'row-positive' : 'row-negative'}><td className="font-bold">{r.m}</td><td>₹{r.rev}</td><td>₹{r.hub}</td><td>₹{r.co}</td><td>₹{r.total}</td><td className="font-bold">₹{r.net}</td><td>₹{r.cum}</td></tr>))}</tbody>
                    </table>
                </div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CalcBlock label="M12 RUN RATE (ANNUALISED)" formula="₹53,614/month x 12" result="= ₹6,43,368 annualised profit" />
                    <CalcBlock label="PEAK CUMULATIVE LOSS" formula="Maximum negative cumulative at Month 5" result="= ₹2,42,401 (fully recovered by ~Month 12)" />
                    <CalcBlock label="YEAR 1 TOTAL CASH CONSUMED" formula="₹10,60,000 CAPEX + ~₹2,00,000 net operating loss" result="= ₹12,60,000 total (25.2% of ₹50L raise)" />
                </div>
            </div>
        </div>
    );
}

export function SectionCashFlow() {
    const rows = [
        { m: 'Day 0', event: 'Investment received', flow: '+50,00,000', bal: '₹50,00,000' },
        { m: 'M1', event: 'Hub 1 CAPEX (₹10,60,000) + Operations (₹82,450 loss)', flow: '-11,42,450', bal: '₹38,57,550' },
        { m: 'M2', event: 'Operations — ramping volume', flow: '-67,800', bal: '₹37,89,750' },
        { m: 'M3', event: 'Operations — hub turns profitable', flow: '-48,010', bal: '₹37,41,740' },
        { m: 'M4', event: 'Operations — losses shrinking', flow: '-31,670', bal: '₹37,10,070' },
        { m: 'M5', event: 'Peak loss month — smallest operating loss', flow: '-12,471', bal: '₹36,97,599' },
        { m: 'M6', event: 'Company turns profitable', flow: '+4,536', bal: '₹37,02,135' },
        { m: 'M7', event: 'Profits growing month-on-month', flow: '+15,080', bal: '₹37,17,215' },
        { m: 'M8', event: 'Steady growth in volume and rate', flow: '+25,780', bal: '₹37,42,995' },
        { m: 'M9', event: 'Hub 1 reaching maturity', flow: '+32,000', bal: '₹37,74,995' },
        { m: 'M10', event: 'Strong operations, stable team', flow: '+41,330', bal: '₹38,16,325' },
        { m: 'M11', event: 'Building consistent profits', flow: '+47,385', bal: '₹38,63,710' },
        { m: 'M12', event: 'Year 1 complete', flow: '+53,614', bal: '₹39,17,324' },
    ];
    return (
        <div data-section="12" className="section-block">
            <div className="section-reveal">
                <SH num={12} tag="Cash Flow Model" tagColor="coral" title="Bank Balance Tracker." highlight="Never Drops Below ₹37L." />
                <div className="table-scroll-wrapper max-w-5xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Month</th><th>Event</th><th>Net Flow</th><th>Bank Balance</th></tr></thead>
                        <tbody>{rows.map((r, i) => (<tr key={i} className={r.flow.startsWith('+') && i > 0 ? 'row-positive' : i > 0 ? 'row-negative' : ''}><td className="font-bold">{r.m}</td><td>{r.event}</td><td className="font-bold">₹{r.flow}</td><td className="font-bold">{r.bal}</td></tr>))}</tbody>
                    </table>
                </div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CalcBlock label="YEAR 1 END BANK BALANCE" formula="₹50,00,000 - ₹10,60,000 CAPEX - ₹2,42,401 operating losses + ₹2,19,725 profits (M6-M12)" result="= ~₹39,17,324 (76-78% of invested capital preserved)" />
                    <CalcBlock label="LOWEST BANK BALANCE" formula="Occurs at Month 5 after all operating losses before profitability" result="= ₹36,97,599 (never drops below ₹37L)" />
                    <CalcBlock label="CAPITAL PRESERVATION RATE" formula="₹39,17,324 / ₹50,00,000 x 100" result="= 78.3% of capital preserved after Year 1" />
                </div>
            </div>
        </div>
    );
}
