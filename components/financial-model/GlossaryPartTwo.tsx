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

function Term({ name, definition, calc }: { name: string; definition: string; calc?: string }) {
    return (
        <div className="neo-card p-3 mb-3">
            <span className="font-display text-xs text-[#1A1A1A] block mb-1">{name}</span>
            <span className="font-mono text-[9px] text-[#4A4A4A] block">{definition}</span>
            {calc && <div className="neo-card-flat bg-[#F5F0E8] p-2 mt-2"><span className="font-mono text-[9px] text-[#1A1A1A] block">{calc}</span></div>}
        </div>
    );
}

export function SectionGrowthMetrics() {
    return (
        <div data-section="28" className="section-block">
            <div className="section-reveal">
                <SH num={28} tag="Growth & Efficiency" tagColor="pink" title="Burn, Runway, Breakeven, Leverage." highlight="Operational Health Metrics." />
                <div className="max-w-3xl mx-auto">
                    <Term name="Burn Rate" definition="How much cash the business is LOSING per month. After Month 6, burn rate is zero because the company is cash-flow positive." calc="Month 1: Revenue ₹51K - Total costs ₹138K = -₹87K burn. Month 3: Revenue ₹89K - Costs ₹97K = -₹8K burn. Month 6: Revenue ₹144K - Costs ₹140K = +₹4K (no burn — profitable)." />
                    <Term name="Runway" definition="How many months the company can survive at current burn rate before running out of cash." calc="Month 1: ₹38.5L in bank / ₹87K burn = 44 months runway. Worst case (perpetual ₹55K loss): ₹35L / ₹55K = 63 months = 5+ years. 'Even worst case, we have 5+ years of runway. We do not die.'" />
                    <Term name="Breakeven" definition="The point where revenue = total costs. Zero profit, zero loss. The formula: Breakeven volume = Total fixed costs / Contribution margin per piece." calc="Hub breakeven: ₹64,000 / ₹11.80 / 26 = 209 pcs/day. Company: (₹64,000 + ₹56,500) / ₹11.80 / 26 = 393 pcs/day. Quick recalc example: if rent becomes ₹15K, hub fixed = ₹69K. ₹69,000 / ₹11.80 / 26 = 225 pcs/day." />
                    <Term name="Unit Economics" definition="Does ONE unit of business make money? Measured at three levels: per piece, per hub, per customer. All three levels are positive for 2nd Hanger. That is rare — most startups have positive unit economics at one level but not all three." calc="Per piece: ₹13.15 revenue, ₹1.35 variable, ₹11.80 contribution. Per hub: ₹81,500 OPEX, breakeven at 209/day, profitable above that. Per customer: ₹400 CAC, ₹15,792 LTV. All three positive." />
                    <Term name="Utilisation Rate" definition="How much of total capacity is actually being used. Shows headroom for growth with zero additional CAPEX." calc="Machine capacity: 1,500 pcs/day. At 570/day: 570 / 1,500 = 38% utilisation. At breakeven 209: 14% utilisation. Same CAPEX can deliver 3x more revenue." />
                    <Term name="Operating Leverage" definition="How much profit grows relative to revenue growth. High fixed cost + low variable cost = high operating leverage. When revenue grows 25%, profit grows 50%+ because fixed costs do not move." calc="400 to 500 pcs/day (25% revenue increase): Revenue up ₹34K. Variable cost up ₹3.5K. Fixed costs: unchanged. Profit up ~₹30.5K. Profit grew much faster than revenue." />
                    <Term name="Economies of Scale" definition="Cost per unit decreases as volume increases. Works at both hub level (more pieces, lower cost each) and company level (more hubs, lower overhead each)." calc="At 209/day: total cost per piece = ₹13.15 (breakeven). At 570/day: ₹9.54. At 1,500/day: ₹4.61. Same service, same quality, cost per piece drops 65% from breakeven to full capacity." />
                    <Term name="Cohort Analysis" definition="Tracking a GROUP of customers who joined in the same month. Shows when and why customers leave. Extremely valuable data — must track from Day 1." calc="Example: January cohort 30 customers. February: 25 active (83% retention). March: 20 active (67% retention). This shows the dropout curve and when intervention is needed." />
                </div>
            </div>
        </div>
    );
}

