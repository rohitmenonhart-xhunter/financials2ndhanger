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

export function SectionMarginTerms() {
    return (
        <div data-section="24" className="section-block">
            <div className="section-reveal">
                <SH num={24} tag="Margin Terms" tagColor="pink" title="Gross, Net, Operating, EBITDA." highlight="Your Numbers for Each." />
                <div className="max-w-3xl mx-auto">
                    <Term name="Gross Margin" definition="Revenue minus DIRECT costs of delivering the service. No overheads, no salaries, no rent. Just the cost to iron one piece. In our case, gross margin and contribution margin are the same because variable costs ARE direct costs." calc="Gross Profit = ₹13.15 - ₹1.35 = ₹11.80 per piece. Gross Margin % = ₹11.80 / ₹13.15 = 89.7%. If asked: 'Our gross margin is 89.7%.'" />
                    <Term name="Net Margin" definition="Revenue minus ALL costs. Variable + fixed + overhead. Everything. What is actually left after every expense is paid. Net margin changes with volume because fixed costs spread thinner at higher volumes." calc="At 570 pcs/day, 14,820 pcs/month: Revenue ₹1,94,883. Total costs: Variable ₹20,007 + Hub Fixed ₹64,000 + Company Overhead ₹56,500 = ₹1,40,507. Net Profit = ₹54,376. Net Margin = 27.5%. At 209/day: 0% (breakeven). At 400/day: ~18%. At 1,000/day: ~45%. At 1,500/day: ~55%." />
                    <Term name="Operating Margin (EBIT Margin)" definition="Revenue minus operating costs, BEFORE interest and taxes. Since there is no debt and no significant tax at this stage, operating margin is effectively equal to net margin." calc="Operating Margin = ~27.5%. No debt means operating and net margin are the same right now." />
                    <Term name="EBITDA" definition="Earnings Before Interest, Tax, Depreciation and Amortisation. The investor's preferred metric. It shows how much cash the business generates before accounting adjustments." calc="Net profit: ₹53,614. Add back depreciation: Machine ₹4.6L over 10 years = ₹3,833/month + Van ₹3L over 8 years = ₹3,125/month = ₹6,958/month. EBITDA = ₹53,614 + ₹6,958 = ₹60,572/month. EBITDA Margin = ₹60,572 / ₹1,94,883 = 31%. Improves with each hub because company overhead stays flat." />
                    <Term name="Contribution Margin" definition="Revenue per piece minus variable cost per piece. What each piece CONTRIBUTES to paying fixed costs. This number never changes with volume. Always ₹11.80. Always 89.7%." calc="₹13.15 - ₹1.35 = ₹11.80 per piece. Contribution Margin % = 89.7%." />
                </div>
            </div>
        </div>
    );
}

export function SectionValuationTerms() {
    return (
        <div data-section="25" className="section-block">
            <div className="section-reveal">
                <SH num={25} tag="Valuation Terms" tagColor="coral" title="Pre-Money, Post-Money, Equity." highlight="How Valuations Work." />
                <div className="max-w-3xl mx-auto">
                    <Term name="Pre-Money Valuation" definition="What the company is worth BEFORE the investor's money comes in. This is what the investor is saying the team, idea, and pilot are worth." calc="Post-money - Investment = Pre-money. ₹4.17 Cr - ₹50L = ₹3.67 Cr pre-money valuation." />
                    <Term name="Post-Money Valuation" definition="What the company is worth AFTER the money comes in. Calculated directly from the investment terms." calc="Investment / Equity % = Post-money. ₹50L / 12% = ₹4,16,66,667 = ₹4.17 Cr post-money." />
                    <Term name="Equity" definition="Ownership percentage. Before investment: Rohit 50%, Murahari 25%, Vibhav 25%. After ₹50L for 12%, everyone gets diluted by (100% - 12%) = 88%." calc="Rohit: 50% x 0.88 = 44%. Murahari: 25% x 0.88 = 22%. Vibhav: 25% x 0.88 = 22%. Investor: 12%. Total: 100%." />
                    <Term name="Dilution" definition="How much ownership percentage shrinks when new investors come in. Percentage goes down but value goes up. That is good dilution." calc="Pre-seed: Rohit 50% to 44% (6% dilution). But 44% of ₹4.17 Cr = ₹1.83 Cr. After Seed (₹3 Cr for 15%): 44% x 0.85 = 37.4% of ₹20 Cr = ₹7.48 Cr. After Series A (₹15 Cr for 18%): 37.4% x 0.82 = 30.7% of ₹83 Cr = ₹25.5 Cr. Pattern: started at 50% of ₹0, now 30.7% of ₹83 Cr." />
                    <Term name="Cap Table (Capitalisation Table)" definition="A spreadsheet showing who owns what percentage at each stage. Investor gets diluted in later rounds too. That is normal." calc="Post Pre-Seed: Rohit 44%, Murahari 22%, Vibhav 22%, Investor 12%. Post Seed (15%): Rohit 37.4%, Murahari 18.7%, Vibhav 18.7%, Pre-Seed 10.2%, Seed 15%. Post Series A (18%): Rohit 30.7%, Murahari 15.3%, Vibhav 15.3%, Pre-Seed 8.4%, Seed 12.3%, Series A 18%." />
                    <Term name="Valuation Multiple" definition="How investors arrive at valuation. Revenue multiple: Valuation = Annual Revenue x Multiple. At Seed: ₹70L revenue x 20-30x = ₹14-21 Cr. At pre-seed, valuation is mostly negotiation. ₹4.17 Cr post-money is reasonable for a company with a working pilot, strong unit economics, and clear path to ₹70L revenue." calc="EBITDA multiple used more at Series B+. At pre-seed the formula is: how much capital needed, what percentage willing to give, does the investor agree." />
                </div>
            </div>
        </div>
    );
}

