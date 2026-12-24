# Known limitations

This is a concept demo. The items below are known gaps, most found by a line-by-line comparison of the engine with the 2025 IRS forms.

**Not computed at all:** EITC, education credits, premium tax credit, foreign tax credit computation (amount is an input), kiddie tax, tips/overtime/car-loan deductions, C corporations, trust returns, city earnings taxes, states other than Kansas and Missouri, part-year state returns, Section 453A interest on large installment notes, mid-quarter depreciation convention, luxury auto caps, AMT depreciation adjustment, Form 4952.

**Simplified:**
- State returns (KS, MO): resident and nonresident, other-state credit, PTET. Missouri's per-spouse computation and pension exemptions are not modeled. Kansas tax uses the rate formula, not the $50-band tax table.
- Schedule D lines 18/19 (28% and unrecaptured 1250 gain) are entered amounts; the worksheets that net losses against them are not applied.
- Installment sales: unrecaptured 1250 gain is recognized only in the year of sale; assumed debt is not handled; a sale at a loss is not reported.
- NIIT: all capital gains passed through from an actively run business are treated as excluded; Form 4797 ordinary gain is not included.
- Basis: only the ordinary loss is basis-limited (K-1 capital losses and charitable gifts are not prorated); debt basis restoration is not modeled; basis is one pool per household.
- Passive losses: gains from a passive activity do not count as passive income; MFS "lived apart" rules are not modeled.
- Charitable limits: 60% cash / 30% non-cash only, non-cash deducted first.
- Child tax credit: other nonrefundable credits are not subtracted in the limit; the Part II-B alternative for three or more children is not computed.
- Form 2210: 90% test uses total tax before refundable credits; no penalty amount is computed.
- NOL: all carryforwards get the 80% limit; AMT NOL is not computed.
- Minimum tax credit: all AMT is treated as creating credit.
- QBI: released suspended SSTB losses are not scaled by the loss-year percentage; SSTB PTP income and the 199A(g) deduction are not modeled.
- 2026 minimum QBI deduction and several 2026 form lines rest on IRS drafts and on the statute; final forms may differ.

**Filing positions taken (configurable in the data):** a more-than-2% S corp shareholder's health insurance deduction reduces QBI at the shareholder level (IRS QBI FAQ A39); rental income does not count toward the $1,000 active-QBI test.

**Verification status:** QBI is tested against Treas. Reg. 1.199A-1 examples. Other federal lines are compared with worksheets prepared by an AI model from the IRS forms, which no CPA has reviewed. State computations have no independent expected values and are untested against filed returns.

**Forms view:**
- Schedule F is a simplified farm schedule: it uses the same lines and rules as Schedule C (including self-employment tax). Farm-specific rules (income averaging, CCC loans, conservation expenses, farm NOL carryback) are not modeled.
- Credits worksheet: the child tax credit, credit for other dependents, additional child tax credit and minimum tax credit are computed. The dependent care, education, earned income, saver's and energy credits are only screened for likely eligibility; the amount is entered by the preparer.
- Detail lines under a field are labels only. For example "Meals (50% deductible)" does not apply the 50% limit.

**Business sales and payments:**
- Sale analysis compares after-tax cash under three preparer assumptions (after-tax return on cash, discount rate, yearly chance the buyer stops paying). It does not model collateral or recovery after a default, or state tax on reinvestment income.
- Applicable federal rate (AFR): not checked. The app warns that the note rate must be compared with the AFR for the month of sale.
- Asset-sale treatment (338(h)(10), 336(e), F-reorganization): the preparer enters the part of the gain taxed as ordinary income. Purchase price allocation by asset class, built-in gains tax and state entity-level tax are not computed.
- Annualized income installment method: simplified. The sale is treated as received in the last period and all other income as earned evenly. A full Schedule AI uses actual income by period.
- State estimated payments use the safe harbor only (smaller of 90% of this year or 100% of last year). State underpayment penalties and state annualization are not computed.
- State tie-out: the sample data has no independently prepared state return, so the preparer types the filed state amounts to compare.
- Change history and sign-off are stored in the browser with the client. There are no user accounts, so the name is whatever is typed in "Working as".

**Schedule F and income documents:**
- Schedule F is entered line by line (Part I income lines 1a-8, Part II expense lines 10-32) and totals to gross income, total expenses and net farm profit. Still not modeled: accrual method (Part III), farm income averaging (Schedule J), CCC loan election mechanics, the farm optional method for self-employment tax, and the excess farm loss rules.
- The W-2 and 1099 sheet covers W-2, 1099-INT, 1099-DIV, 1099-B, 1099-R, SSA-1099 and other income. 1099-NEC and 1099-K income is entered on a Schedule C. Not every box on each form is captured (for example state boxes on 1099s, foreign tax, wash sales, and W-2 box 12 codes).