export function SectionInvestmentTerms() {
    return (
        <div data-section="29" className="section-block">
            <div className="section-reveal">
                <SH num={29} tag="Investment Terms" tagColor="coral" title="Fundraising Stages & Deal Terms." highlight="From Pre-Seed to IPO." />
                <div className="max-w-3xl mx-auto">
                    <Term name="Pre-Seed / Seed / Series A / B / C" definition="Stages of fundraising. Pre-seed: first money, idea + small team + maybe pilot, ₹25L-1 Cr. Seed: business works at small scale, need money to grow, ₹2-10 Cr. Series A: model proven in multiple locations, ₹15-50 Cr. Series B: scaling nationally, ₹50-200 Cr. Series C: market dominance, ₹200 Cr+." calc="2nd Hanger is at Pre-Seed. Seed target: M12-18. Series A target: M24-36." />
                    <Term name="Angel Investor vs VC vs PE" definition="Angel: individual person investing own money, usually ₹5-50L. VC: professional investment firm managing other people's money, ₹5 Cr+. PE: similar to VC but usually more mature companies. Aditya is an angel investor using personal wealth." calc="VCs enter at Seed and Series A. PE background (like Aditya's 16 years at ICICI) means thinking in returns and risk-adjusted metrics." />
                    <Term name="Term Sheet" definition="A document outlining basic terms of investment. Not legally binding but sets the framework. Includes: amount, equity percentage, valuation, board seats, special rights. After a positive meeting, next step is the term sheet." calc="If a term sheet is offered: 'Thank you sir, let me review this with my co-founders and we will revert in 48 hours.' Never sign same day." />
                    <Term name="Due Diligence" definition="After term sheet, investor verifies everything claimed. Checks financials, legal documents, company registration, IP ownership, team backgrounds, customer references. Have ready: company registration, GST registration, co-founder agreement, cap table, bank statements, pilot customer contacts." calc="Speed shows seriousness. If diligence documents are requested, hand them over same day." />
                    <Term name="Convertible Note" definition="Sometimes investors do not set a valuation. They give money as a 'loan' that converts to equity at the next round's valuation, usually at a 15-20% discount. 2nd Hanger is offering direct equity at ₹4.17 Cr, not a convertible note." calc="Example: ₹50L as convertible note. At Seed valuation ₹20 Cr, converts at 20% discount = ₹16 Cr effective valuation. Gets ₹50L / ₹16 Cr = 3.1% equity." />
                    <Term name="SAFE (Simple Agreement for Future Equity)" definition="Similar to convertible note but simpler. No interest, no maturity date. Just money now, equity later at a discount. Common in Silicon Valley, less common in India. Some Indian angels use it." calc="Know the term in case the investor proposes it as an alternative structure." />
                    <Term name="Board Seat" definition="A position on the company's board of directors. At pre-seed with ₹50L, a board seat is unusual. An advisory role or observer seat is more appropriate." calc="If asked: 'We would welcome your guidance as an advisor. Formal board seat we can discuss at Seed when governance structure formalises.'" />
                    <Term name="Liquidation Preference" definition="If the company shuts down or sells, investor gets money back FIRST before founders. 1x is standard and fair. Push back on anything above 1x." calc="1x: investor gets ₹50L back first, remaining distributed per equity %. 2x: investor gets ₹1 Cr back first (aggressive, avoid)." />
                    <Term name="Anti-Dilution" definition="Protection for investor if the next round is at a LOWER valuation (down round). Gives pre-seed investor extra shares to compensate. Unlikely to come up at first meeting." calc="Example: pre-seed at ₹4.17 Cr, seed at ₹3 Cr (down round). Anti-dilution clause would adjust pre-seed investor shares upward." />
                    <Term name="Vesting" definition="Founders earn equity over time, not all at once. Standard: 4-year vesting with 1-year cliff. If a co-founder leaves after 6 months, they do not keep full equity. After 1 year (cliff), 25% of equity vests, then monthly after that." calc="If asked about vesting: 'All three founders are on 4-year vesting with 1-year cliff.' Set this up before Seed if not already done." />
                    <Term name="ROI (Return on Investment)" definition="How much the investor makes relative to what they put in." calc="₹50L invested. Worth ₹2.5 Cr at Seed: ROI = (₹2.5 Cr - ₹50L) / ₹50L = 4x or 400% ROI." />
                    <Term name="IRR (Internal Rate of Return)" definition="Annualised return. Same multiple in shorter time = higher IRR. PE investors like Aditya think in IRR. Quick path to Seed (12-18 months) means high IRR." calc="₹50L to ₹2.5 Cr in 18 months: IRR approximately 150%+. ₹50L to ₹2.5 Cr in 5 years: IRR approximately 38%. Higher IRR = better use of capital." />
                </div>
            </div>
        </div>
    );
}