export function SectionCustomerMetrics() {
    return (
        <div data-section="26" className="section-block">
            <div className="section-reveal">
                <SH num={26} tag="Customer Metrics" tagColor="pink" title="LTV, CAC, Churn, ARPU, MRR." highlight="Every Customer Number." />
                <div className="max-w-3xl mx-auto">
                    <Term name="LTV (Lifetime Value)" definition="Total revenue from one customer over their entire relationship with the business." calc="Monthly revenue per household: ₹658 (50 pcs x ₹13.15). Average customer lifespan: 24 months. LTV = ₹658 x 24 = ₹15,792." />
                    <Term name="CAC (Customer Acquisition Cost)" definition="Total money spent to get one paying customer. Calculated by dividing total marketing spend by customers acquired." calc="Vibhav salary (marketing): ₹15,000/month. Other marketing: ₹3,500/month. Total: ~₹18,500/month. New customers per month: ~40-50. CAC = ₹18,500 / 46 = ~₹400. Door-to-door acquisition, not digital ads." />
                    <Term name="LTV:CAC Ratio" definition="Is the customer worth more than what was spent to acquire them. Benchmark: 3x is healthy. 5x is great. 39.5x is exceptional because acquisition uses door-to-door, not paid ads." calc="₹15,792 / ₹400 = 39.5x." />
                    <Term name="Payback Period" definition="How long until the CAC investment is recovered from that customer's revenue." calc="CAC: ₹400. Monthly contribution per customer: ₹658 x 89.7% = ₹590. Payback = ₹400 / ₹590 = 0.68 months = approximately 20 days. Most SaaS companies take 12-18 months." />
                    <Term name="Churn Rate" definition="Percentage of customers who stop using the service per month. No real data yet. Assumption: 4-5% monthly churn, meaning average customer stays 20-24 months." calc="Monthly Churn = ~4%. Annual Churn = ~40% (some leave, new ones join). Retention Rate = 96% per month. Real churn data available after 3-4 months of operation." />
                    <Term name="ARPU (Average Revenue Per User)" definition="Average monthly revenue per customer." calc="50 pieces x ₹13.15 = ₹658/month ARPU." />
                    <Term name="MRR (Monthly Recurring Revenue)" definition="Total predictable monthly revenue from all customers. Not exactly 'recurring' like SaaS subscription, but ironing is habitual. Families iron every week. Effectively recurring." calc="At steady state: 285 households x ₹658 = ₹1,87,530 MRR." />
                    <Term name="ARR (Annual Recurring Revenue)" definition="MRR multiplied by 12." calc="₹1,87,530 x 12 = ₹22,50,360 ARR per hub. 3 hubs at steady state: ~₹67.5L ARR." />
                    <Term name="AOV (Average Order Value)" definition="Average amount per order." calc="Minimum 5 pieces x ₹13.15 = ₹65.75 AOV minimum. Average likely 8-10 pieces = ₹105-131 AOV." />
                    <Term name="Frequency" definition="How often customers order. Assumption: 2 orders per week per household (every 3-4 days, minimum 5 pieces each)." calc="Monthly frequency: ~8 orders/household. Monthly revenue: 8 x ~₹82 average = ₹658." />
                    <Term name="GMV (Gross Merchandise Value)" definition="Total transaction value flowing through the platform. For 2nd Hanger, GMV equals Revenue since it is not a marketplace. If franchise platform later, GMV would include all franchise revenue." calc="GMV and revenue are the same for company-owned hubs." />
                </div>
            </div>
        </div>
    );
}

