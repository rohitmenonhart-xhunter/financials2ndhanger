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

/* ── SECTION 1: THE ASK ── */
export function SectionAsk() {
    return (
        <div data-section="1" className="section-block">
            <div className="section-reveal">
                <SH num={1} tag="The Ask" tagColor="pink" title="Raising ₹15,00,000." highlight="5% Equity." />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto mb-4">
                    <div className="neo-card-solid-pink p-4 text-center shadow-[4px_4px_0px_#1A1A1A]">
                        <span className="stat-number text-2xl sm:text-3xl text-white">₹15L</span>
                        <span className="font-mono text-[8px] text-white/70 block mt-1">RAISING</span>
                    </div>
                    <div className="neo-card p-4 text-center shadow-[4px_4px_0px_#1A1A1A]">
                        <span className="stat-number text-2xl sm:text-3xl text-[#1A1A1A]">5%</span>
                        <span className="font-mono text-[8px] text-[#8A8A8A] block mt-1">EQUITY</span>
                    </div>
                    <div className="neo-card p-4 text-center shadow-[4px_4px_0px_#1A1A1A]">
                        <span className="stat-number text-2xl sm:text-3xl text-[#1A1A1A]">₹3 Cr</span>
                        <span className="font-mono text-[8px] text-[#8A8A8A] block mt-1">POST-MONEY</span>
                    </div>
                </div>
                <div className="max-w-2xl mx-auto space-y-2">
                    <CB label="USE OF FUNDS" formula="1 hub setup + 12 months runway + contingency buffer" result="Prove the model with one hub, reach profitability, then raise Seed with real data." />
                    <CB label="VALUATION" formula="₹15L / 5% equity" result="= ₹3.00 Cr post-money valuation" />
                    <CB label="PRE-MONEY" formula="Post-money - Investment = ₹3.00 Cr - ₹15L" result="= ₹2.85 Cr pre-money valuation" />
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 2: WHAT WE DO ── */
export function SectionWhatWeDo() {
    return (
        <div data-section="2" className="section-block">
            <div className="section-reveal">
                <SH num={2} tag="What We Do" tagColor="coral" title="Sub-1-Hour Doorstep Ironing." highlight="India's First." />
                <div className="neo-card p-4 max-w-3xl mx-auto mb-4">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-2">The Flow</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block">Customer places order through our app. Freelancer rider on bike picks up clothes from their door. Brings to our hub. Industrial steam press machine presses at 150 pieces per hour — one shirt takes 24 seconds. Same rider delivers back. Express: under 1 hour. Regular: same day.</span>
                    <span className="font-mono text-[9px] text-[#1A1A1A] block mt-3">No van. No store. No walk-in. Just a hub with a machine, two operators, and freelance riders on their own bikes paid per km-based trip pricing.</span>
                </div>
                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Technology — Three Applications Under Development</h3>
                <div className="space-y-3 max-w-3xl mx-auto mb-4">
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">1. Customer App</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Place orders, choose express or regular, live tracking of rider and order status, payment integration, order history, ratings.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">2. Rider App</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Receive dispatch notifications, km-based earnings tracker, navigation, delivery confirmation, weekly earnings dashboard.</span>
                    </div>
                    <div className="neo-card p-3">
                        <span className="font-display text-xs text-[#1A1A1A] block mb-1">3. Hub Management App</span>
                        <span className="font-mono text-[9px] text-[#4A4A4A]">Incoming order queue, express priority flagging, operator workflow, rider dispatch, daily analytics, inventory tracking.</span>
                    </div>
                </div>
                <div className="neo-card-flat bg-[#F5F0E8] p-3 max-w-3xl mx-auto">
                    <span className="font-mono text-[8px] tracking-wider text-[#8A8A8A] block">BUILT IN-HOUSE</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block mt-1">All three built by CEO/CTO through Hitroo (own dev studio). Small team of interns + AI-assisted development. Zero external agency cost.</span>
                </div>
                <div className="neo-card p-3 max-w-3xl mx-auto mt-3">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-1">Cloud Infrastructure: ₹15,000/month</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block">Hosted on auto-scaling cloud (AWS/GCP). Real-time GPS tracking for all active riders, push notifications, payment processing, Maps API for routing. Infrastructure scales automatically — 10 orders or 500 orders, servers handle both. At low volume: ₹8-10K. At peak: ₹18-20K. Budgeted at ₹15K working average.</span>
                    <div className="table-scroll-wrapper mt-2">
                        <table className="financial-table"><thead><tr><th>Component</th><th>Cost Range</th></tr></thead>
                            <tbody>
                                <tr><td>Compute instances</td><td>₹4-5K</td></tr>
                                <tr><td>Managed database</td><td>₹2-3K</td></tr>
                                <tr><td>Maps/location API for rider tracking</td><td>₹2-4K</td></tr>
                                <tr><td>SMS/OTP verification</td><td>₹1-2K</td></tr>
                                <tr><td>Push notifications + storage + CDN + monitoring</td><td>₹2-3K</td></tr>
                                <tr className="row-highlight"><td className="font-bold">Conservative Average</td><td className="font-bold">₹15,000</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 3: PRICING ── */
export function SectionPricing() {
    const prices = [
        { service: 'Express', price: '₹30/piece', delivery: 'Under 1 hour' },
        { service: 'Regular', price: '₹15/piece', delivery: 'Same day' },
        { service: 'Express Saree/Silk', price: '₹75/piece', delivery: 'Under 1 hour' },
        { service: 'Regular Saree/Silk', price: '₹50/piece', delivery: 'Same day' },
        { service: 'Aroma add-on', price: '₹5/piece', delivery: 'Optional' },
    ];
    return (
        <div data-section="3" className="section-block">
            <div className="section-reveal">
                <SH num={3} tag="Pricing" tagColor="pink" title="₹15 Regular. ₹30 Express." highlight="Sub-1-Hour Delivery." />
                <div className="table-scroll-wrapper max-w-3xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Service</th><th>Price</th><th>Delivery Time</th></tr></thead>
                        <tbody>{prices.map((p, i) => (<tr key={i}><td className="font-bold">{p.service}</td><td className="font-bold">{p.price}</td><td>{p.delivery}</td></tr>))}</tbody>
                    </table>
                </div>
                <div className="neo-card-flat p-3 max-w-3xl mx-auto mb-3">
                    <span className="font-mono text-[9px] text-[#4A4A4A]">Max 8-10 pieces per order. All deliveries by bike. No minimum order — pricing naturally pushes customers towards 3+ pieces.</span>
                </div>
                <div className="neo-card p-4 max-w-3xl mx-auto">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-2">Why These Prices Work</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block">Dhobi charges ₹10 with coal iron, burn risk, 2-day wait, zero accountability. UClean charges ₹40-60 with store walk-in. We are in between — better than dhobi, faster than both, cheaper than organised players. ₹15 for same-day machine-pressed doorstep delivery is a category that does not exist today. ₹30 for under-1-hour delivery has no competition at all.</span>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 4: BLENDED RATE ── */
export function SectionBlendedRate() {
    const mix = [
        { service: 'Regular ₹15', price: '₹15', share: '60%', contributes: '₹9.00' },
        { service: 'Express ₹30', price: '₹30', share: '28%', contributes: '₹8.40' },
        { service: 'Regular Saree ₹50', price: '₹50', share: '7%', contributes: '₹3.50' },
        { service: 'Express Saree ₹75', price: '₹75', share: '5%', contributes: '₹3.75' },
    ];
    return (
        <div data-section="4" className="section-block">
            <div className="section-reveal">
                <SH num={4} tag="Blended Rate" tagColor="coral" title="Weighted Average:" highlight="~₹25 Per Piece." />
                <div className="neo-card-flat p-3 max-w-3xl mx-auto mb-4">
                    <span className="font-mono text-[9px] text-[#4A4A4A]">Not every order is ₹15. Not every order is ₹30. Mix of services gives us a weighted average:</span>
                </div>
                <div className="table-scroll-wrapper max-w-3xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Service</th><th>Price</th><th>Share of Volume</th><th>Contributes</th></tr></thead>
                        <tbody>
                            {mix.map((m, i) => (<tr key={i}><td className="font-bold">{m.service}</td><td>{m.price}</td><td>{m.share}</td><td className="font-bold">{m.contributes}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold">TOTAL</td><td></td><td>100%</td><td className="font-bold text-[#FF3366]">~₹25.00</td></tr>
                        </tbody>
                    </table>
                </div>
                <div className="max-w-2xl mx-auto">
                    <CB label="UPSIDE" formula="Express could be 30-35% during morning/evening rush. Aroma add-on contributes another ₹0.50-0.75." result="Actual blended could be ₹26-27. We model at ₹25." />
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 5: HUB SETUP ── */
export function SectionHubSetup() {
    const items = [
        { item: 'Machine (industrial steam press, 150 pcs/hr, Coimbatore factory)', cost: '₹4,60,000' },
        { item: 'Hub setup (electrical, flooring, racks, plumbing, work tables)', cost: '₹1,50,000' },
        { item: 'Marketing (launch campaign, pamphlets, banners, demo days)', cost: '₹1,00,000' },
        { item: 'Tech devices + initial supplies + rider garment bags', cost: '₹60,000' },
    ];
    return (
        <div data-section="5" className="section-block">
            <div className="section-reveal">
                <SH num={5} tag="Hub Setup" tagColor="pink" title="One-Time Cost:" highlight="₹7.7 Lakhs." />
                <div className="table-scroll-wrapper max-w-3xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Item</th><th>Cost</th></tr></thead>
                        <tbody>
                            {items.map((it, i) => (<tr key={i}><td>{it.item}</td><td className="font-bold">{it.cost}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold">TOTAL HUB CAPEX</td><td className="font-bold text-[#FF3366]">₹7,70,000</td></tr>
                        </tbody>
                    </table>
                </div>
                <div className="neo-card-flat bg-[#F5F0E8] p-3 max-w-3xl mx-auto">
                    <span className="font-mono text-[9px] text-[#1A1A1A] block">No van. No vehicle purchase. Riders use their own bikes. This alone saves ₹3L compared to traditional delivery models.</span>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 6: MONTHLY RUNNING COST ── */
export function SectionRunningCost() {
    const fixed = [
        { item: 'Rent (dark hub, interior road, 300 sq ft)', cost: '₹10,000' },
        { item: 'Two operators (₹12K each)', cost: '₹24,000' },
        { item: 'Staff benefits + internet + CCTV + maintenance + marketing + misc', cost: '₹7,500' },
    ];
    const overhead = [
        { item: 'Rohit (CEO/CTO)', cost: '₹20,000' },
        { item: 'Murahari (Operations)', cost: '₹15,000' },
        { item: 'Vibhav (Growth)', cost: '₹15,000' },
        { item: 'Cloud infrastructure (auto-scaling)', cost: '₹15,000' },
        { item: 'CA/Accounting', cost: '₹2,500' },
        { item: 'Licenses/registrations', cost: '₹1,000' },
    ];
    return (
        <div data-section="6" className="section-block">
            <div className="section-reveal">
                <SH num={6} tag="Monthly Running Cost" tagColor="coral" title="Fixed ₹41,500. Variable ~₹5.20/pc." highlight="Overhead ₹68,500." />

                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Hub Fixed Costs: ₹41,500/month</h3>
                <div className="table-scroll-wrapper max-w-3xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Item</th><th>Monthly Cost</th></tr></thead>
                        <tbody>
                            {fixed.map((f, i) => (<tr key={i}><td>{f.item}</td><td className="font-bold">{f.cost}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold">TOTAL HUB FIXED</td><td className="font-bold text-[#FF3366]">₹41,500</td></tr>
                        </tbody>
                    </table>
                </div>
                <div className="neo-card-flat p-3 max-w-3xl mx-auto mb-4">
                    <span className="font-mono text-[9px] text-[#4A4A4A]">This is everything we pay even if we do zero orders in a month.</span>
                </div>

                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Variable Cost: ~₹5.20 Per Piece</h3>
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CB label="RIDER COST" formula="Freelancer rider: ~₹4.00/piece (km-based pricing, ₹8-15 per trip based on distance, max ₹15 cap)" result="~₹4.00 per piece. Only exists when an order exists. No orders = no rider payments." />
                    <CB label="OTHER VARIABLE" formula="Electricity + water + packaging + consumables + damage reserve" result="~₹1.20 per piece" />
                    <CB label="TOTAL VARIABLE" formula="₹4.00 + ₹1.20" result="= ₹5.20 per piece" />
                </div>

                <h3 className="font-display text-sm text-center text-[#1A1A1A] mb-3">Company Overhead: ₹68,500/month</h3>
                <div className="table-scroll-wrapper max-w-3xl mx-auto">
                    <table className="financial-table"><thead><tr><th>Item</th><th>Monthly Cost</th></tr></thead>
                        <tbody>
                            {overhead.map((o, i) => (<tr key={i}><td>{o.item}</td><td className="font-bold">{o.cost}</td></tr>))}
                            <tr className="row-highlight"><td className="font-bold">TOTAL COMPANY OVERHEAD</td><td className="font-bold text-[#FF3366]">₹68,500</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 7: CONTRIBUTION MARGIN ── */
export function SectionContributionMargin() {
    return (
        <div data-section="7" className="section-block">
            <div className="section-reveal">
                <SH num={7} tag="Contribution Margin" tagColor="pink" title="₹19.80 Per Piece." highlight="79% Margin." />
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CB label="REVENUE PER PIECE (BLENDED)" formula="Weighted average across Express, Regular, Saree, Aroma" result="= ₹25.00" />
                    <CB label="VARIABLE COST PER PIECE" formula="Rider ₹4.00 + Electricity/water/packaging/consumables/damage ₹1.20" result="= ₹5.20" />
                    <CB label="CONTRIBUTION PER PIECE" formula="₹25.00 - ₹5.20" result="= ₹19.80" />
                    <CB label="CONTRIBUTION MARGIN %" formula="₹19.80 / ₹25.00" result="= 79.2%" />
                </div>
                <div className="neo-card p-4 max-w-3xl mx-auto mb-3">
                    <span className="font-display text-xs text-[#1A1A1A] block mb-2">What This Means</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block">Out of every ₹100 earned, ₹79 goes towards paying rent, operators, and eventually profit. Only ₹21 is consumed by the delivery and pressing of that specific piece. This number does not change with volume. Whether we do 80 pieces or 800 pieces per day, each piece contributes ₹19.80. That is what makes this scalable.</span>
                </div>
                <div className="neo-card-flat bg-[#F5F0E8] p-3 max-w-3xl mx-auto">
                    <span className="font-mono text-[8px] tracking-wider text-[#8A8A8A] block">STRESS TEST</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block mt-1">Even if real variable costs turn out to be ₹7-8 per piece, contribution margin is still 68-72%. The model works across a wide range.</span>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 8: BREAKEVEN ── */
export function SectionBreakeven() {
    return (
        <div data-section="8" className="section-block">
            <div className="section-reveal">
                <SH num={8} tag="Breakeven" tagColor="coral" title="Hub: 81 Pieces/Day." highlight="Company: 214 Pieces/Day." />
                <div className="max-w-2xl mx-auto space-y-2 mb-4">
                    <CB label="HUB BREAKEVEN" formula="Hub fixed costs / Contribution per piece = ₹41,500 / ₹19.80" result="= 2,096 pieces/month = 81 pieces per day (26 working days)" />
                    <CB label="WHAT IS 81 PIECES" formula="~14 orders. ~40 households. In an area with 50,000+ households." result="0.08% of the addressable neighbourhood." />
                    <CB label="COMPANY BREAKEVEN" formula="(Hub fixed ₹41,500 + Overhead ₹68,500) / ₹19.80 = ₹1,10,000 / ₹19.80" result="= 5,556 pieces/month = 214 pieces per day" />
                    <CB label="WHAT IS 214 PIECES" formula="~36 orders. ~107 households. Under 0.2% of the area." result="Achievable by Month 3 in the projection." />
                </div>
                <div className="neo-card-flat bg-[#F5F0E8] p-3 max-w-3xl mx-auto">
                    <span className="font-mono text-[8px] tracking-wider text-[#8A8A8A] block">STRESS TEST</span>
                    <span className="font-mono text-[9px] text-[#4A4A4A] block mt-1">Even if costs are 30% higher than projected, company breakeven moves to ~275 pieces per day. Still achievable by Month 4.</span>
                </div>
            </div>
        </div>
    );
}

/* ── SECTION 9: 12-MONTH PROJECTION ── */
export function SectionProjection() {
    const months = [
        { m: '1', pcs: '80', rev: '₹52,000', cost: '₹1,21,000', pl: '-₹69,000' },
        { m: '2', pcs: '150', rev: '₹97,500', cost: '₹1,30,000', pl: '-₹32,500' },
        { m: '3', pcs: '220', rev: '₹1,43,000', cost: '₹1,40,000', pl: '+₹3,000' },
        { m: '4', pcs: '300', rev: '₹1,95,000', cost: '₹1,51,000', pl: '+₹44,000' },
        { m: '6', pcs: '450', rev: '₹2,92,500', cost: '₹1,70,000', pl: '+₹1,22,500' },
        { m: '9', pcs: '600', rev: '₹3,90,000', cost: '₹1,91,000', pl: '+₹1,99,000' },
        { m: '12', pcs: '700', rev: '₹4,55,000', cost: '₹2,05,000', pl: '+₹2,50,000' },
    ];
    return (
        <div data-section="9" className="section-block">
            <div className="section-reveal">
                <SH num={9} tag="12-Month Projection" tagColor="pink" title="Month 3 Profitable." highlight="Month 12: ₹2.5L/Month Profit." />
                <div className="table-scroll-wrapper max-w-4xl mx-auto mb-4">
                    <table className="financial-table"><thead><tr><th>Month</th><th>Pieces/Day</th><th>Monthly Revenue</th><th>Monthly Cost</th><th>Profit/Loss</th></tr></thead>
                        <tbody>{months.map((m, i) => (
                            <tr key={i} className={m.pl.startsWith('+') ? 'row-positive' : 'row-negative'}>
                                <td className="font-bold">{m.m}</td><td>{m.pcs}</td><td>{m.rev}</td><td>{m.cost}</td><td className="font-bold">{m.pl}</td>
                            </tr>
                        ))}</tbody>
                    </table>
                </div>
                <div className="neo-card-flat p-3 max-w-xl mx-auto text-center">
                    <span className="font-display text-sm text-[#FF3366]">Company profitable by Month 3.</span>
                </div>
            </div>
        </div>
    );
}