export function SectionOperationalTerms() {
    return (
        <div data-section="30" className="section-block">
            <div className="section-reveal">
                <SH num={30} tag="Operational Terms" tagColor="pink" title="Geofencing, Dark Hub, SLA, NPS." highlight="How Operations Work." />
                <div className="max-w-3xl mx-auto">
                    <Term name="Geofencing" definition="Virtual boundary around the service area. Customer inside 3-5 km of hub can order. Outside — waitlist. Enforced through the app using GPS location. Keeps delivery routes efficient and last mile costs controlled." />
                    <Term name="Dark Hub / Dark Store" definition="A hub that is NOT a customer-facing store. No signboard, no walk-in customers. Just an operational space: machine, sorting area, van parking. Low rent because main road visibility is not needed." calc="Dark hub rent: ₹10,000/month. Retail storefront rent (UClean model): ₹30,000-50,000/month. 66-80% rent savings." />
                    <Term name="Last Mile Delivery" definition="The final step — getting pressed clothes from hub to customer's door. The van handles this. In logistics, last mile is always the most expensive part. The 3-5 km geofence keeps last mile costs controlled at ₹7,000/month fuel." />
                    <Term name="SLA (Service Level Agreement)" definition="The promise to the customer. 2nd Hanger SLA: Before 2 PM pickup = same evening delivery. After 2 PM = next evening. Breaking SLA consistently leads to churn. Maintaining SLA = maintaining retention." />
                    <Term name="NPS (Net Promoter Score)" definition="'On a scale of 0-10, how likely are you to recommend 2nd Hanger to a friend?' 9-10 = Promoters, 7-8 = Passive, 0-6 = Detractors. NPS = % Promoters - % Detractors." calc="No data yet. Start asking after 50+ customers. NPS above 50 is excellent. Above 70 is world-class. WhatsApp referral behaviour suggests high NPS potential." />
                    <Term name="DAU / MAU (Daily/Monthly Active Users)" definition="DAU: how many households placed an order today. MAU: how many households ordered at least once this month." calc="At steady state: MAU = 285 households. DAU = ~95 (not everyone orders every day)." />
                </div>
            </div>
        </div>
    );
}

export function SectionInvestorQA() {
    const qas = [
        { q: '"What is your top line?"', a: '₹1,94,883/month at steady state. ₹23.4L annually per hub.' },
        { q: '"What is your bottom line?"', a: '₹53,614/month at steady state per hub.' },
        { q: '"What are your fixed costs?"', a: 'Hub ₹64,000 + Company ₹56,500 = ₹1,20,500 total.' },
        { q: '"What is your variable?"', a: '₹1.35 per piece. ₹20,007/month at 570 pcs/day.' },
        { q: '"Show me the unit economics"', a: '₹13.15 in, ₹1.35 out, ₹11.80 contribution. 89.7%.' },
        { q: '"What is your ask?"', a: '₹50 Lakhs for 12% equity.' },
        { q: '"What is the use of funds?"', a: '₹10.6L Hub 1, ₹8.9L Hub 2, ₹8.9L Hub 3, ₹2.4L operating losses, ₹10L buffer, ₹9.2L speed reserve.' },
        { q: '"When do you break even?"', a: 'Hub: Month 3 at 209/day. Company: Month 5-6 at 393/day.' },
        { q: '"What is your runway?"', a: '44+ months from Day 1. 5+ years in worst case.' },
        { q: '"What is your path to profitability?"', a: 'Already in the model. Month 6 company-level profitable.' },
        { q: '"What is your gross margin?"', a: '89.7%.' },
        { q: '"What is your net margin?"', a: '27.5% at steady state. Improves with volume because fixed costs spread thinner.' },
        { q: '"What is your EBITDA?"', a: 'About ₹60,600/month. EBITDA margin around 31% at steady state. Improves significantly with each additional hub because company overhead stays flat.' },
        { q: '"What is your exit?"', a: 'We are building for scale, not for exit. But for liquidity: secondary sale at Series B/C, or strategic acquisition by Reliance Retail, Swiggy, or Urban Company building a services super-app. Or IPO at ₹5,000 Cr+ valuation in Year 7-8.' },
        { q: '"Why not used van for Hub 1 also?"', a: 'Hub 1 is our proof of concept. If the van breaks down in Week 2, we lose customers we cannot afford to lose. A new Tata Ace with warranty gives zero mechanical risk for the first year. By Hub 2, we know a mechanic, we know what to inspect, and a 1-week van breakdown does not kill us because Hub 1 is already stable.' },
        { q: '"Will Hub 4, 5, 6 also be ₹8.9L?"', a: '₹8.9L or less. By Hub 4-5, we may negotiate machine bulk pricing — buying 3-5 machines at once instead of 1. Could bring machine cost from ₹4.6L to ₹4-4.2L. At franchise stage, the franchisee pays the entire CAPEX. Our cost drops to zero.' },
    ];
    return (
        <div data-section="31" className="section-block">
            <div className="section-reveal">
                <SH num={31} tag="Investor Q&A" tagColor="coral" title="Ready Answers." highlight="Every Question Anticipated." />
                <div className="max-w-3xl mx-auto">
                    {qas.map((qa, i) => (
                        <div key={i} className="neo-card p-3 mb-3">
                            <span className="font-display text-xs text-[#1A1A1A] block mb-1">{qa.q}</span>
                            <span className="font-mono text-[9px] text-[#4A4A4A] block">{qa.a}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