export function SectionFinancialStatements() {
    return (
        <div data-section="27" className="section-block">
            <div className="section-reveal">
                <SH num={27} tag="Financial Statement Terms" tagColor="coral" title="P&L, Balance Sheet, Cash Flow." highlight="What Each Statement Shows." />
                <div className="max-w-3xl mx-auto">
                    <Term name="P&L (Profit & Loss / Income Statement)" definition="A table showing: Revenue (top line) minus Variable costs = Gross Profit, minus Fixed costs (OPEX) = Operating Profit (EBIT), minus Depreciation, interest, tax = Net Profit (bottom line). 'Top line' means revenue. 'Bottom line' means net profit." calc="Our P&L at steady state: Revenue ₹1,94,883. Variable costs ₹20,007. Gross Profit ₹1,74,876. Fixed costs ₹1,20,500. Net Profit ₹53,614." />
                    <Term name="Balance Sheet" definition="Snapshot of what the company OWNS (assets), what it OWES (liabilities), and what is left (equity). At any point in time. Assets = Liabilities + Equity." calc="Day 1 after investment: Assets ₹50L cash, Liabilities ₹0 (no debt), Equity ₹50L. After Hub 1 setup: Assets ₹39.4L cash + ₹4.6L machine + ₹3L van + ₹1.5L fixtures = ₹48.5L. Liabilities ₹0. Equity ₹48.5L (reduced by ₹1.5L non-recoverable setup costs)." />
                    <Term name="Cash Flow Statement" definition="Tracks actual money moving in and out of bank account. Three sections: Operating (customer payments minus expenses), Investing (CAPEX spent), Financing (investor or loan money)." calc="Month 1: Operating ₹51K revenue - ₹138K OPEX = -₹87K. Investing: -₹10.6L (Hub 1 CAPEX). Financing: +₹50L (investor). Net: ₹50L - ₹10.6L - ₹87K = ~₹38.5L end of M1." />
                    <Term name="Depreciation" definition="Assets lose value over time. Machine costs ₹4.6L today, worth ₹50K in 10 years. The loss is spread across 10 years. This is NOT actual cash going out. It is an accounting entry. The cash went out when the machine was purchased. Depreciation reduces taxable income." calc="Machine: ₹4.6L / 10 years / 12 months = ₹3,833/month. Van: ₹3L / 8 years / 12 months = ₹3,125/month. Total depreciation: ~₹6,958/month. ₹53K profit minus ₹7K depreciation = ₹46K taxable income." />
                    <Term name="Amortisation" definition="Same concept as depreciation but for NON-PHYSICAL assets: software, patents, brand value. Since the app is built in-house at negligible cost, there is nothing to amortise right now." calc="Not relevant at pre-seed. If asked: 'No amortisation currently. Tech is built in-house at negligible cost.'" />
                    <Term name="Working Capital" definition="Money needed to run day-to-day operations between spending and receiving. For 2nd Hanger this is almost zero because customers pay at delivery. No 30-60 day receivable cycle." calc="Only working capital need: salaries paid on 1st, revenue collected throughout month. Buffer needed: ~₹81,500 / 4 = ~₹20K. If asked: 'Working capital is negligible. Customer pays at delivery. No receivables cycle.'" />
                    <Term name="Cash Conversion Cycle" definition="How many days between spending money and receiving money back. 2nd Hanger cycle is essentially 0 days. Cash in same day as cash out." calc="Compare to factory: buy raw materials, manufacture 30 days, ship, customer pays in 60 days = 90-day cycle. They need massive working capital. We do not. 'Zero-day cash conversion. No receivables, no inventory, no credit terms.'" />
                </div>
            </div>
        </div>
    );
}
