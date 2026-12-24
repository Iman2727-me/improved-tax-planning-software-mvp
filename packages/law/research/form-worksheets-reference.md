# Federal individual form/worksheet reference — tax year 2025

Transcribed 2026-11-23 from the official IRS 2025 forms and instructions (PDFs pulled from `https://www.irs.gov/pub/irs-prior/<name>--2025.pdf`, or `irs.gov/pub/irs-pdf/<name>.pdf` where a form is a continuous-use revision). Each section names its source. Conventions:

- "L7" = line 7 of the form/worksheet being described. "−0−" floor = "if zero or less, enter -0-".
- Filing-status abbreviations: S (single), MFJ, MFS, HOH, QSS (qualifying surviving spouse).
- **UNVERIFIED** marks anything not read directly from the source PDF text.
- Text was machine-extracted from the PDFs (pypdf). Line labels are close paraphrases or verbatim; arithmetic and constants were transcribed from the extracted text.

Source revisions used:

| Doc | Revision | File |
|---|---|---|
| Form 1040, Sch 1, 1-A, 2, 3, A, D, SE, 8812 + instructions | 2025 | f1040, f1040s1, f1040s1a, f1040s2, f1040s3, f1040sa, f1040sd, f1040sse, f1040s8, i1040gi (posted 25-Feb-2026), i1040sca, i1040sd, i1040sse, i1040s8 |
| Forms 8959, 8960, 6251, 8801, 8582, 461, 2210, 6252, 8606, 7206 (+ instructions) | 2025 | `--2025.pdf` |
| Form 6198 | 2025 form `f6198--2025.pdf`; instructions Rev. November 2025 | |
| Form 7203 + instructions | **Rev. December 2022** (continuous use; still the current revision on irs.gov as of 2026-11-23 — no 2025-dated revision exists at irs-prior) | f7203, i7203 |
| Form 172 + instructions | Rev. December 2024 instructions ("for use with Form 172 (Rev. December 2024) or later revision"); current form on irs.gov | f172, i172 |
| Forms 1120-S, 1065, K-1s + instructions | 2025 | f1120s, f1120ssk, i1120s, i1120ssk, f1065, f1065sk1, i1065, i1065sk1 |
| Form 1040-ES | 2026 | f1040es |
| Pub. 526 (charitable limits, Worksheet 2), Pub. 537 (installment sales, sec. 453A) | 2025 editions ("For use in preparing 2025 Returns") | p526, p537 |
| Partner's Instructions for Schedule K-1 (Form 1065) (basis worksheet) | 2025 | i1065sk1 |

---

## Contents

- 1. Form 1040 (2025) line map; Schedules 1, 1-A, 2, 3
- 2. Qualified Dividends and Capital Gain Tax Worksheet — Line 16
- 3. Schedule D Tax Worksheet; 28% Rate Gain Worksheet; Unrecaptured Section 1250 Gain Worksheet
- 4. Schedule D (2025) line map and Capital Loss Carryover Worksheet
- 5. Social Security Benefits Worksheet — Lines 6a and 6b
- 6. Standard deduction — 2025 amounts, 65+/blind chart, dependents worksheet
- 7. Schedule A (2025); State and Local Tax Deduction Worksheet; medical floor; charitable limits
- 8. Schedule SE (2025)
- 9. Form 8959 (Additional Medicare Tax) and Form 8960 (NIIT)
- 10. Form 6251 (2025) and Form 8801
- 11. Schedule 8812 (2025) — CTC, ODC, ACTC
- 12. Form 8582 (2025) — Passive Activity Loss Limitations
- 13. Form 7203 — S Corporation Shareholder Stock and Debt Basis Limitations
- 14. Partner's basis — "Worksheet for Adjusting the Basis of a Partner's Interest in the Partnership"
- 15. Form 6198 — At-Risk Limitations (outline)
- 16. Form 461 — Limitation on Business Losses (2025)
- 17. NOL — Form 172 (Rev. December 2024)
- 18. Form 2210 (2025) — Underpayment of Estimated Tax
- 19. Form 6252 (2025) — Installment Sale Income
- 20. IRA deduction worksheet (outline) and Form 8606 (2025)
- 21. Form 7206 (2025) — Self-Employed Health Insurance Deduction
- 22. Entity returns — line maps and K-1 boxes (labels only)
- Appendix A — 2025 changes observed in the source documents (vs. prior years)
- Appendix B — Items flagged UNVERIFIED (summary)

---

## 1. Form 1040 (2025) line map; Schedules 1, 1-A, 2, 3

Source: Form 1040 (2025), pages 1–2 ("Created 9/5/25"); Schedule 1 (2025) ("Created 7/25/25"); Schedule 1-A (2025) ("Created 11/4/25"); Schedule 2 (2025); Schedule 3 (2025); 2025 Instructions for Form 1040 (i1040gi).

### 1.1 Form 1040 page 1 — Income

| Line | Label | Feeds from / arithmetic |
|---|---|---|
| 1a | Total amount from Form(s) W-2, box 1 | W-2 box 1 |
| 1b | Household employee wages not reported on Form(s) W-2 | |
| 1c | Tip income not reported on line 1a | |
| 1d | Medicaid waiver payments not reported on Form(s) W-2 | |
| 1e | Taxable dependent care benefits | Form 2441, line 26 |
| 1f | Employer-provided adoption benefits | Form 8839, line 31 |
| 1g | Wages from Form 8919 | Form 8919, line 6 |
| 1h | Other earned income (enter type and amount) | |
| 1i | Nontaxable combat pay election | informational (EIC); NOT in 1z |
| 1z | Add lines 1a through 1h | 1a+1b+1c+1d+1e+1f+1g+1h |
| 2a | Tax-exempt interest | informational (used in SS worksheet etc.) |
| 2b | Taxable interest | Schedule B if required |
| 3a | Qualified dividends | subset of 3b; feeds QDCG worksheet |
| 3b | Ordinary dividends | Schedule B if required |
| 3c | Checkbox: child's dividends included in (1) line 3a (2) line 3b | Form 8814 |
| 4a | IRA distributions | |
| 4b | Taxable amount | Form 8606 if basis |
| 4c | Checkboxes: (1) Rollover (2) QCD (3) other | new dedicated checkboxes in 2025 |
| 5a | Pensions and annuities | |
| 5b | Taxable amount | |
| 5c | Checkboxes: (1) Rollover (2) PSO (3) other | |
| 6a | Social security benefits | SSA-1099/RRB-1099 box 5 total |
| 6b | Taxable amount | Social Security Benefits Worksheet line 18 (section 5 below) |
| 6c | Checkbox: lump-sum election method | |
| 6d | Checkbox: MFS and lived apart from spouse the entire year | |
| 7a | Capital gain or (loss). Attach Schedule D if required | Schedule D line 16 (if gain) or line 21 (if loss); or 1099-DIV box 2a if Sch D not required |
| 7b | Checkboxes: Schedule D not required / Includes child's capital gain or (loss) | |
| 8 | Additional income from Schedule 1, line 10 | Sch 1 L10 |
| 9 | Total income | 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8 |
| 10 | Adjustments to income from Schedule 1, line 26 | Sch 1 L26 |
| 11a | Adjusted gross income | L9 − L10 |

### 1.2 Form 1040 page 2 — Tax and credits, payments

| Line | Label | Feeds from / arithmetic |
|---|---|---|
| 11b | Amount from line 11a (AGI) | = 11a (repeated at top of page 2) |
| 12a | Checkboxes: Someone can claim you / your spouse as a dependent | triggers Standard Deduction Worksheet for Dependents |
| 12b | Checkbox: Spouse itemizes on a separate return | standard deduction = 0 |
| 12c | Checkbox: You were a dual-status alien | standard deduction = 0 |
| 12d | Checkboxes: You / Spouse born before January 2, 1961; You / Spouse blind | triggers 65+/blind chart |
| 12e | Standard deduction or itemized deductions (from Schedule A) | Margin amounts: S or MFS $15,750; MFJ or QSS $31,500; HOH $23,625; or Sch A L17 |
| 13a | Qualified business income deduction | Form 8995 or 8995-A |
| 13b | Additional deductions from Schedule 1-A, line 38 | Sch 1-A L38 (Form 1040-NR uses line 13c) |
| 14 | Add lines 12e, 13a, and 13b | |
| 15 | Taxable income | L11b − L14; −0− floor |
| 16 | Tax; checkboxes for Form(s) (1) 8814 (2) 4972 (3) other | Tax Table / Tax Computation Worksheet / QDCG Worksheet / Schedule D Tax Worksheet / Sch J / Form 8615 / Foreign Earned Income Tax Worksheet |
| 17 | Amount from Schedule 2, line 3 | AMT + additions to tax |
| 18 | Add lines 16 and 17 | |
| 19 | Child tax credit or credit for other dependents | Schedule 8812 L14 |
| 20 | Amount from Schedule 3, line 8 | |
| 21 | Add lines 19 and 20 | |
| 22 | L18 − L21; −0− floor | |
| 23 | Other taxes, including self-employment tax | Schedule 2 L21 |
| 24 | Total tax | L22 + L23 |
| 25a | Federal income tax withheld — Form(s) W-2 | |
| 25b | — Form(s) 1099 | |
| 25c | — Other forms | |
| 25d | Add lines 25a through 25c | |
| 26 | 2025 estimated tax payments and amount applied from 2024 return | |
| 27a | Earned income credit (EIC) | |
| 27b | Checkbox: clergy filing Schedule SE | |
| 27c | Checkbox: do not want to claim the EIC | |
| 28 | Additional child tax credit (ACTC) from Schedule 8812 (checkbox to opt out) | Sch 8812 L27 |
| 29 | American opportunity credit | Form 8863, line 8 |
| 30 | Refundable adoption credit | Form 8839, line 13 (NEW 2025) |
| 31 | Amount from Schedule 3, line 15 | |
| 32 | Total other payments and refundable credits | 27a + 28 + 29 + 30 + 31 |
| 33 | Total payments | 25d + 26 + 32 |
| 34 | Overpayment | if L33 > L24: L33 − L24 |
| 35a | Amount of line 34 refunded (b routing, c type, d account) | |
| 36 | Amount of line 34 applied to 2026 estimated tax | |
| 37 | Amount you owe | L24 − L33 |
| 38 | Estimated tax penalty | Form 2210 |

Which tax method for line 16 (i1040gi p. 36):
- **Schedule D Tax Worksheet** if (a) Schedule D is required, Sch D line 18 or 19 > 0, and Sch D lines 15 and 16 are both gains; or (b) Form 4952 is filed with an amount on line 4g (even if Sch D not needed).
- Otherwise **Qualified Dividends and Capital Gain Tax Worksheet** if qualified dividends on 3a; or no Sch D required and capital gain distributions on 7a; or Sch D filed with lines 15 and 16 both > 0.
- Form 2555 filers use the Foreign Earned Income Tax Worksheet instead. Form 8615 (kiddie tax) applies to unearned income over $2,700.
- Otherwise Tax Table (taxable income < $100,000) or Tax Computation Worksheet (≥ $100,000).

2025 Tax Computation Worksheet (i1040gi p. 80) — tax = (taxable income × rate) − subtraction amount, for taxable income ≥ $100,000:

| Status | Range | Rate | Subtraction |
|---|---|---|---|
| Single | $100,000 – $103,350 | 22% | $5,086.00 |
| | over $103,350 – $197,300 | 24% | $7,153.00 |
| | over $197,300 – $250,525 | 32% | $22,937.00 |
| | over $250,525 – $626,350 | 35% | $30,452.75 |
| | over $626,350 | 37% | $42,979.75 |
| MFJ / QSS | $100,000 – $206,700 | 22% | $10,172.00 |
| | over $206,700 – $394,600 | 24% | $14,306.00 |
| | over $394,600 – $501,050 | 32% | $45,874.00 |
| | over $501,050 – $751,600 | 35% | $60,905.50 |
| | over $751,600 | 37% | $75,937.50 |
| MFS | $100,000 – $103,350 | 22% | $5,086.00 |
| | over $103,350 – $197,300 | 24% | $7,153.00 |
| | over $197,300 – $250,525 | 32% | $22,937.00 |
| | over $250,525 – $375,800 | 35% | $30,452.75 |
| | over $375,800 | 37% | $37,968.75 |
| HOH | $100,000 – $103,350 | 22% | $6,825.00 |
| | over $103,350 – $197,300 | 24% | $8,892.00 |
| | over $197,300 – $250,500 | 32% | $24,676.00 |
| | over $250,500 – $626,350 | 35% | $32,191.00 |
| | over $626,350 | 37% | $44,718.00 |

(Brackets below $100,000 are not shown in the worksheet. The 10%/12% breakpoints — commonly cited as $11,925 / $48,475 single and MFS, $23,850 / $96,950 MFJ, $17,000 / $64,850 HOH — were **not transcribed from a 2025 IRS rate schedule in this file: UNVERIFIED**; they are, however, arithmetically consistent with the worksheet subtraction amounts above (e.g., single: 0.10 × 48,475 + 0.02 × 11,925 = 5,086.00; MFJ: 0.10 × 96,950 + 0.02 × 23,850 = 10,172.00; HOH: 0.10 × 64,850 + 0.02 × 17,000 = 6,825.00). Note the IRS requires the Tax Table — $50 income bins with tax computed at the bin midpoint — below $100,000, so exact return replication needs table logic.)

### 1.3 Schedule 1 (2025) — Part I Additional Income

Header entry (unnumbered, new): "For 2025, enter the amount reported to you on Form(s) 1099-K that was included in error or for personal items sold at a loss" (informational; not in totals).

| Line | Label |
|---|---|
| 1 | Taxable refunds, credits, or offsets of state and local income taxes |
| 2a | Alimony received (2b: date of original divorce or separation agreement) |
| 3 | Business income or (loss). Attach Schedule C |
| 4 | Other gains or (losses). Checkboxes: Form 4797 / Form 4684 |
| 5 | Rental real estate, royalties, partnerships, S corporations, trusts, etc. Attach Schedule E |
| 6 | Farm income or (loss). Attach Schedule F |
| 7 | Unemployment compensation (checkbox + amount for repaid 2025 overpayment) |
| 8a | Net operating loss (negative — entered in parentheses) |
| 8b | Gambling |
| 8c | Cancellation of debt |
| 8d | Foreign earned income exclusion from Form 2555 (negative) |
| 8e | Income from Form 8853 |
| 8f | Income from Form 8889 |
| 8g | Alaska Permanent Fund dividends |
| 8h | Jury duty pay |
| 8i | Prizes and awards |
| 8j | Activity not engaged in for profit income |
| 8k | Stock options |
| 8l | Income from the rental of personal property if engaged in for profit but not in the business of renting such property |
| 8m | Olympic and Paralympic medals and USOC prize money |
| 8n | Section 951(a) inclusion |
| 8o | Section 951A(a) inclusion |
| 8p | Section 461(l) excess business loss adjustment (from Form 461 line 16, entered as positive) |
| 8q | Taxable distributions from an ABLE account |
| 8r | Scholarship and fellowship grants not reported on Form W-2 |
| 8s | Nontaxable amount of Medicaid waiver payments included on Form 1040, line 1a or 1d (negative) |
| 8t | Pension or annuity from a nonqualified deferred compensation plan or a nongovernmental section 457 plan |
| 8u | Wages earned while incarcerated |
| 8v | Digital assets received as ordinary income not reported elsewhere |
| 8z | Other income (list type and amount) |
| 9 | Total other income = sum of 8a through 8z |
| 10 | Additional income = combine lines 1 through 7 and 9 → Form 1040 line 8 |

### 1.4 Schedule 1 (2025) — Part II Adjustments to Income

| Line | Label |
|---|---|
| 11 | Educator expenses |
| 12 | Certain business expenses of reservists, performing artists, and fee-basis government officials (Form 2106) |
| 13 | Health savings account deduction (Form 8889) |
| 14 | Moving expenses for members of the Armed Forces (Form 3903); checkbox if claiming only storage fees |
| 15 | Deductible part of self-employment tax (Schedule SE line 13) |
| 16 | Self-employed SEP, SIMPLE, and qualified plans |
| 17 | Self-employed health insurance deduction (Form 7206 line 14, or instructions worksheet) |
| 18 | Penalty on early withdrawal of savings |
| 19a | Alimony paid (19b recipient's SSN; 19c date of original agreement) |
| 20 | IRA deduction; checkbox if MFS and lived apart from spouse for the entire year |
| 21 | Student loan interest deduction |
| 22 | Reserved for future use |
| 23 | Archer MSA deduction |
| 24a | Jury duty pay |
| 24b | Deductible expenses related to income reported on line 8l |
| 24c | Nontaxable amount of the value of Olympic and Paralympic medals and USOC prize money reported on line 8m |
| 24d | Reforestation amortization and expenses |
| 24e | Repayment of supplemental unemployment benefits under the Trade Act of 1974 |
| 24f | Contributions to section 501(c)(18)(D) pension plans |
| 24g | Contributions by certain chaplains to section 403(b) plans |
| 24h | Attorney fees and court costs for actions involving certain unlawful discrimination claims |
| 24i | Attorney fees and court costs paid in connection with an IRS whistleblower award |
| 24j | Housing deduction from Form 2555 |
| 24k | Excess deductions of section 67(e) expenses from Schedule K-1 (Form 1041) |
| 24z | Other adjustments (list type and amount) |
| 25 | Total other adjustments = sum of 24a through 24z |
| 26 | Adjustments to income = sum of lines 11 through 23 and 25 → Form 1040 line 10 |

### 1.5 Schedule 1-A (2025) — Additional Deductions (NEW for 2025)

Source: Schedule 1-A (Form 1040) 2025, and "Instructions for Schedule 1-A" in i1040gi (starting p. 101).

**Placement ("below the line"):** Schedule 1-A line 38 goes to **Form 1040 / 1040-SR line 13b** (Form 1040-NR line 13c). It is subtracted *after* AGI (line 11a/11b), alongside the standard/itemized deduction (12e) and the QBI deduction (13a) in arriving at taxable income (line 15 = 11b − (12e + 13a + 13b)). It therefore does **not** reduce AGI, and is available "whether you claim the standard deduction or itemize deductions on Schedule A" (Sch 1-A General Instructions). The MAGI test for each Part starts from Form 1040 line 11b (AGI), so the deductions do not reduce their own phase-out base.

**Part I — Modified Adjusted Gross Income (MAGI) Amount**

| Line | Arithmetic |
|---|---|
| 1 | Amount from Form 1040/1040-SR/1040-NR line 11b |
| 2a | Income from Puerto Rico that you excluded |
| 2b | Form 2555, line 45 |
| 2c | Form 2555, line 50 |
| 2d | Form 4563, line 15 |
| 2e | 2a + 2b + 2c + 2d |
| 3 | L1 + L2e (= MAGI for all Parts) |

**Part II — No Tax on Tips** (valid SSN required; MFS ineligible — "If married, you must file jointly")

| Line | Arithmetic |
|---|---|
| 4a | Qualified tips included on Form W-2 box 7 (see instructions if W-2 box 5 > $176,100 or tips not subject to SS/Medicare tax) |
| 4b | Qualified tips included on Form 4137, line 1, row A, column (c) (−0− if no Form 4137) |
| 4c | If tips as an employee of only one employer: larger of 4a or 4b; otherwise per instructions |
| 5 | Qualified tips received in the course of a trade or business (1099-NEC box 1 / 1099-MISC box 3 / 1099-K box 1a); not more than the net profit from the trade or business |
| 6 | L4c + L5 |
| 7 | Smaller of L6 or **$25,000** |
| 8 | Amount from L3 |
| 9 | **$150,000** (**$300,000** MFJ) |
| 10 | L8 − L9. If zero or less, enter the amount from L7 on L13 (skip 11–12) |
| 11 | L10 ÷ $1,000, **rounded DOWN** to a whole number |
| 12 | L11 × $100 |
| 13 | Qualified tips deduction = L7 − L12; −0− floor |

**Part III — No Tax on Overtime** (valid SSN; MFS ineligible)

| Line | Arithmetic |
|---|---|
| 14a | Qualified overtime compensation included in Form W-2 box 1 |
| 14b | Qualified overtime compensation included in Form 1099-NEC box 1 or 1099-MISC box 3 |
| 14c | 14a + 14b |
| 15 | Smaller of L14c or **$12,500** (**$25,000** MFJ) |
| 16 | Amount from L3 |
| 17 | **$150,000** (**$300,000** MFJ) |
| 18 | L16 − L17. If zero or less, enter L15 on L21 |
| 19 | L18 ÷ $1,000, **rounded DOWN** |
| 20 | L19 × $100 |
| 21 | Qualified overtime compensation deduction = L15 − L20; −0− floor |

**Part IV — No Tax on Car Loan Interest**

| Line | Arithmetic |
|---|---|
| 22a, 22b | Per vehicle: (i) VIN; (ii) interest deducted on Schedule C, E, or F; (iii) Schedule 1-A amount = total QPVLI paid in 2025 less column (ii) |
| 23 | 22a(iii) + 22b(iii) |
| 24 | Smaller of L23 or **$10,000** |
| 25 | Amount from L3 |
| 26 | **$100,000** (**$200,000** MFJ) |
| 27 | L25 − L26. If zero or less, enter L24 on L30 |
| 28 | L27 ÷ $1,000, **rounded UP** to the next whole number (note: opposite rounding from Parts II/III) |
| 29 | L28 × **$200** |
| 30 | Qualified passenger vehicle loan interest deduction = L24 − L29; −0− floor |

**Part V — Enhanced Deduction for Seniors** (valid SSN; "If married, you must file jointly to claim this deduction")

| Line | Arithmetic |
|---|---|
| 31 | Amount from L3 (MAGI) |
| 32 | **$75,000** (**$150,000** if married filing jointly) |
| 33 | L31 − L32. If zero or less, enter $6,000 on L35 (skip L34) |
| 34 | L33 × 6% (0.06) |
| 35 | $6,000 − L34; −0− floor |
| 36a | If you have a valid SSN and were born before January 2, 1961: amount from L35 |
| 36b | If MFJ, spouse has a valid SSN and was born before January 2, 1961: amount from L35 |
| 37 | Enhanced deduction for seniors = L36a + L36b |

Notes from the instructions (i1040gi, Sch 1-A Part V): maximum $6,000 per eligible person ($12,000 MFJ if both qualify). Thresholds: MFJ $150,000; Single, HOH, or QSS $75,000. The 6% reduction is computed once on the per-person $6,000 and the reduced per-person amount is then counted once per eligible spouse (so a couple loses 12¢ per $1 of MAGI over $150,000). Fully phased out at MAGI $175,000 (S/HOH/QSS) / $250,000 (MFJ) [derived: 6,000 ÷ 0.06 = 100,000 over threshold]. No rounding step on L34. A taxpayer born before 1/2/1961 who died in 2025 before reaching age 65 does not qualify (age 65 is reached the day before the 65th birthday).

**Part VI — Total Additional Deductions**

| Line | Arithmetic |
|---|---|
| 38 | L13 + L21 + L30 + L37 → Form 1040/1040-SR line 13b (Form 1040-NR line 13c) |

### 1.6 Schedule 2 (2025) — Additional Taxes

Part I — Tax

| Line | Label |
|---|---|
| 1a | Excess advance premium tax credit repayment (Form 8962) |
| 1b | Repayment of new clean vehicle credit(s) transferred to a registered dealer (Sch A (Form 8936), Part II) |
| 1c | Repayment of previously owned clean vehicle credit(s) transferred to a registered dealer (Sch A (Form 8936), Part IV) |
| 1d | Recapture of net EPE from Form 4255, line 2a, column (l) |
| 1e | Excessive payments (EPs) on gross EPE from Form 4255 (checkboxes (i)–(iv)) |
| 1f | 20% EP from Form 4255 (checkboxes (i)–(iv)) |
| 1y | Other additions to tax |
| 1z | Add lines 1a through 1y |
| 2 | Alternative minimum tax (Form 6251 line 11) |
| 3 | L1z + L2 → Form 1040 line 17 |

Part II — Other Taxes

| Line | Label |
|---|---|
| 4 | Self-employment tax (Schedule SE line 12); checkboxes for exemption Form 4361 / 4029 / other |
| 5 | Social security and Medicare tax on unreported tip income (Form 4137) |
| 6 | Uncollected social security and Medicare tax on wages (Form 8919) |
| 7 | L5 + L6 |
| 8 | Additional tax on IRAs or other tax-favored accounts (Form 5329) |
| 9 | Household employment taxes (Schedule H) |
| 10 | Reserved for future use |
| 11 | Additional Medicare Tax (Form 8959 line 18) |
| 12 | Net investment income tax (Form 8960 line 17) |
| 13 | Uncollected social security and Medicare or RRTA tax on tips or group-term life insurance from Form W-2, box 12 |
| 14 | Interest on tax due on installment income from the sale of certain residential lots and timeshares (sec. 453(l)(3)) |
| 15 | Interest on the deferred tax on gain from certain installment sales with a sales price over $150,000 (sec. 453A(c)) |
| 16 | Recapture of low-income housing credit (Form 8611) |
| 17a | Recapture of other credits |
| 17b | Recapture of federal mortgage subsidy |
| 17c | Additional tax on HSA distributions (Form 8889) |
| 17d | Additional tax on an HSA because you didn't remain an eligible individual (Form 8889) |
| 17e | Additional tax on Archer MSA distributions (Form 8853) |
| 17f | Additional tax on Medicare Advantage MSA distributions (Form 8853) |
| 17g | Recapture of a charitable contribution deduction related to a fractional interest in tangible personal property |
| 17h | Income from a nonqualified deferred compensation plan that fails section 409A |
| 17i | Compensation from a nonqualified deferred compensation plan described in section 457A |
| 17j | Section 72(m)(5) excess benefits tax |
| 17k | Golden parachute payments |
| 17l | Tax on accumulation distribution of trusts |
| 17m | Excise tax on insider stock compensation from an expatriated corporation |
| 17n | Look-back interest under section 167(g) or 460(b) (Form 8697 or 8866) |
| 17o | Tax on non-effectively connected income for any part of the year you were a nonresident alien (Form 1040-NR) |
| 17p | Interest from Form 8621, line 16f |
| 17q | Interest from Form 8621, line 24 |
| 17z | Any other taxes |
| 18 | Total additional taxes = sum of 17a through 17z |
| 19 | Recapture of net EPE from Form 4255, line 1d, column (l) |
| 20 | Section 965 net tax liability installment from Form 965-A (NOT included in line 21) |
| 21 | Total other taxes = L4 + L7 through L16 + L18 + L19 → Form 1040 line 23 |

### 1.7 Schedule 3 (2025) — Additional Credits and Payments

Part I — Nonrefundable Credits

| Line | Label |
|---|---|
| 1 | Foreign tax credit (Form 1116 if required) |
| 2 | Credit for child and dependent care expenses (Form 2441, line 11) |
| 3 | Education credits (Form 8863, line 19) |
| 4 | Retirement savings contributions credit (Form 8880) |
| 5a | Residential clean energy credit (Form 5695, line 15) |
| 5b | Energy efficient home improvement credit (Form 5695, line 32) |
| 6a | General business credit (Form 3800) |
| 6b | Credit for prior year minimum tax (Form 8801) |
| 6c | Adoption credit (Form 8839) |
| 6d | Credit for the elderly or disabled (Schedule R) |
| 6e | Reserved for future use |
| 6f | Clean vehicle credit (Form 8936) |
| 6g | Mortgage interest credit (Form 8396) |
| 6h | District of Columbia first-time homebuyer credit (Form 8859) |
| 6i | Qualified electric vehicle credit (Form 8834) |
| 6j | Alternative fuel vehicle refueling property credit (Form 8911) |
| 6k | Credit to holders of tax credit bonds (Form 8912) |
| 6l | Amount on Form 8978, line 14 |
| 6m | Credit for previously owned clean vehicles (Form 8936) |
| 6z | Other nonrefundable credits |
| 7 | Total other nonrefundable credits = sum of 6a through 6z |
| 8 | L1 + L2 + L3 + L4 + L5a + L5b + L7 → Form 1040 line 20 |

Part II — Other Payments and Refundable Credits

| Line | Label |
|---|---|
| 9 | Net premium tax credit (Form 8962) |
| 10 | Amount paid with request for extension to file |
| 11 | Excess social security and tier 1 RRTA tax withheld |
| 12 | Credit for federal tax on fuels (Form 4136) |
| 13a | Form 2439 |
| 13b | Section 1341 credit for repayment of amounts included in income from earlier years |
| 13c | Net elective payment election amount from Form 3800, Part III, line 6, column (j) |
| 13d | Deferred amount of net 965 tax liability |
| 13z | Other refundable credits |
| 14 | Total other payments or refundable credits = sum of 13a through 13z |
| 15 | L9 + L10 + L11 + L12 + L14 → Form 1040 line 31 |

---

## 2. Qualified Dividends and Capital Gain Tax Worksheet — Line 16

Source: 2025 Instructions for Form 1040, p. 38. Use conditions: see 1.2 above.

| Line | Arithmetic |
|---|---|
| 1 | Form 1040 line 15 (taxable income). (Form 2555 filers: line 3 of the Foreign Earned Income Tax Worksheet) |
| 2 | Form 1040 line 3a (qualified dividends) |
| 3 | If filing Schedule D: smaller of Schedule D line 15 or line 16; if either is blank or a loss, −0−. If not filing Schedule D: Form 1040 line 7a |
| 4 | L2 + L3 |
| 5 | L1 − L4; −0− floor |
| 6 | **$48,350** S or MFS; **$96,700** MFJ or QSS; **$64,750** HOH |
| 7 | Smaller of L1 or L6 |
| 8 | Smaller of L5 or L7 |
| 9 | L7 − L8 (taxed at 0%) |
| 10 | Smaller of L1 or L4 |
| 11 | Amount from L9 |
| 12 | L10 − L11 |
| 13 | **$533,400** S; **$300,000** MFS; **$600,050** MFJ or QSS; **$566,700** HOH |
| 14 | Smaller of L1 or L13 |
| 15 | L5 + L9 |
| 16 | L14 − L15; −0− floor |
| 17 | Smaller of L12 or L16 |
| 18 | L17 × 15% |
| 19 | L9 + L17 |
| 20 | L10 − L19 |
| 21 | L20 × 20% |
| 22 | Tax on L5 (Tax Table if < $100,000; Tax Computation Worksheet if ≥ $100,000) |
| 23 | L18 + L21 + L22 |
| 24 | Tax on L1 (same table/worksheet rule) |
| 25 | Tax on all taxable income = smaller of L23 or L24 → Form 1040 line 16 |

Note: line 3 does not net out Form 4952 line 4g investment-interest election amounts — when Form 4952 line 4g has an amount the Schedule D Tax Worksheet must be used instead (section 3).

---

## 3. Schedule D Tax Worksheet; 28% Rate Gain Worksheet; Unrecaptured Section 1250 Gain Worksheet

Source: 2025 Instructions for Schedule D (Form 1040) (i1040sd, posted 11-Dec-2025), worksheet pages following p. 14 (printed "Page 15/16 of 14"), p. 11 (28%), p. 13 (sec. 1250).

### 3.1 Schedule D Tax Worksheet (2025)

Complete only if Schedule D line 18 or 19 > 0 and Schedule D lines 15 and 16 are gains, **or** Form 4952 is filed with an amount on line 4g (even if Schedule D isn't required). Do not use this worksheet or the QDCG worksheet if (a) Sch D line 15 or 16 is zero or less and there are no qualified dividends on 1040 line 3a, or (b) Form 1040 line 15 is zero or less.

| Line | Arithmetic |
|---|---|
| 1 | Taxable income, Form 1040 line 15 (Form 2555 filers: line 3 of Foreign Earned Income Tax Worksheet) |
| 2 | Qualified dividends, Form 1040 line 3a |
| 3 | Form 4952 line 4g |
| 4 | Form 4952 line 4e (*or the smaller amount entered on the dotted line next to 4e) |
| 5 | L3 − L4; −0− floor |
| 6 | L2 − L5; −0− floor |
| 7 | Smaller of Schedule D line 15 or line 16 |
| 8 | Smaller of L3 or L4 |
| 9 | L7 − L8; −0− floor |
| 10 | L6 + L9 |
| 11 | Schedule D line 18 + line 19 |
| 12 | Smaller of L9 or L11 |
| 13 | L10 − L12 |
| 14 | L1 − L13; −0− floor |
| 15 | **$48,350** S or MFS; **$96,700** MFJ or QSS; **$64,750** HOH |
| 16 | Smaller of L1 or L15 |
| 17 | Smaller of L14 or L16 |
| 18 | L1 − L10; −0− floor |
| 19 | Smaller of L1 or: **$197,300** S or MFS; **$394,600** MFJ or QSS; **$197,300** HOH (top of the 24% bracket) |
| 20 | Smaller of L14 or L19 |
| 21 | Larger of L18 or L20 |
| 22 | L16 − L17 (taxed at 0%) |
| — | If L1 = L16, skip lines 23–43 and go to line 44 |
| 23 | Smaller of L1 or L13 |
| 24 | Amount from L22 (−0− if blank) |
| 25 | L23 − L24; −0− floor |
| 26 | **$533,400** S; **$300,000** MFS; **$600,050** MFJ or QSS; **$566,700** HOH |
| 27 | Smaller of L1 or L26 |
| 28 | L21 + L22 |
| 29 | L27 − L28; −0− floor |
| 30 | Smaller of L25 or L29 |
| 31 | L30 × 15% |
| 32 | L24 + L30 |
| — | If L1 = L32, skip lines 33–43 and go to line 44 |
| 33 | L23 − L32 |
| 34 | L33 × 20% |
| — | If Schedule D line 19 is zero or blank, skip lines 35–40 and go to line 41 |
| 35 | Smaller of L9 or Schedule D line 19 |
| 36 | L10 + L21 |
| 37 | Amount from L1 |
| 38 | L36 − L37; −0− floor |
| 39 | L35 − L38; −0− floor |
| 40 | L39 × 25% |
| — | If Schedule D line 18 is zero or blank, skip lines 41–43 and go to line 44 |
| 41 | L21 + L22 + L30 + L33 + L39 |
| 42 | L1 − L41 |
| 43 | L42 × 28% |
| 44 | Tax on L21 (Tax Table if < $100,000; Tax Computation Worksheet if ≥ $100,000) |
| 45 | L31 + L34 + L40 + L43 + L44 |
| 46 | Tax on L1 (same rule) |
| 47 | Tax on all taxable income = smaller of L45 or L46 → Form 1040 line 16 |

2025 constants by filing status:

| Constant | S | MFS | MFJ / QSS | HOH |
|---|---|---|---|---|
| 0% rate ceiling (L15) | 48,350 | 48,350 | 96,700 | 64,750 |
| 24%-bracket ceiling (L19) | 197,300 | 197,300 | 394,600 | 197,300 |
| 15% rate ceiling (L26) | 533,400 | 300,000 | 600,050 | 566,700 |

(MFS $300,000 is printed on both the QDCG worksheet and this worksheet; note it is not exactly half of $600,050.)

### 3.2 28% Rate Gain Worksheet — Schedule D line 18

Complete if "Yes" on Sch D line 17 and you report a section 1202 exclusion (code Q on Form 8949 Part II) or a collectibles gain or (loss).

| Line | What goes in |
|---|---|
| 1 | Total collectibles gain or (loss) from items reported on Form 8949, Part II |
| 2 | As a positive number: any sec. 1202 exclusion that is 50% of the gain + ⅔ of any sec. 1202 exclusion that is 60% of the gain + ⅓ of any sec. 1202 exclusion that is 75% of the gain (nothing for a 100% exclusion) |
| 3 | Collectibles gain or (loss) from Form 4684 line 4 (only if Form 4684 line 15 > 0); Form 6252; Form 6781 Part II; Form 8824 |
| 4 | Collectibles gain reported on Form 1099-DIV box 2d; Form 2439 box 1d; Schedule K-1 from a partnership, S corporation, estate, or trust |
| 5 | (Long-term capital loss carryovers from Schedule D line 14 and Schedule K-1 (Form 1041) box 11 code D) — negative |
| 6 | (If Schedule D line 7 is a loss, that loss; otherwise −0−) — negative |
| 7 | Combine L1 through L6; −0− floor → Schedule D line 18 |

Collectibles gain also includes gain (not loss) from the sale of an interest in a partnership, S corporation, or trust held > 1 year attributable to unrealized appreciation of collectibles (Reg. 1.1(h)-1).

### 3.3 Unrecaptured Section 1250 Gain Worksheet — Schedule D line 19

Required if: sec. 1250 property held > 1 year sold; installment payments received on such property; a K-1 / 1099-DIV / Form 2439 reports "unrecaptured section 1250 gain"; or long-term gain on sale of a partnership interest where the partnership owned sec. 1250 property.

| Line | Arithmetic |
|---|---|
| — | If not reporting a gain on Form 4797 line 7, skip L1–L9 and go to L10 |
| 1 | Sec. 1250 property in Form 4797 Part III with an entry in Part I (but not on Form 6252): smaller of Form 4797 line 22 or line 24 for that property (one worksheet per property; total the line 3 amounts) |
| 2 | Form 4797 line 26g for that property |
| 3 | L1 − L2 |
| 4 | Total unrecaptured sec. 1250 gain included on line 26 or line 37 of Form(s) 6252 from installment sales of trade or business property held > 1 year (per the 3-step rule: gain in each payment is unrecaptured 1250 gain first until exhausted) |
| 5 | Amounts reported on a Schedule K-1 from a partnership or S corporation as "unrecaptured section 1250 gain" |
| 6 | L3 + L4 + L5 |
| 7 | Smaller of L6 or the gain from Form 4797 line 7 |
| 8 | Form 4797 line 8 (nonrecaptured net sec. 1231 losses from prior years) |
| 9 | L7 − L8; −0− floor |
| 10 | Gain from sale or exchange of a partnership interest attributable to unrecaptured sec. 1250 gain |
| 11 | "Unrecaptured section 1250 gain" reported on a Schedule K-1, Form 1099-DIV, or Form 2439 from an estate, trust, REIT, or mutual fund/RIC (or in connection with a Form 1099-R) |
| 12 | Unrecaptured sec. 1250 gain from sales (incl. installment sales) or other dispositions of sec. 1250 property held > 1 year for which no entry was made in Part I of Form 4797 for the year of sale |
| 13 | L9 + L10 + L11 + L12 |
| 14 | If any sec. 1202 gain or collectibles gain/(loss): total of lines 1–4 of the 28% Rate Gain Worksheet; otherwise −0− |
| 15 | (Loss, if any, from Schedule D line 7; −0− if zero or gain) |
| 16 | (Long-term capital loss carryovers from Schedule D line 14 and Schedule K-1 (Form 1041) box 11 code D) |
| 17 | Combine L14 through L16. If a loss, enter as a positive amount; if zero or a gain, −0− |
| 18 | Unrecaptured section 1250 gain = L13 − L17; −0− floor → Schedule D line 19 |

Effect: net short-term losses and LT loss carryovers absorb 28%-rate gain first, then unrecaptured 1250 gain, before reducing 0/15/20% gain.

---

## 4. Schedule D (2025) line map and Capital Loss Carryover Worksheet

Source: Schedule D (Form 1040) 2025 ("Created 10/6/25"); 2025 Instructions for Schedule D, p. 10.

Columns: (d) proceeds, (e) cost or other basis, (g) adjustments from Form 8949 line 2 column (g), (h) gain or (loss) = (d) − (e) combined with (g).

**Part I — Short-term (generally held one year or less)**

| Line | Label |
|---|---|
| 1a | Totals for all short-term transactions reported on Form 1099-B or Form 1099-DA with basis reported to the IRS and no adjustments (optional direct reporting) |
| 1b | Totals from Form(s) 8949 with Box A or Box G checked |
| 2 | Totals from Form(s) 8949 with Box B or Box H checked |
| 3 | Totals from Form(s) 8949 with Box C or Box I checked |
| 4 | Short-term gain from Form 6252 and short-term gain or (loss) from Forms 4684, 6781, and 8824 |
| 5 | Net short-term gain or (loss) from partnerships, S corporations, estates, and trusts from Schedule(s) K-1 |
| 6 | (Short-term capital loss carryover — line 8 of the Capital Loss Carryover Worksheet) |
| 7 | Net short-term capital gain or (loss) = combine 1a through 6, column (h) |

**Part II — Long-term (generally held more than one year)**

| Line | Label |
|---|---|
| 8a | Totals for all long-term transactions reported on Form 1099-B or 1099-DA with basis reported and no adjustments |
| 8b | Totals from Form(s) 8949 with Box D or Box J checked |
| 9 | Totals from Form(s) 8949 with Box E or Box K checked |
| 10 | Totals from Form(s) 8949 with Box F or Box L checked |
| 11 | Gain from Form 4797, Part I; long-term gain from Forms 2439 and 6252; long-term gain or (loss) from Forms 4684, 6781, and 8824 |
| 12 | Net long-term gain or (loss) from partnerships, S corporations, estates, and trusts from Schedule(s) K-1 |
| 13 | Capital gain distributions |
| 14 | (Long-term capital loss carryover — line 13 of the Capital Loss Carryover Worksheet) |
| 15 | Net long-term capital gain or (loss) = combine 8a through 14, column (h) |

(New in the 2025 form: Form 8949 boxes G/H/I and J/K/L, for Form 1099-DA digital-asset transactions, alongside A/B/C and D/E/F.)

**Part III — Summary**

| Line | Arithmetic / branch |
|---|---|
| 16 | L7 + L15. Gain → Form 1040 line 7a, go to L17. Loss → skip L17–L20, go to L21 (and complete L22). Zero → skip L17–L21, enter −0− on 1040 line 7a, go to L22 |
| 17 | Are lines 15 and 16 both gains? Yes → L18. No → skip L18–L21, go to L22 |
| 18 | 28% Rate Gain Worksheet line 7 (if required) |
| 19 | Unrecaptured Section 1250 Gain Worksheet line 18 (if required) |
| 20 | Are lines 18 and 19 both zero or blank **and** you are not filing Form 4952? Yes → QDCG Tax Worksheet (1040 line 16 instructions); don't complete L21–22. No → Schedule D Tax Worksheet; don't complete L21–22 |
| 21 | If line 16 is a loss: enter on 1040 line 7a the smaller of (the loss on line 16) or (**$3,000**; **$1,500** if MFS) (compare as positive numbers) |
| 22 | Qualified dividends on Form 1040 line 3a? Yes → QDCG Tax Worksheet. No → complete the rest of Form 1040 |

**Capital Loss Carryover Worksheet — Lines 6 and 14** (carryover from 2024 to 2025; the same structure, with years advanced, computes the 2025 → 2026 carryover)

Use if 2024 Schedule D line 21 is a loss and (a) that loss is smaller than the loss on 2024 Schedule D line 16, or (b) 2024 Form 1040 line 15 would be less than zero if a negative amount could be entered. Otherwise no carryover.

| Line | Arithmetic |
|---|---|
| 1 | 2024 Form 1040 line 15 (taxable income), **as a negative number if it would have been a loss** (i.e., AGI minus deductions, not floored at zero) |
| 2 | Loss from 2024 Schedule D line 21, as a positive amount |
| 3 | L1 + L2; −0− floor |
| 4 | Smaller of L2 or L3 |
| — | If 2024 Schedule D line 7 is a loss, go to L5; otherwise enter −0− on L5 and go to L9 |
| 5 | Loss from 2024 Schedule D line 7, as a positive amount |
| 6 | Any gain from 2024 Schedule D line 15 (−0− if a loss) |
| 7 | L4 + L6 |
| 8 | **Short-term capital loss carryover** = L5 − L7; −0− floor → Schedule D line 6 |
| — | If 2024 Schedule D line 15 is a loss, go to L9; otherwise skip L9–L13 |
| 9 | Loss from 2024 Schedule D line 15, as a positive amount |
| 10 | Any gain from 2024 Schedule D line 7 (−0− if a loss) |
| 11 | L4 − L5; −0− floor |
| 12 | L10 + L11 |
| 13 | **Long-term capital loss carryover** = L9 − L12; −0− floor → Schedule D line 14 |

Engine notes: the $3,000 deduction is "used" only to the extent of line 4 (taxable income before the floor plus the deducted loss); the used amount absorbs short-term loss first (L7), then long-term (L11). Carryover from a joint return can be deducted only by the spouse who had the loss.

---

## 5. Social Security Benefits Worksheet — Lines 6a and 6b

Source: 2025 Instructions for Form 1040, p. 32.

Do not use this worksheet (use Pub. 590-A / Pub. 915 worksheets instead) if: traditional IRA contribution for 2025 and taxpayer or spouse covered by a workplace plan; repayments (box 4) exceed benefits (box 3); or Form 2555, 4563, or 8815 is filed, or employer-provided adoption benefits or Puerto Rico income is excluded.

| Line | Arithmetic |
|---|---|
| 1 | Total of box 5 of all Forms SSA-1099 and RRB-1099 → also Form 1040 line 6a |
| 2 | L1 × 50% |
| 3 | Combine Form 1040 lines 1z, 2b, 3b, 4b, 5b, 7a, and 8 |
| 4 | Form 1040 line 2a (tax-exempt interest) |
| 5 | L2 + L3 + L4 |
| 6 | Total of Schedule 1 lines 11 through 20, and 23 and 25 (i.e., all adjustments **except** line 21 student loan interest [and reserved line 22]) |
| 7 | Is L6 < L5? **No** → STOP, none taxable, 6b = 0. **Yes** → L5 − L6 |
| 8 | MFJ: **$32,000**. S, HOH, QSS, or MFS and lived apart from spouse for all of 2025: **$25,000**. MFS and lived with spouse at any time in 2025: skip lines 8–15; L16 = L7 × 85%; go to L17 |
| 9 | Is L8 < L7? **No** → STOP, none taxable, 6b = 0 (MFS-lived-apart: check box 6d). **Yes** → L7 − L8 |
| 10 | **$12,000** MFJ; **$9,000** S, HOH, QSS, or MFS-lived-apart-all-year |
| 11 | L9 − L10; −0− floor |
| 12 | Smaller of L9 or L10 |
| 13 | L12 × ½ |
| 14 | Smaller of L2 or L13 |
| 15 | L11 × 85% (−0− if L11 is zero) |
| 16 | L14 + L15 |
| 17 | L1 × 85% |
| 18 | Taxable social security benefits = smaller of L16 or L17 → Form 1040 line 6b |

Constants ($25,000/$32,000 base; $9,000/$12,000 second tier → $34,000/$44,000 adjusted base) are statutory (sec. 86) and not inflation-indexed. Note Schedule 1-A deductions are not in line 6 (they are below AGI) and so do not reduce provisional income.

---

## 6. Standard deduction — 2025 amounts, 65+/blind chart, dependents worksheet

Source: 2025 Instructions for Form 1040, line 12e (pp. 33–35); Form 1040 page 2 margin; "What's New" (p. 6).

Basic 2025 standard deduction (as increased by OBBBA): **$15,750** S or MFS; **$31,500** MFJ or QSS; **$23,625** HOH.

Zero standard deduction: box 12b (MFS and spouse itemizes) or box 12c (dual-status alien) — even if 65+/blind.

**Standard Deduction Chart for People Who Were Born Before January 2, 1961, or Were Blind** (not for dependents). Count boxes checked on line 12d (you 65+, you blind, spouse 65+, spouse blind):

| Filing status | Boxes | Standard deduction |
|---|---|---|
| Single | 1 | $17,750 |
| | 2 | $19,750 |
| Married filing jointly | 1 | $33,100 |
| | 2 | $34,700 |
| | 3 | $36,300 |
| | 4 | $37,900 |
| Qualifying surviving spouse | 1 | $33,100 |
| | 2 | $34,700 |
| Married filing separately* | 1 | $17,350 |
| | 2 | $18,950 |
| | 3 | $20,550 |
| | 4 | $22,150 |
| Head of household | 1 | $25,625 |
| | 2 | $27,625 |

\* MFS can check spouse boxes only if the spouse had no income, isn't filing a return, and can't be claimed as a dependent on another person's return.

Implied additional amounts: **$2,000** per box for S/HOH; **$1,600** per box for MFJ/QSS/MFS (confirmed by line 4b of the dependents worksheet). These are separate from, and stack with, the Schedule 1-A Part V $6,000 enhanced senior deduction.

**Standard Deduction Worksheet for Dependents — Line 12e** (use only if someone can claim you, or your spouse if filing jointly, as a dependent):

| Line | Arithmetic |
|---|---|
| 1 | Number of boxes checked (you born before 1/2/1961; you blind; spouse born before 1/2/1961; spouse blind) |
| 2 | Is earned income more than **$900**? Yes → earned income + **$450**. No → **$1,350** |
| 3 | $15,750 S or MFS; $31,500 MFJ; $23,625 HOH |
| 4a | Smaller of L2 or L3. If born after January 1, 1961, and not blind, stop — this is the standard deduction |
| 4b | L1 × $1,600 ($2,000 if single or head of household) |
| 4c | L4a + L4b → Form 1040 line 12e |

Earned income (footnote): wages, salaries, tips, professional fees, other compensation for personal services, plus any taxable scholarship or fellowship grant; "generally … the total of the amount(s) you reported on Form 1040 or 1040-SR, line 1z, and Schedule 1, lines 3, 6, 8r, 8t, and 8u minus the amount, if any, on Schedule 1, line 15."

Exception 5: a net qualified disaster loss can increase the standard deduction (computed via Schedule A line 16 / Form 4684).

---

## 7. Schedule A (2025); State and Local Tax Deduction Worksheet; medical floor; charitable limits

Source: Schedule A (Form 1040) 2025 ("Created 11/20/25"); 2025 Instructions for Schedule A (i1040sca, posted 8-Dec-2025), p. 7 (SALT worksheet); Pub. 526 (2025) pp. 23–29.

### 7.1 Schedule A line map

| Line | Label / arithmetic |
|---|---|
| 1 | Medical and dental expenses (not reimbursed or paid by others) |
| 2 | Amount from Form 1040 line 11b (AGI) |
| 3 | L2 × 7.5% (0.075) |
| 4 | L1 − L3; if L3 > L1 enter −0− |
| 5a | State and local income taxes **or** general sales taxes (checkbox if electing sales taxes) |
| 5b | State and local real estate taxes |
| 5c | State and local personal property taxes |
| 5d | 5a + 5b + 5c |
| 5e | Smaller of L5d or **$40,000** (**$20,000** if MFS). If Form 1040 line 11b > **$500,000** (**$250,000** MFS), or Form 2555 / Form 4563 completed, or Puerto Rico income excluded → use the State and Local Tax Deduction Worksheet |
| 6 | Other taxes (list type and amount) — foreign income taxes (if not credited), GST tax on income distributions. **Not** subject to the 5e cap |
| 7 | L5e + L6 |
| 8 | Home mortgage interest and points (checkbox if loan proceeds not all used to buy, build, or improve the home) |
| 8a | Home mortgage interest and points reported on Form 1098 |
| 8b | Home mortgage interest not reported on Form 1098 |
| 8c | Points not reported on Form 1098 |
| 8d | Reserved for future use (formerly mortgage insurance premiums) |
| 8e | 8a + 8b + 8c |
| 9 | Investment interest (Form 4952 if required) |
| 10 | L8e + L9 |
| 11 | Gifts by cash or check |
| 12 | Gifts other than by cash or check (Form 8283 if over $500) |
| 13 | Carryover from prior year |
| 14 | L11 + L12 + L13 |
| 15 | Casualty and theft loss(es) from a federally declared disaster (other than net qualified disaster losses) — Form 4684 line 18 |
| 16 | Other — from list in instructions |
| 17 | Total itemized deductions = sum of far-right column, lines 4 through 16 (i.e., L4 + L7 + L10 + L14 + L15 + L16) → Form 1040 line 12e |
| 18 | Checkbox: elect to itemize even though less than standard deduction |

Line 16 permitted items (instructions p. 11–12): gambling losses to the extent of gambling winnings reported on Schedule 1 line 8b; casualty and theft losses of income-producing property (Form 4684 lines 32 and 38b, or Form 4797 line 18a); federal estate tax on income in respect of a decedent; amortizable bond premium deduction; ordinary loss on contingent payment or inflation-indexed debt instruments; claim-of-right repayments over $3,000; certain unrecovered investment in a pension; impairment-related work expenses of a disabled person. Net qualified disaster loss also flows through line 16.

No overall limitation on itemized deductions applies on the 2025 Schedule A (the form has no "Pease"-type or 35%-benefit-cap line; the OBBBA 2/37 itemized-deduction limitation is effective for tax years beginning after 2025 — effective date **UNVERIFIED** from these sources; the 2025 form simply contains no such line).

### 7.2 Medical floor

Only the part of medical and dental expenses exceeding **7.5% of AGI (Form 1040 line 11b)** is deductible (lines 1–4).

### 7.3 State and Local Tax Deduction Worksheet (line 5e) — NEW computation for 2025

When required: Form 1040 line 11b > $500,000 ($250,000 MFS), or Form 2555 / 4563 filed, or Puerto Rico income excluded. If line 5d ≤ $10,000 ($5,000 MFS) the worksheet isn't needed — enter 5d on 5e.

| Line | Arithmetic |
|---|---|
| 1 | Is Schedule A line 5d more than **$10,000** (**$5,000** if MFS)? No → STOP; deduction isn't limited; enter 5d on 5e. Yes → enter **$40,000** |
| 2 | Form 1040 line 11b (AGI) |
| 3a | Income from Puerto Rico that you excluded |
| 3b | Form 2555, line 45 |
| 3c | Form 2555, line 50 |
| 3d | Form 4563, line 15 |
| 3e | 3a + 3b + 3c + 3d |
| 4 | L2 + L3e (= **MAGI** for the SALT phase-down) |
| 5 | **$500,000** (**$250,000** if MFS) |
| 6 | Is L4 > L5? No → skip L7 and L8, enter L1 on L9. Yes → L4 − L5 |
| 7 | L6 × 30% (0.30) |
| 8 | L1 − L7 |
| 9 | Larger of L8 or **$10,000** |
| 10 | State and local tax deduction = smaller of [L9 (**half of L9 if MFS**)] or Schedule A line 5d → Schedule A line 5e |

Constants and definitions:
- Cap $40,000 ($20,000 MFS); MAGI threshold $500,000 ($250,000 MFS); reduction 30% of MAGI over the threshold; floor $10,000 ($5,000 MFS). (Sch A "What's New"; Sch A line 5e.)
- **MAGI = AGI (Form 1040 line 11b) + excluded Puerto Rico income + Form 2555 line 45 (foreign earned income exclusion) + Form 2555 line 50 (housing deduction) + Form 4563 line 15 (American Samoa exclusion).** This is the same MAGI definition as Schedule 1-A Part I.
- **MFS mechanics exactly as printed:** line 1 is $40,000 for every filing status; the MFS halving happens only on line 10 (half of line 9) and on the line 5 threshold ($250,000). So for MFS the cap is ½ × max($40,000 − 30% × (MAGI − $250,000), $10,000): i.e., effectively $20,000 reduced by 15¢ per $1 of MAGI over $250,000, reaching the $5,000 floor at MAGI $350,000. For other statuses the cap reaches the $10,000 floor at MAGI $600,000.
- The cap applies only to lines 5a–5c (line 5d). Taxes deducted on Schedules C, E, F are outside the cap. Contributions to a governmental paid family leave program are includible as state and local taxes (2025 change, i1040gi "What's New").

### 7.4 Charitable contribution AGI limits (summary; Pub. 526 (2025))

AGI for this purpose = Form 1040 line 11b. Total deduction can't exceed AGI. If total contributions are ≤ 20% of AGI none of the limits bind.

| Limit | Applies to |
|---|---|
| 100% of AGI (minus all other contribution deductions) | Qualified conservation contributions (QCCs) of qualified farmers/ranchers (> 50% of gross income from farming) |
| 60% of AGI | Cash contributions "to" 50%-limit organizations (public charities, etc.) |
| 50% of AGI minus cash contributions subject to the 60% limit | Noncash contributions to 50%-limit organizations (ordinary-income property, or capital gain property where the FMV was reduced / the capital gain property election was made) |
| 50% of AGI minus all other contribution deductions | QCCs (non-farmer) |
| 30% of AGI (or, if less, 50% of AGI minus all contributions to 50%-limit orgs, including 30%-limit capital gain property) | Cash and non-capital-gain property to second-category orgs (e.g., private nonoperating foundations), or "for the use of" any qualified organization |
| 30% of AGI minus contributions to 50%-limit orgs subject to the 60%/50% limits — a *separate* 30% bucket | Capital gain property deducted at FMV to 50%-limit organizations |
| 20% of AGI (or, if less, the smallest of: 30% AGI − 30%-limit capital gain property; 30% AGI − other 30%-limit contributions; 50% AGI − contributions subject to 60%/50%/30% limits) | Capital gain property to non-50%-limit organizations or "for the use of" any organization |

**Ordering when several limits apply** (Pub. 526 "How To Figure Your Deduction When Limits Apply"; implemented in Pub. 526 Worksheet 2):
1. Cash to 50%-limit orgs (60% limit).
2. Noncash (non-QCC) contributions subject to 50% limit: up to 50% AGI − (1).
3. Cash and noncash (not capital gain property) subject to 30% limit: smaller of 30% AGI or 50% AGI − contributions to 50%-limit orgs (incl. 30%-limit capital gain property).
4. Capital gain property subject to 30% limit: smaller of 30% AGI or 50% AGI − contributions subject to 60%/50% limits.
5. Capital gain property subject to 20% limit: smallest of 20% AGI; 30% AGI − (4); 30% AGI − (3); 50% AGI − contributions subject to 60%/50%/30% limits.
6. QCCs subject to 50% limit: 50% AGI − deductible amounts in (1)–(5).
7. Farmer/rancher QCCs: 100% AGI − deductible amounts in (1)–(6).
8. Carryovers of qualified disaster-relief contributions (60% limit): 60% AGI − all other deductible contributions.

**Pub. 526 (2025) Worksheet 2 — Applying the Deduction Limits** (not to be used if there is a carryover from an earlier year). "If any result is zero or less, enter -0-."

| Line | Arithmetic |
|---|---|
| 1 | QCCs of a qualified farmer or rancher (100% limit) |
| 2 | Other QCCs |
| 3 | Reserved |
| 4 | Capital gain property "for the use of" any qualified organization |
| 5 | Other contributions "for the use of" any qualified organization |
| 6 | Capital gain property to qualified organizations that aren't 50%-limit organizations |
| 7 | Other contributions to qualified organizations that aren't 50%-limit organizations |
| 8 | Capital gain property to 50%-limit organizations deducted at FMV |
| 9 | Noncash contributions to 50%-limit organizations other than capital gain property deducted at FMV (include capital gain property if FMV was reduced) |
| 10 | Cash contributions to 50%-limit organizations |
| 11 | AGI |
| 12 | L11 × 0.6 |
| 13 | Deductible = smaller of L10 or L12 |
| 14 | Carryover = L10 − L13 |
| 15 | L11 × 0.5 |
| 16 | L15 − L13 |
| 17 | Deductible = smaller of L9 or L16 |
| 18 | Carryover = L9 − L17 |
| 19 | L11 × 0.5 |
| 20 | L8 + L9 + L10 |
| 21 | L19 − L20 |
| 22 | L11 × 0.3 |
| 23 | L5 + L7 |
| 24 | Deductible = smallest of L21, L22, or L23 |
| 25 | Carryover = L23 − L24 |
| 26 | L11 × 0.5 |
| 27 | L9 + L10 |
| 28 | L26 − L27 |
| 29 | L11 × 0.3 |
| 30 | Deductible = smallest of L8, L28, or L29 |
| 31 | Carryover = L8 − L30 |
| 32 | L11 × 0.5 |
| 33 | L13 + L17 + L24 + L30 |
| 34 | L32 − L33 |
| 35 | L11 × 0.3 |
| 36 | L35 − L24 |
| 37 | L35 − L30 |
| 38 | L11 × 0.2 |
| 39 | L4 + L6 |
| 40 | Deductible = smallest of L34, L36, L37, L38, or L39 |
| 41 | Carryover = L39 − L40 |
| 42 | L11 × 0.5 |
| 43 | L13 + L17 + L24 + L30 + L40 |
| 44 | L42 − L43 |
| 45 | Deductible = smaller of L2 or L44 |
| 46 | Carryover = L2 − L45 |
| 47 | Amount from L11 |
| 48 | L13 + L17 + L24 + L30 + L40 + L45 |
| 49 | L47 − L48 |
| 50 | Deductible = smaller of L1 or L49 |
| 51 | Carryover = L1 − L50 |
| 52 | Deduction for the year = L13 + L17 + L24 + L30 + L40 + L45 + L50 → Schedule A line 11 or 12 as appropriate |

**Carryovers (Pub. 526 p. 28; Sch A line 13):** excess over the AGI limits carries forward up to **5 years** (QCCs: **15 years**). Carried amounts keep the same percentage-limit category they had in the contribution year (exception printed in the Sch A line 13 instructions: carryovers from contributions made in 2021 are subject to a 60% limitation if deducted in 2025). Within each category, deduct **current-year contributions first, then carryovers**, using the **earliest year's carryover first**. A carryover of a contribution to a 50%-limit organization must be used before current-year contributions to non-50%-limit organizations.

(The OBBBA 0.5%-of-AGI floor on itemized charitable deductions and the non-itemizer charitable deduction begin after 2025 and do not appear in the 2025 forms — effective dates **UNVERIFIED** from these sources.)

---

## 8. Schedule SE (2025)

Source: Schedule SE (Form 1040) 2025 ("Created 5/7/25"); 2025 Instructions for Schedule SE (i1040sse, 23-Oct-2025).

**Part I — Self-Employment Tax** (one Schedule SE per person with SE income; not combined for MFJ)

| Line | Arithmetic |
|---|---|
| A | Checkbox: minister / religious order / Christian Science practitioner who filed Form 4361 but had $400+ of other SE earnings |
| 1a | Net farm profit or (loss): Schedule F line 34 and farm partnerships, Schedule K-1 (Form 1065) box 14 code A (skip if farm optional method) |
| 1b | (Conservation Reserve Program payments included on Schedule F line 4b or K-1 (Form 1065) box 20 code AQ, if receiving social security retirement or disability benefits) — negative |
| 2 | Net profit or (loss) from Schedule C line 31; and Schedule K-1 (Form 1065) box 14 code A (other than farming) (skip if nonfarm optional method) |
| 3 | Combine 1a, 1b, and 2 |
| 4a | If L3 > 0: L3 × 92.35% (0.9235). Otherwise the amount from L3 |
| 4b | If electing optional method(s): L15 + L17 |
| 4c | L4a + L4b. **If less than $400, stop — no SE tax.** Exception: if less than $400 and you had church employee income, enter −0− and continue |
| 5a | Church employee income from Form W-2 |
| 5b | L5a × 92.35%; if less than $100, enter −0− |
| 6 | L4c + L5b (net earnings from self-employment; feeds Form 8959 line 8) |
| 7 | Maximum combined wages and SE earnings subject to social security tax for 2025: **$176,100** (preprinted) |
| 8a | Total social security wages and tips (W-2 boxes 3 and 7) and railroad retirement (tier 1) compensation. **If $176,100 or more, skip 8b–10 and go to L11** |
| 8b | Unreported tips subject to social security tax, Form 4137 line 10 |
| 8c | Wages subject to social security tax, Form 8919 line 10 |
| 8d | 8a + 8b + 8c |
| 9 | L7 − L8d. If zero or less, enter −0− here and on L10 and go to L11 |
| 10 | Smaller of L6 or L9, × 12.4% (0.124) |
| 11 | L6 × 2.9% (0.029) |
| 12 | **Self-employment tax** = L10 + L11 → Schedule 2 line 4 |
| 13 | **Deduction for one-half of SE tax** = L12 × 50% → Schedule 1 line 15 |

**Part II — Optional methods** (2025 constants): farm optional method available if gross farm income ≤ **$10,860** or net farm profits < **$7,840**; L14 maximum income for optional methods **$7,240**; L15 = smaller of ⅔ of gross farm income (not less than zero) or $7,240; nonfarm optional method available if net nonfarm profits < $7,840 and < 72.189% of gross nonfarm income and SE net earnings ≥ $400 in 2 of the prior 3 years (max five uses); L16 = L14 − L15; L17 = smaller of ⅔ of gross nonfarm income or L16.

Notes:
- $400 floor is tested on line 4c (after the 92.35% factor). Church employee income threshold $108.28. If lines 4a and 4c are both < $400 with a line 1b amount: file Sch SE only if lines 1a + 2 total $434 or more.
- Wage-base interaction: W-2 social security wages (plus Form 4137/8919 amounts) use up the $176,100 base first (line 9), so SE earnings bear the 12.4% OASDI portion only on the remaining base; the 2.9% Medicare portion applies to all of line 6 with no cap.
- Statutory employees: do not include Schedule C line 31 on line 2, but do include their W-2 social security wages on line 8a.
- Partners: general partners include box 14 code A; limited partners (within sec. 1402(a)(13)) include only guaranteed payments for services. (S corporation pass-through income is not on Schedule SE at all — the form lists only Schedules C, F and K-1 (Form 1065).)
- A loss on line 3 passes through unreduced (no 92.35% factor on a loss).

---

## 9. Form 8959 (Additional Medicare Tax) and Form 8960 (NIIT)

### 9.1 Form 8959 (2025)

Source: Form 8959 (2025) ("Created 4/30/25"); Instructions for Form 8959 (2025).

Thresholds (lines 5, 9, 15; not indexed): **MFJ $250,000; MFS $125,000; Single, HOH, or QSS $200,000.**

| Line | Arithmetic |
|---|---|
| **Part I — Medicare wages** | |
| 1 | Medicare wages and tips, Form W-2 box 5 (total of all W-2s; both spouses if MFJ) |
| 2 | Unreported tips, Form 4137 line 6 |
| 3 | Wages from Form 8919 line 6 |
| 4 | L1 + L2 + L3 |
| 5 | Threshold for filing status |
| 6 | L4 − L5; −0− floor |
| 7 | Additional Medicare Tax on Medicare wages = L6 × 0.9% (0.009) |
| **Part II — Self-employment income** | |
| 8 | Self-employment income from Schedule SE Part I line 6 (combine multiple Schedules SE); if a loss, −0− |
| 9 | Threshold for filing status |
| 10 | Amount from L4 |
| 11 | L9 − L10; −0− floor (threshold reduced by Medicare wages) |
| 12 | L8 − L11; −0− floor |
| 13 | Additional Medicare Tax on SE income = L12 × 0.9% |
| **Part III — RRTA compensation** | |
| 14 | RRTA compensation and tips, Form(s) W-2 box 14 |
| 15 | Threshold for filing status (not reduced by wages) |
| 16 | L14 − L15; −0− floor |
| 17 | Additional Medicare Tax on RRTA compensation = L16 × 0.9% |
| **Part IV — Total** | |
| 18 | L7 + L13 + L17 → Schedule 2 line 11 |
| **Part V — Withholding reconciliation** | |
| 19 | Medicare tax withheld, Form W-2 box 6 (total) |
| 20 | Amount from L1 |
| 21 | L20 × 1.45% (0.0145) — regular Medicare tax withholding |
| 22 | L19 − L21; −0− floor — Additional Medicare Tax withholding on Medicare wages |
| 23 | Additional Medicare Tax withholding on RRTA compensation (W-2 box 14) |
| 24 | L22 + L23 → included with federal income tax withholding on Form 1040 line 25c |

A self-employment loss does not reduce Medicare wages (line 8 floors at zero; wages and SE are compared to the threshold as in lines 9–12).

### 9.2 Form 8960 (2025)

Source: Form 8960 (2025) ("Created 8/19/25"); Instructions for Form 8960 (2025) (i8960, 4-Feb-2026).

| Line | Label / arithmetic |
|---|---|
| (header) | Checkboxes: Section 6013(g) election; Section 6013(h) election; Regulations section 1.1411-10(g) election |
| **Part I — Investment Income** | |
| 1 | Taxable interest |
| 2 | Ordinary dividends |
| 3 | Annuities |
| 4a | Rental real estate, royalties, partnerships, S corporations, trusts, trades or businesses, etc. = Schedule 1 (Form 1040) lines 3 + 5 + 6 (total Schedule C, E, and F income) |
| 4b | Adjustment for net income or loss derived in the ordinary course of a non-section 1411 trade or business (net positive income entered as negative; net losses entered as positive) |
| 4c | L4a + L4b |
| 5a | Net gain or loss from disposition of property = Form 1040 line 7a + Schedule 1 line 4 |
| 5b | Net gain or loss from disposition of property that is not subject to NIIT (gains negative, losses positive) |
| 5c | Adjustment from disposition of partnership interest or S corporation stock |
| 5d | L5a + L5b + L5c |
| 6 | Adjustments to investment income for certain CFCs and PFICs |
| 7 | Other modifications to investment income |
| 8 | Total investment income = L1 + L2 + L3 + L4c + L5d + L6 + L7 |
| **Part II — Investment Expenses Allocable to Investment Income and Modifications** | |
| 9a | Investment interest expenses (Schedule A line 9; not amounts already in line 4a) |
| 9b | State, local, and foreign income tax |
| 9c | Miscellaneous investment expenses |
| 9d | 9a + 9b + 9c |
| 10 | Additional modifications |
| 11 | Total deductions and modifications = L9d + L10 |
| **Part III — Tax Computation** | |
| 12 | Net investment income = L8 − L11; −0− floor |
| 13 | Modified adjusted gross income |
| 14 | Threshold based on filing status: **MFJ $250,000; QSS $250,000; MFS $125,000; Single or HOH $200,000** (bankruptcy estate of an individual: $125,000) |
| 15 | L13 − L14; −0− floor |
| 16 | Smaller of L12 or L15 |
| 17 | **NIIT (individuals)** = L16 × 3.8% (0.038) → Schedule 2 line 12 |
| 18a–21 | Estates and trusts: 18a NII (line 12); 18b deductions for distributions of NII and charitable deductions; 18c = 18a − 18b (−0− floor); 19a AGI; 19b highest tax bracket threshold for estates and trusts; 19c = 19a − 19b (−0− floor); 20 = smaller of 18c or 19c; 21 = L20 × 3.8% |

**Line 13 MAGI** (instructions p. 22–23): AGI from Form 1040, unless amounts are excluded under sec. 911 or certain CFCs/PFICs are owned. Line 13 MAGI Worksheet: (1) AGI; (2a) foreign earned income exclusion, Form 2555 line 42; (2b) minus deductions on Form 2555 line 44 allocable to the exclusion; (2c) = 2a + 2b; (3) adjustments for certain CFCs and PFICs; (4) = 1 + 2c + 3 → line 13.

**Line 4b — nonpassive trade or business income** (instructions p. 8). Line 4a brings in *all* Schedule C/E/F income; line 4b backs out what isn't NII. Enter the net positive or net negative amount (income as a negative adjustment, loss as a positive adjustment) for these items included on line 4a:
- Net income or loss from a sec. 162 trade or business that is **not a passive activity** and is not a trade or business of trading financial instruments or commodities.
- Net income or loss from a sec. 1411 trade or business that is taken into account in determining self-employment income.
- Royalties derived in the ordinary course of a non-passive sec. 162 trade or business.
- Passive losses of a former passive activity allowed in the current year under sec. 469(f)(1)(A).
- Certain nonpassive rental income/loss: real estate professional whose rental rises to a sec. 162 trade or business; rental grouped with a trade or business under Reg. 1.469-4(d)(1); other rental income/loss from a sec. 162 trade or business reported on K-1 (Form 1065) or K-1 (Form 1120-S) line 3 where the activity isn't passive; net income recharacterized as nonpassive under sec. 469 and derived in the ordinary course of a sec. 162 trade or business (e.g., self-rental — property rented to a nonpassive activity).
- (Income from estates/trusts in Schedule E Part III that is excluded NII is adjusted on line 7, not 4b.)
Whether a trade or business exists is determined at the pass-through entity level; passive vs. nonpassive is determined at the owner level under sec. 469. Result for an S corporation shareholder or partner who materially participates in a non-trading business: the K-1 ordinary business income is on 4a and fully reversed on 4b (not NII).

**Line 5c — disposition of an active interest in a partnership or S corporation (sec. 1411(c)(4))** (instructions p. 5–6, 11–12): In general an interest in a partnership or S corporation is not property held in a trade or business, so gain or loss on its sale is included in NII (it is in line 5a at its regular-tax amount). But if the taxpayer **materially participated** (passive-activity-loss definition) in a trade or business activity of the entity (or a subsidiary) that isn't trading in financial instruments or commodities, an adjustment is computed and reported on line 5c "see Proposed Regulations section 1.1411-7." Mechanically (Lines 5a–5d Net Gains and Losses Worksheet, part 3): 3(a)(i) net gain from the disposition included on 5a to which sec. 1411(c)(4)(A) applies; 3(a)(ii) net gain included in NII after applying Prop. Reg. 1.1411-7 (must be ≤ 3(a)(i)); 3(a)(iii) the difference (entered as a negative adjustment); 3(b) the same for net losses under sec. 1411(c)(4)(B); 3(c) deferred (installment / private annuity / sec. 736(b)) gain recognized this year from a prior-year disposition and its adjustment; 3(d) = sum → line 5c. In substance, gain is NII only to the extent the entity's assets would have produced NII gain in a deemed sale of all its property at FMV (i.e., gain attributable to assets used in the active, non-passive business is excluded). Applies only to equity interests (not debt). **Required statement** for the year of disposition: entity name and TIN; the transferor's regular-tax gain or loss included on line 5a; the information provided by the entity relating to the disposition; any basis-related adjustment for CFCs/QEFs. For installment sales, compute the adjustment in the year of disposition and take it into account as each payment is received (later-year statement: "Adjustment relates to a deferred recognition sale first reported on line 5c of the (year) return.").

**Line 5b**: gains (negative) and losses (positive) included on 5a that are excluded from NII — e.g., gain or loss on property held in a non-section 1411 (nonpassive) trade or business (worksheet lines 2a/2b), installment-sale gain on such property (2d), NUA gain (2e), and capital-loss-carryforward adjustments (2h/2i).

**Line 9b — allocating state, local, and foreign income taxes** (instructions p. 16–18): include state, local, and foreign income taxes paid for the year that are attributable to NII; also state, local, and foreign real property taxes and state and local personal property taxes attributable to NII. Only amounts actually deducted for regular tax count (total taxes "may be limited under section 164(b)(6)" — i.e., the SALT cap — and the allocable amount is determined from the deducted taxes); sales taxes are not deductible in computing NII; no deduction for foreign income taxes if any were credited. The portion allocable to NII may be determined by **"any reasonable method."** Examples of reasonable methods given: allocating the deduction by the ratio of **gross investment income (Form 8960 line 8) to AGI**; the illustrated example uses an **NII-to-gross-income ratio** ($100,000 wages + $60,000 Schedule E rental → 38% ($60,000/$160,000) of the deducted state income tax is allocable to NII). A different method may be used for each deduction and may differ year to year.

**Line 9c**: miscellaneous investment expenses are generally not deductible (miscellaneous itemized deductions permanently disallowed, P.L. 119-21 sec. 70110). The instructions say **do not** use the "Lines 9 and 10 — Application of Itemized Deduction Limitations" worksheet for 2025 because the sec. 67 and sec. 68 limitations are suspended for 2025.

---

## 10. Form 6251 (2025) and Form 8801

### 10.1 Form 6251 — Part I Alternative Minimum Taxable Income

Source: Form 6251 (2025) ("Created 9/17/25"); Instructions for Form 6251 (2025) (i6251, 8-Jan-2026).

| Line | Label / arithmetic |
|---|---|
| 1a | Form 1040 line 14 − Schedule 1-A line 37 |
| 1b | Form 1040 line 11b − L1a (**if less than zero, enter as a negative amount**) |
| 2a | If filing Schedule A: taxes from Schedule A line 7 (except GST taxes on income distributions); otherwise the standard deduction from Form 1040 line 12e |
| 2b | (Tax refund from Schedule 1 line 1 or line 8z) — negative |
| 2c | Investment interest expense (difference between regular tax and AMT) |
| 2d | Depletion (difference between regular tax and AMT) |
| 2e | Net operating loss deduction from Schedule 1 line 8a, entered as a positive amount |
| 2f | (Alternative tax net operating loss deduction) — negative |
| 2g | Interest from specified private activity bonds exempt from the regular tax |
| 2h | Qualified small business stock |
| 2i | Exercise of incentive stock options (excess of AMT income over regular tax income) |
| 2j | Estates and trusts (Schedule K-1 (Form 1041), box 12, code A) |
| 2k | Disposition of property (difference between AMT and regular tax gain or loss) |
| 2l | Depreciation on assets placed in service after 1986 (difference between regular tax and AMT) |
| 2m | Passive activities (difference between AMT and regular tax income or loss) |
| 2n | Loss limitations (difference between AMT and regular tax income or loss) |
| 2o | Circulation costs |
| 2p | Long-term contracts |
| 2q | Mining costs |
| 2r | Research and experimental costs |
| 2s | (Income from certain installment sales before January 1, 1987) — negative |
| 2t | Intangible drilling costs preference |
| 3 | Other adjustments, including income-based related adjustments |
| 4 | **AMTI** = combine lines 1b through 3. (MFS with line 4 > **$900,350**: add 25% of the excess over $900,350, capped at an additional **$68,500** once line 4 ≥ **$1,174,350**) |

**How line 1 works when taxable income is zero or negative (2025 form):** line 1 is no longer "Form 1040 line 15, or the negative computation if zero." It is always computed as AGI (1040 line 11b) minus line 1a, where line 1a = Form 1040 line 14 (standard/itemized deduction 12e + QBI deduction 13a + Schedule 1-A total 13b) less the Schedule 1-A line 37 senior deduction; **"If less than zero, enter as a negative amount."** So line 1b = AGI − (12e + 13a + Sch 1-A lines 13 + 21 + 30), unfloored. It equals taxable income *plus the senior deduction* when taxable income is positive, and goes negative when deductions exceed AGI.

**Line 2a — itemizers vs. standard-deduction filers:** itemizers add back **all taxes from Schedule A line 7** (i.e., the capped SALT on 5e plus line 6 other taxes, except GST tax on income distributions). Non-itemizers add back **the full standard deduction** from line 12e (including the additional 65+/blind amounts, since those are part of line 12e). (Net qualified disaster loss filers: zero on 2a, the unincreased standard deduction goes on line 3.) Other itemized deductions (mortgage interest on a principal residence/qualified dwelling, charity, medical above 7.5%) are not adjusted on the form; home mortgage interest on a dwelling that isn't a qualified dwelling for AMT goes on line 3.

**QBI deduction (sec. 199A):** allowed for AMT — it is inside Form 1040 line 14 and therefore subtracted on line 1b, and no line of Form 6251 adds it back. (The 6251 instructions do not discuss QBI separately; this follows from the form arithmetic.)

**Schedule 1-A enhanced senior deduction:** **not allowed for AMT.** "What's New": "The deduction is treated as a personal exemption that is added back to alternative minimum taxable income as an adjustment under section 56(b)(5)(D). Accordingly, line 1 has been revised and split into two parts, line 1a and line 1b." Mechanically it is removed from the line 14 total on line 1a so it never reduces line 1b.

**Schedule 1-A tips, overtime, and car-loan-interest deductions:** allowed for AMT by the same arithmetic (they remain in line 1a and are not added back anywhere; instructions are otherwise silent).

**Line 2f ATNOLD:** limited to 90% of AMTI figured without regard to the ATNOLD (and with a tentative line 2d treating 2f as zero), with the listed disaster-loss exceptions.

### 10.2 Form 6251 — Part II Alternative Minimum Tax

| Line | Arithmetic |
|---|---|
| 5 | Exemption. If line 4 is not over the phase-out threshold: **$88,100** Single or HOH (threshold $626,350); **$137,000** MFJ or QSS (threshold $1,252,700); **$68,500** MFS (threshold $626,350). If over, use the Exemption Worksheet |
| 6 | L4 − L5. If more than zero go to L7. If zero or less, enter −0− here and on lines 7, 9, and 11, and go to line 10 |
| 7 | Form 2555 filers: Foreign Earned Income Tax Worksheet. If capital gain distributions were reported directly on Form 1040 line 7, or qualified dividends on line 3a, or gain on both Schedule D lines 15 and 16 (as refigured for AMT): complete Part III and enter line 40. **All others:** if L6 ≤ **$239,100** (**$119,550** MFS): L6 × 26%; otherwise L6 × 28% − **$4,782** (**$2,391** MFS) |
| 8 | Alternative minimum tax foreign tax credit |
| 9 | Tentative minimum tax = L7 − L8 |
| 10 | Form 1040 line 16 (minus any tax from Form 4972) + Schedule 2 line 1z − Schedule 3 line 1 − any negative amount on Form 8978 line 14 (as a positive number); −0− floor. (If Schedule J was used, refigure line 16 tax without Schedule J) |
| 11 | **AMT** = L9 − L10; −0− floor → Schedule 2 line 2 |

**Exemption Worksheet — Line 5** (instructions p. 9). Exemption is zero (skip worksheet; enter line 4 on line 6) if line 4 ≥ **$978,750** Single/HOH; **$1,800,700** MFJ/QSS; **$900,350** MFS.

| Line | Arithmetic |
|---|---|
| 1 | $88,100 Single or HOH; $137,000 MFJ or QSS; $68,500 MFS |
| 2 | AMTI (Form 6251 line 4) |
| 3 | $626,350 Single or HOH; $1,252,700 MFJ or QSS; $626,350 MFS |
| 4 | L2 − L3; −0− floor |
| 5 | L4 × 25% (0.25) |
| 6 | L1 − L5; −0− floor → Form 6251 line 5 |

2025 AMT constants: exemption 88,100 / 137,000 / 68,500; phase-out start 626,350 / 1,252,700 / 626,350; phase-out rate **25%**; 26%/28% breakpoint **$239,100** (**$119,550** MFS); 28% subtraction $4,782 ($2,391 MFS). (The OBBBA change of the phase-out rate to 50% and reset of thresholds applies after 2025 — **UNVERIFIED** from these sources; the 2025 worksheet uses 25%.)

### 10.3 Form 6251 — Part III Tax Computation Using Maximum Capital Gains Rates

| Line | Arithmetic |
|---|---|
| 12 | Amount from Form 6251 line 6 (Form 2555: line 3 of the line 7 worksheet) |
| 13 | Line 4 of the QDCG Tax Worksheet, or line 13 of the Schedule D Tax Worksheet, whichever applies (as refigured for the AMT, if necessary) |
| 14 | Schedule D line 19 (unrecaptured sec. 1250 gain) (as refigured for AMT, if necessary) |
| 15 | If no Schedule D Tax Worksheet was completed for regular tax or AMT: amount from L13. Otherwise: smaller of (L13 + L14) or line 10 of the Schedule D Tax Worksheet (as refigured for AMT) |
| 16 | Smaller of L12 or L15 |
| 17 | L12 − L16 |
| 18 | If L17 ≤ $239,100 ($119,550 MFS): L17 × 26%; otherwise L17 × 28% − $4,782 ($2,391 MFS) |
| 19 | **$96,700** MFJ or QSS; **$48,350** Single or MFS; **$64,750** HOH |
| 20 | Line 5 of the QDCG Tax Worksheet or line 14 of the Schedule D Tax Worksheet (as figured for the **regular** tax). If neither was completed: Form 1040 line 15; if zero or less −0− |
| 21 | L19 − L20; −0− floor |
| 22 | Smaller of L12 or L13 |
| 23 | Smaller of L21 or L22 (taxed at 0%) |
| 24 | L22 − L23 |
| 25 | **$533,400** Single; **$300,000** MFS; **$600,050** MFJ or QSS; **$566,700** HOH |
| 26 | Amount from L21 |
| 27 | Line 5 of the QDCG Tax Worksheet or line 21 of the Schedule D Tax Worksheet (as figured for the regular tax). If neither completed: Form 1040 line 15; if zero or less −0− |
| 28 | L26 + L27 |
| 29 | L25 − L28; −0− floor |
| 30 | Smaller of L24 or L29 |
| 31 | L30 × 15% |
| 32 | L23 + L30 |
| — | If L32 = L12, skip 33–37 and go to 38 |
| 33 | L22 − L32 |
| 34 | L33 × 20% |
| — | If L14 is zero or blank, skip 35–37 and go to 38 |
| 35 | L17 + L32 + L33 |
| 36 | L12 − L35 |
| 37 | L36 × 25% |
| 38 | L18 + L31 + L34 + L37 |
| 39 | If L12 ≤ $239,100 ($119,550 MFS): L12 × 26%; otherwise L12 × 28% − $4,782 ($2,391 MFS) |
| 40 | Smaller of L38 or L39 → line 7 |

Lines 13–15: if (1) any Form 8949/Schedule D gain or loss differs for AMT (basis differences, ISO, AMT capital loss carryover), (2) no QDCG/Schedule D Tax Worksheet was completed because Form 1040 line 15 is zero, or (3) a K-1 (Form 1041) shows box 12 code B–F, an AMT Schedule D and AMT versions of the worksheets (lines 2–4 of QDCG, or 2–13 of Schedule D Tax Worksheet) must be prepared; otherwise use regular-tax amounts.

### 10.4 Form 8801 — Credit for Prior Year Minimum Tax (summary)

Source: Form 8801 (2025) ("Created 11/12/25"); Instructions for Form 8801 (2025) (22-Dec-2025). The 2025 form uses **2024** AMT amounts.

**Exclusion vs. deferral items** (instructions): AMT is caused by two types of adjustments and preferences. *Deferral items* (e.g., depreciation) "generally don't cause a permanent difference in taxable income over time"; *exclusion items* (e.g., the standard deduction) do. "The minimum tax credit is allowed only for the AMT caused by deferral items."

Exclusion items are **only**: certain itemized deductions (including investment interest expense reported on Schedule E), certain tax-exempt interest, depletion, the sec. 1202 exclusion, the standard deduction, and other adjustments related to exclusion items — i.e., **2024 Form 6251 lines 2a (taxes/standard deduction), 2b (tax refund), 2c (investment interest), 2d (depletion), 2g (private activity bond interest), 2h (QSBS)**, plus the K-1 (Form 1041) box 12 code J amount (instead of line 2j) and any line 3 adjustments related to exclusion items. Everything else on Form 6251 is a deferral item: 2i (ISO exercise), 2k (disposition of property), 2l (post-1986 depreciation), 2m (passive activities), 2n (loss limitations), 2o–2t (circulation, long-term contracts, mining, R&E, installment sales, IDCs), and the ATNOLD mechanics (2e/2f are handled through line 1 and the line 3 MTCNOLD).

**Part I — Net minimum tax on exclusion items** (2024 constants):

| Line | Arithmetic |
|---|---|
| 1 | Combine lines 1 and 2e of 2024 Form 6251 |
| 2 | Adjustments and preferences treated as exclusion items (2024 Form 6251 lines 2a, 2b, 2c, 2d, 2g, 2h, etc.) |
| 3 | (Minimum tax credit net operating loss deduction) |
| 4 | Combine L1–L3; if zero or less, −0− here and on L15, go to Part II. (2024 MFS over $875,950: add 25% of excess, max additional $66,650 at $1,142,550) |
| 5 | 2024 exemption: $133,300 MFJ/QSS; $85,700 S/HOH; $66,650 MFS; estates and trusts $29,900 |
| 6 | 2024 phase-out threshold: $1,218,700 MFJ/QSS; $609,350 S/HOH/MFS; estates and trusts $99,700 |
| 7 | L4 − L6; if zero or less −0− here and on L8, go to L9 |
| 8 | L7 × 25% |
| 9 | L5 − L8; −0− floor |
| 10 | L4 − L9; if zero or less, −0− here and on L15, go to Part II |
| 11 | Tax on L10: Part III (line 55) if 2024 capital gains/qualified dividends; otherwise L10 × 26% if ≤ $232,600 ($116,300 MFS), else L10 × 28% − $4,652 ($2,326 MFS) |
| 12 | Minimum tax foreign tax credit on exclusion items |
| 13 | Tentative minimum tax on exclusion items = L11 − L12 |
| 14 | 2024 Form 6251 line 10 (regular tax) |
| 15 | Net minimum tax on exclusion items = L13 − L14; −0− floor |

**Part II — Minimum tax credit and carryforward to 2026:**

| Line | Arithmetic |
|---|---|
| 16 | 2024 Form 6251 line 11 (2024 AMT) |
| 17 | Amount from L15 |
| 18 | L16 − L17 (may be negative) — the AMT attributable to deferral items |
| 19 | 2024 credit carryforward (2024 Form 8801 line 26) |
| 20 | 2024 unallowed qualified electric vehicle credit |
| 21 | Combine L18–L20. If zero or less, stop (no credit or carryforward; don't file) |
| 22 | 2025 regular income tax liability minus allowable credits = Form 1040 line 16 + Schedule 2 line 1z − (Form 1040 line 19 + Schedule 3 lines 1 through 6z, not including line 6b or the Form 8912 credit on 6k); −0− floor |
| 23 | 2025 Form 6251 line 9 (2025 tentative minimum tax) |
| 24 | L22 − L23; −0− floor |
| 25 | **Minimum tax credit** = smaller of L21 or L24 → Schedule 3 line 6b |
| 26 | Credit carryforward to 2026 = L21 − L25 |

Part III (lines 27–55) recomputes the capital-gains-rate tax on line 10 using 2024 constants (not transcribed).

---

## 11. Schedule 8812 (2025) — CTC, ODC, ACTC

Source: Schedule 8812 (Form 1040) 2025 ("Created 7/30/25"); 2025 Instructions for Schedule 8812 (i1040s8, 23-Jan-2026).

2025 amounts: **$2,200** per qualifying child under 17 with the required SSN; **$500** per other dependent; refundable ACTC cap **$1,700** per qualifying child; earned income threshold **$2,500** at 15%; phase-out thresholds **$400,000** MFJ / **$200,000** all others; phase-out $50 per $1,000 (5%) of MAGI over the threshold, rounded up to the next $1,000. Taxpayer (one spouse if MFJ) must have an SSN valid for employment issued before the return due date (new for 2025).

**Part I — Child Tax Credit and Credit for Other Dependents**

| Line | Arithmetic |
|---|---|
| 1 | Form 1040 line 11a (AGI) |
| 2a | Income from Puerto Rico that you excluded |
| 2b | Form 2555 lines 45 and 50 |
| 2c | Form 4563 line 15 |
| 2d | 2a + 2b + 2c |
| 3 | L1 + L2d (MAGI) |
| 4 | Number of qualifying children under age 17 with the required SSN |
| 5 | L4 × $2,200 |
| 6 | Number of other dependents (incl. qualifying children not under 17 or without the required SSN; not self/spouse; must be U.S. citizen, national, or resident alien) |
| 7 | L6 × $500 |
| 8 | L5 + L7 |
| 9 | $400,000 MFJ; $200,000 all other filing statuses |
| 10 | L3 − L9. If zero or less, −0−. If more than zero and not a multiple of $1,000, **round up to the next multiple of $1,000** (e.g., $425 → $1,000; $1,025 → $2,000) |
| 11 | L10 × 5% (0.05) |
| 12 | Is L8 > L11? No → STOP, no CTC/ODC/ACTC. Yes → L8 − L11 |
| 13 | Amount from Credit Limit Worksheet A |
| 14 | **CTC and ODC** = smaller of L12 or L13 → Form 1040 line 19 |

If L12 > L14, the ACTC may be available (complete Form 1040 through line 27a and Schedule 3 line 11 first).

**Part II-A — Additional Child Tax Credit for All Filers** (not available if Form 2555 is filed)

| Line | Arithmetic |
|---|---|
| 15 | Reserved for future use |
| 16a | L12 − L14. If zero, stop — no ACTC |
| 16b | Number of qualifying children under 17 with the required SSN (same as L4) × **$1,700**. If zero, stop |
| 17 | Smaller of L16a or L16b |
| 18a | Earned income (Earned Income Chart / Earned Income Worksheet) |
| 18b | Nontaxable combat pay |
| 19 | Is L18a > $2,500? No → leave blank, enter −0− on L20. Yes → L18a − $2,500 |
| 20 | L19 × 15% (0.15) |
| — | Is L16b **$5,100 or more** (i.e., 3+ qualifying children)? **No:** (bona fide Puerto Rico residents go to L21) otherwise skip Part II-B and enter the smaller of L17 or L20 on L27. **Yes:** if L20 ≥ L17, skip Part II-B and enter L17 on L27; otherwise go to L21 |

**Part II-B — Certain filers with three or more qualifying children and bona fide residents of Puerto Rico**

| Line | Arithmetic |
|---|---|
| 21 | Withheld social security, Medicare, and Additional Medicare taxes from Form(s) W-2 boxes 4 and 6 (both spouses if MFJ) (Additional Medicare Tax and RRTA Tax Worksheet if applicable) |
| 22 | Schedule 1 line 15 + Schedule 2 line 5 + Schedule 2 line 6 + Schedule 2 line 13 |
| 23 | L21 + L22 |
| 24 | Form 1040 line 27a (EIC) + Schedule 3 line 11 (excess SS/RRTA withheld) (1040-NR: Schedule 3 line 11 only) |
| 25 | L23 − L24; −0− floor |
| 26 | Larger of L20 or L25; then enter the smaller of L17 or L26 on L27 |

**Part II-C**

| Line | Arithmetic |
|---|---|
| 27 | **Additional child tax credit** → Form 1040 line 28 |

**Credit Limit Worksheet A** (instructions p. 4)

| Line | Arithmetic |
|---|---|
| 1 | Form 1040 line 18 (tax + Schedule 2 line 3) |
| 2 | Sum of Schedule 3 lines 1, 2, 3, 4, 5b, 6d, 6f, 6l, and 6m |
| 3 | L1 − L2 |
| 4 | −0− unless Credit Limit Worksheet B is required; otherwise the amount from Worksheet B line 15. (Worksheet B required only if **all** apply: claiming mortgage interest credit (Form 8396), adoption credit (Form 8839), residential clean energy credit (Form 5695 Part I), or DC first-time homebuyer credit (Form 8859); not filing Form 2555; Schedule 8812 line 4 > 0) |
| 5 | L3 − L4 → Schedule 8812 line 13 |

**Credit Limit Worksheet B** (p. 5–6): 1 = Sch 8812 L12; 2 = number of qualifying children × $1,700; 3 = earned income (Earned Income Worksheet line 7); 4 = L3 − $2,500 if L3 > $2,500 (else blank; L5 = 0; go to L6); 5 = L4 × 15%; 6 = is L2 ≥ $5,100? No → (PR residents with L5 < L1 go to L7) otherwise L11 = 0, go to L12. Yes → if L5 ≥ L1, L11 = 0, go to L12; otherwise go to L7; 7 = SS + Medicare tax withheld (W-2 boxes 4 and 6); 8 = Schedule 1 line 15 + Schedule 2 lines 5, 6, 13; 9 = L7 + L8; 10 = Form 1040 line 27a + Schedule 3 line 11; 11 = L9 − L10 (−0− floor); 12 = larger of L5 or L11; 13 = smaller of L2 or L12; 14 = if L13 > L1 → −0−, else L1 − L13; 15 = Schedule 3 lines 5a + 6c + 6g + 6h → Worksheet A line 4. As printed: after line 14 the worksheet says "Next, figure the amount of any of the following credits that you are claiming" (mortgage interest credit, adoption credit, residential clean energy credit, DC first-time homebuyer credit) "Then, go to line 15"; line 15 (the total of those credits as entered on Schedule 3) goes to Worksheet A line 4. Line 14 is the tentative nonrefundable CTC remaining after the refundable ACTC; the worksheet text does not itself say how line 14 feeds those other credits' own limit worksheets (**UNVERIFIED** — see the Form 8396/8839/5695/8859 credit limit worksheets).

**Earned Income Worksheet** (line 18a when not taking the EIC, or using an optional SE method): 1a = Form 1040 line 1z; 1b = nontaxable combat pay; 2a = statutory employee income (Schedule C line 1); 2b = Schedule C line 31 and K-1 (Form 1065) box 14 code A (nonfarm); 2c = Schedule F line 34 and farm K-1 box 14 code A; 2d = Schedule SE line 15 if farm optional method; 2e = if 2c is a profit, smaller of 2c or 2d (if 2d applies), else 2c / the loss from 2c; 3 = 1a + 1b + 2a + 2b + 2e (if zero or less, stop — earned income is 0); 4 = excluded Medicaid waiver payments (Schedule 1 line 8s) not elected into earned income; 5 = Schedule 1 line 15; 6 = L4 + L5; 7 = L3 − L6 → line 18a. If taking the EIC: earned income from EIC Worksheet B line 4b / EIC Step 5, plus nontaxable combat pay not elected.

---

## 12. Form 8582 (2025) — Passive Activity Loss Limitations

Source: Form 8582 (2025) ("Created 5/8/25"); Instructions for Form 8582 (2025) (i8582, 26-Nov-2025). **The 2025 form has no numbered worksheets; it uses Parts IV–IX on the face of the form instead** (Part IV = rental real estate with active participation; Part V = all other passive activities; Part VI = allocation of the special allowance; Part VII = allocation of unallowed losses; Part VIII = allowed losses; Part IX = activities with losses reported on two or more forms). These correspond, in order, to the former Worksheets 1–6 (correspondence to the old worksheet numbers is from prior-year forms, not stated in the 2025 instructions — **UNVERIFIED**). Prior-year unallowed commercial revitalization deductions (CRD) are folded into line 3.

### 12.1 Part I — 2025 Passive Activity Loss (complete Parts IV and V first)

| Line | Arithmetic |
|---|---|
| **Rental real estate activities with active participation** | |
| 1a | Activities with net income — Part IV column (a) total |
| 1b | (Activities with net loss — Part IV column (b) total) |
| 1c | (Prior years' unallowed losses — Part IV column (c) total) |
| 1d | Combine 1a, 1b, 1c |
| **All other passive activities** | |
| 2a | Activities with net income — Part V column (a) total |
| 2b | (Activities with net loss — Part V column (b) total) |
| 2c | (Prior years' unallowed losses — Part V column (c) total) |
| 2d | Combine 2a, 2b, 2c |
| 3 | Combine 1d and 2d and subtract any prior-year unallowed CRD. **If zero or more: stop — all losses are allowed, including prior-year unallowed losses on 1c/2c.** If a loss: if line 1d is a loss → Part II; if line 2d is a loss and 1d is zero or more → skip Part II, go to line 10 |

Caution: MFS filers who lived with their spouse at any time during the year do not complete Part II (go to line 10) and must list rental real estate in Part V, not Part IV.

### 12.2 Part II — Special Allowance for Rental Real Estate Activities With Active Participation (all amounts positive)

| Line | Arithmetic |
|---|---|
| 4 | Smaller of the loss on line 1d or the loss on line 3 |
| 5 | **$150,000** (**$75,000** if MFS and lived apart from spouse all year) |
| 6 | Modified adjusted gross income, but not less than zero. If L6 ≥ L5, skip 7 and 8 and enter −0− on L9 |
| 7 | L5 − L6 |
| 8 | L7 × 50%; not more than **$25,000** (**$12,500** if MFS and lived apart all year) |
| 9 | Smaller of L4 or L8 (plus worksheet line D if prior-year unallowed CRD is included in line 3) |

**Line 6 MAGI definition** (instructions p. 11): combine all the amounts used to figure AGI, **except don't take into account**:
- any passive activity loss as defined in sec. 469(d)(1);
- any rental real estate loss allowed to real estate professionals;
- the taxable amount of social security and tier 1 railroad retirement benefits;
- deductible contributions to traditional IRAs and sec. 501(c)(18) pension plans;
- the deduction for the deductible part of self-employment taxes;
- the exclusion of interest from series EE and I U.S. savings bonds used for higher education;
- the exclusion of amounts received under an employer's adoption assistance program;
- the student loan interest deduction; or
- the deduction allowed for foreign-derived intangible income and global intangible low-taxed income.

Include portfolio income and expenses clearly and directly allocable to it; include income treated as nonpassive (e.g., overall gain from a PTP, recharacterized passive income); include any overall loss from the entire disposition of a passive activity (a nonpassive loss). Example in the instructions: AGI $92,000 with $5,500 taxable social security → MAGI $86,500.

Phase-out: full $25,000 at MAGI ≤ $100,000 ($50,000 MFS-apart); 50% of ($150,000 − MAGI) between; none at ≥ $150,000 ($75,000 MFS-apart). Active participation requires ≥ 10% ownership (by value) at all times; limited partners don't actively participate.

### 12.3 Part III — Total Losses Allowed

| Line | Arithmetic |
|---|---|
| 10 | Income, if any, on lines 1a and 2a (1a + 2a) |
| 11 | **Total losses allowed from all passive activities for 2025** = L9 + L10 |

### 12.4 Parts IV and V — activity listings (feed Part I)

Per activity: column (a) current-year net income; (b) current-year net loss; (c) prior-years' unallowed loss (**from Part VII, column (c), of the 2024 Form 8582** — or Part IX column (d)); (d) overall gain or (e) overall loss = combination of (a)–(c). If an activity has net income on one form and a net loss on another (e.g., Schedule E income $1,000 and Form 4797 loss $4,500), enter the amounts separately in (a) and (b). Totals of (a), (b), (c) go to lines 1a–1c (Part IV) or 2a–2c (Part V).

- **Part IV**: rental real estate with active participation. A prior-year unallowed loss goes in Part IV column (c) only if the taxpayer actively participated in **both** the year the loss arose and the current year; otherwise it goes in Part V.
- **Part V**: passive trade or business activities; rental real estate not qualifying for the special allowance; rentals other than real estate; prior-year unallowed CRD from non-real-estate activities.

Activities with an **overall gain** (column (d)): report all income and losses (columns (a), (b), (c)) in full on the normal forms. Activities with an **overall loss** (column (e)) share the allowed loss via Parts VI–IX.

### 12.5 Part VI — allocation of the special allowance (use only if Part II line 9 ≠ 0)

List each Part IV activity with an overall loss (column (e)), and the form/schedule and line where the loss is reported.

| Column | Arithmetic |
|---|---|
| (a) Loss | Overall loss from Part IV column (e) |
| (b) Ratio | Activity's column (a) ÷ total of column (a) (ratios sum to 1.00) |
| (c) Special allowance | Ratio × Part II line 9 (total must equal line 9) |
| (d) | (a) − (c) → carried to Part VII column (a). If total (c) = total (a), the Part IV losses are allowed in full and nothing goes to Part VII |

### 12.6 Part VII — Allocation of Unallowed Losses

List every activity with an overall loss in Part V column (e), plus the Part VI column (d) remainders (or Part IV column (e) losses if Part VI wasn't needed).

| Column | Arithmetic |
|---|---|
| (a) Loss | From Part VI column (d) and Part V column (e) |
| (b) Ratio | Activity's (a) ÷ total (a) (sum = 1.00) |
| (c) Unallowed loss | Ratio × C, where A = Part I line 3 (as a positive amount), B = Part II line 9, **C = A − B** (total unallowed loss) |

Column (c) is the unallowed loss for each activity — the carryforward that becomes next year's "prior years' unallowed loss" (column (c) of Parts IV/V).

### 12.7 Part VIII — Allowed Losses (activity's loss reported on one form/schedule)

| Column | Arithmetic |
|---|---|
| (a) Loss | Net loss plus prior-year unallowed loss for the activity = Part IV/V columns (b) + (c) |
| (b) Unallowed loss | From Part VII column (c) |
| (c) Allowed loss | (a) − (b) → reported on the normal form/schedule, together with the activity's column (a) income from Part IV/V |

### 12.8 Part IX — Activities with losses reported on two or more forms or schedules (or separately identified, e.g., 28%-rate vs. other capital losses)

One Part IX per activity; one block per form/schedule (Schedules C, E, F; Form 8949 Parts I and II (28% and non-28%); Forms 4684 Sec. B, 4797 Parts I and II, 4835).

| Item | Arithmetic |
|---|---|
| Line 1a, col (a) | Net loss plus prior-year unallowed loss from that form/schedule |
| Line 1b, col (a) | Net income from the activity reported on that same form/schedule |
| Line 1c, col (b) | 1a − 1b; −0− floor |
| Col (c) Ratio | Each column (b) ÷ total column (b) (sum = 1.00) |
| Col (d) Unallowed loss | Ratio × the activity's unallowed loss from Part VII column (c) (−0− where column (b) is −0−) |
| Col (e) Allowed loss | Line 1a column (a) − column (d) |

### 12.9 How prior-year unallowed losses enter, and other rules

- Prior-year unallowed losses (2024 Form 8582 Part VII col (c) / Part IX col (d)) are entered by activity in column (c) of Part IV or V, flow to lines 1c/2c, and are treated exactly like current-year losses in the allocation: the unallowed amount for the year is re-allocated pro rata across all loss activities by overall loss (not FIFO by year).
- Entire disposition of an activity to an unrelated party in a fully taxable transaction: losses allocable to the activity (including prior-year unallowed) are not limited. If combining all the activity's income and losses gives an overall loss, don't put the activity on Form 8582 — all losses are allowed. If an overall gain, report it in Part IV or V (former passive activity with overall gain: don't use Form 8582). Installment-method dispositions release suspended loss in the ratio (gain recognized in the current year ÷ unrecognized gain at the beginning of the year).
- Ordering with other limits ("Coordination With Other Limitations"): basis limits, then at-risk (Form 6198), then passive (Form 8582); allowed passive losses may then be limited by sec. 1211 capital loss limits; finally the excess business loss limitation (Form 461), with any disallowed amount treated as an NOL carryforward.
- 2025 "What's New": only the new sec. 174A reference.

---

## 13. Form 7203 — S Corporation Shareholder Stock and Debt Basis Limitations

Source: Form 7203 (**Rev. December 2022**, the revision still current for 2025 returns) and Instructions for Form 7203 (Rev. December 2022). One form per shareholder (separate forms for each spouse) per S corporation (and per stock block if applicable).

Header items: A corporation name; B EIN; C stock block; D how stock was acquired ((1) original shareholder (2) purchased (3) inherited (4) gift (5) other); E checkbox — Regulations section 1.1367-1(g) election in effect.

### 13.1 Part I — Shareholder Stock Basis

| Line | Arithmetic |
|---|---|
| 1 | Stock basis at the beginning of the corporation's tax year (never less than zero; no debt basis here) |
| 2 | Basis from capital contributions made or additional stock acquired during the year |
| 3a | Ordinary business income (losses go in Part III) |
| 3b | Net rental real estate income (losses in Part III) |
| 3c | Other net rental income (losses in Part III) |
| 3d | Interest income |
| 3e | Ordinary dividends |
| 3f | Royalties |
| 3g | Net capital gains (losses in Part III) |
| 3h | Net section 1231 gain (losses in Part III) |
| 3i | Other income (losses in Part III) |
| 3j | Excess depletion adjustment (not oil and gas) |
| 3k | Tax-exempt income (K-1 box 16 codes A and B) |
| 3l | Recapture of business credits |
| 3m | Other items that increase stock basis |
| 4 | Sum of 3a through 3m |
| 5 | **Stock basis before distributions** = L1 + L2 + L4 |
| 6 | Distributions (excluding dividend distributions) — K-1 box 16 code D. **If L6 > L5, the excess (L6 − L5) is reported as capital gain on Form 8949 and Schedule D** |
| 7 | Stock basis after distributions = L5 − L6. If zero or less: −0−, skip lines 8–14, and enter −0− on line 15 |
| 8a | Nondeductible expenses (K-1 box 16 code C) |
| 8b | Depletion for oil and gas |
| 8c | Business credits (sections 50(c)(1) and (5)) |
| 9 | 8a + 8b + 8c |
| 10 | **Stock basis before loss and deduction items** = L7 − L9. If zero or less: −0−, skip lines 11–14, enter −0− on line 15 |
| 11 | Allowable loss and deduction items = line 47 column (c) (can't exceed L10) |
| 12 | Debt basis restoration (the net increase applied on line 23) |
| 13 | Other items that decrease stock basis (incl. basis of stock sold/redeemed; and, if a Reg. 1.1367-1(g) election is in effect, the nondeductible items that would otherwise be on lines 8a–8c) |
| 14 | L11 + L12 + L13 |
| 15 | **Stock basis at the end of the corporation's tax year** = L10 − L14; −0− floor |

**Stock basis ordering** (instructions "Basis Limitations", "in the order listed"):
1. **Increase** for all income items (including tax-exempt income) and excess depletion (income must be reported on the return to increase basis).
2. **Decrease (not below zero) for distributions** (box 16 code D), other than the portion exceeding stock basis.
3. **Decrease (not below zero) for nondeductible expenses** and oil and gas depletion (to the extent of the shareholder's share of the property's basis).
4. **Decrease (not below zero) for losses and deductions.**

Election (Reg. 1.1367-1(g), box E): apply (4) before (3); if made, nondeductible amounts exceeding stock and debt basis carry to the following year (without the election, **nondeductible expenses in excess of stock and debt basis do not carry forward**). The election applies to the election year and all future years.

**Distributions in excess of stock basis:** the excess over line 5 (basis after income increases but *before* nondeductible expenses and losses) is capital gain (Form 8949/Schedule D — long- or short-term per stock holding period); the gain does not increase stock basis. **Distributions never reduce debt basis**, and debt basis does not shelter distributions.

### 13.2 Part II — Shareholder Debt Basis

Each formal note gets its own column (a)/(b)/(c); (d) total. Open-account debt is netted annually (net advance or net repayment at year end); an open account with a year-end balance over **$25,000** is treated as a formal note from the beginning of the next tax year. Guaranteed/co-signed loans give basis only to the extent the shareholder actually pays on the guarantee.

Section A — Amount of Debt

| Line | Arithmetic |
|---|---|
| 16 | Loan balance at the beginning of the corporation's tax year |
| 17 | Additional loans (new formal notes; net open-account advances) |
| 18 | Loan balance before repayment = L16 + L17 |
| 19 | Principal portion of debt repayment (no interest) |
| 20 | Loan balance at end of year = L18 − L19 |

Section B — Adjustments to Debt Basis

| Line | Arithmetic |
|---|---|
| 21 | Debt basis at the beginning of the corporation's tax year |
| 22 | Amount from L17 |
| 23 | **Debt basis restoration.** Applies only if debt basis was previously reduced (L21 < L16). Restored only by a **net increase** = Line 4 − line 6 − line 9 − line 13 (as applicable) − line 47(a) − line 47(b). Limited to the amount needed to restore basis to the face of the loan (L16 − L21). With multiple debts: first to any debt repaid during the year to the extent needed to offset gain otherwise realized, then to each debt in proportion to its reduced basis (Reg. 1.1367-2(c)). The restoration amount is also entered on line 12 (reducing stock basis) |
| 24 | Debt basis before repayment = L21 + L22 + L23 |
| 25 | L24 ÷ L18 (ratio) |
| 26 | Nontaxable debt repayment = L25 × L19 |
| 27 | Debt basis before nondeductible expenses and losses = L24 − L26 |
| 28 | Nondeductible expenses and oil and gas depletion deductions in excess of stock basis = smaller of (L9 − L7) or L27 (with a 1.1367-1(g) election: smaller of the election portion of line 13 or L27) |
| 29 | Debt basis before losses and deductions = L27 − L28; −0− floor |
| 30 | Allowable losses in excess of stock basis = line 47 column (d) (total column; if more than one loan, the reduction is prorated to the loans by relative loan basis — Reg. 1.1367-2(b)(3)) |
| 31 | **Debt basis at the end of the corporation's tax year** = L29 − L30; −0− floor |

Section C — Gain on Loan Repayment

| Line | Arithmetic |
|---|---|
| 32 | Repayment = L19 |
| 33 | Nontaxable repayments = L26 |
| 34 | Reportable gain = L32 − L33. Formal note → **capital gain** (Form 8949/Schedule D). Open account debt → **ordinary gain** (Form 4797). Gain recognized on repayment does not increase basis |

### 13.3 Part III — Shareholder Allowable Loss and Deduction Items

Rows: 35 ordinary business loss; 36 net rental real estate loss; 37 other net rental loss; 38 net capital loss; 39 net section 1231 loss; 40 other loss; 41 section 179 deductions; 42 charitable contributions; 43 investment interest expense; 44 section 59(e)(2) expenditures; 45 other deductions; 46 foreign taxes paid or accrued; **47 total loss** (column (c) total → line 11; column (d) total → line 30).

| Column | Arithmetic |
|---|---|
| (a) Current year losses and deductions | From Schedule K-1 (Form 1120-S) |
| (b) Carryover amounts | Column (e) from the previous year (losses suspended for lack of basis) |
| (c) Allowable loss from stock basis | If L10 is zero, skip. If L10 ≥ total (a)+(b) (line 47): each line = (a) + (b). If L10 < total (a)+(b): **pro rata** — each line = L10 × [(a)+(b) for that line ÷ total (a)+(b)]. Total can't exceed L10 |
| (d) Allowable loss from debt basis | If L29 is zero, skip. If line 47 column (c) < L10, skip. If L29 ≥ total [(a)+(b)−(c)]: each line = (a) + (b) − (c). Otherwise **pro rata** share of L29 by each line's (a)+(b)−(c). Total can't exceed L29 |
| (e) Carryover amounts | (a) + (b) − (c) − (d) for each line — carried forward indefinitely, character retained |

Allocation rule (Reg. 1.1366-2(a)(4)–(5)): when stock plus debt basis is insufficient and there is more than one type of loss or deduction, the allowed amount is allocated **pro rata across all loss/deduction items** (current-year plus carryover), stock basis first, then debt basis. Allowed amounts are then reported on the return subject to at-risk (Form 6198), passive (Form 8582), and excess business loss (Form 461) limits. If all stock is disposed of, suspended losses are generally lost (Reg. 1.1366-2(a)(6)).

---

## 14. Partner's basis — "Worksheet for Adjusting the Basis of a Partner's Interest in the Partnership"

Source: Partner's Instructions for Schedule K-1 (Form 1065) (2025) (i1065sk1, 17-Dec-2025), "Basis Limitations" pp. 3–7. Order of limitations for partners: **basis → at-risk → passive activity → excess business loss.** A partner may claim losses (including capital losses) only to the extent of adjusted (outside) basis at the end of the partnership's tax year; the item L capital account analysis on the K-1 can't be used as basis. Charitable contributions (partner's share of adjusted basis of property contributed) and foreign taxes are subject to the sec. 704(d) limit for partnership years beginning after 2017.

**Part I — Partner Basis**

| Line | Label / arithmetic |
|---|---|
| 1 | Adjusted basis at the beginning of the tax year (not less than zero) |
| **Section A — Increases** | |
| 2 | Acquisitions of partnership interests and contributions of money and property (purchase price; cash contributed; adjusted basis of property contributed net of associated liabilities; FMV of interest received for services included in income) |
| 3a | Partner's share of liabilities at the end of the year (K-1 item K1 ending) |
| 3b | Partner's share of liabilities at the beginning of the year (K-1 item K1 beginning) |
| 3c | 3a − 3b |
| 3d | Partnership liabilities assumed by the partner during the tax year |
| 3e | Increase in liabilities = 3c + 3d (if negative, enter on line 9a instead) |
| 4a | Ordinary business income |
| 4b | Net rental real estate income |
| 4c | Other net rental income |
| 4d | Interest income |
| 4e | Ordinary dividends |
| 4f | Dividend equivalents |
| 4g | Royalties |
| 4h | Net short-term capital gain |
| 4i | Net long-term capital gain |
| 4j | Net section 1231 gain |
| 4k | Other income |
| 4l | Tax-exempt income |
| 4m | Other increases to basis |
| 4n | BIE (business interest expense, as a positive; box 20 code N, or if less the amount by which BIE reduced positive income in boxes 1–3) |
| 4o | Total increases = 4a through 4n (only positive K-1 amounts; negatives go on lines 8–15) |
| 5 | Gain recognized on contributions of property during the year |
| 6 | Excess depletion adjustment (other than oil and gas) |
| 7 | **Total basis before decreases** = L1 + L2 + L3e + L4o + L5 + L6 |
| **Section B — Decreases (entered as negatives)** | |
| 8a | Cash and marketable securities distributed |
| 8b | Distribution subject to section 737 |
| 8c | Other property distributed (partnership's adjusted basis in the property or, if less, remaining outside basis) |
| 8d | Total distributions = 8a + 8b + 8c |
| 9a | Decrease in partner's share of liabilities (the negative 3c + 3d amount) |
| 9b | Partner's liabilities assumed by the partnership during the tax year |
| 9c | Decrease in liabilities = 9a + 9b |
| 10 | Total distributions and decrease in liabilities = 8d + 9c |
| 11a | **Basis after distributions** = L7 + L10. If negative, enter −0− on 11a and the amount as a positive on 11b |
| 11b | **Gain on distributions in excess of basis** (taxable; reported on the return) |

**Part II — Allowable Loss and Deduction Items (entered as negatives)**

Columns for lines 12–13: A current-year distributive share; B prior-year carryforward amount; C total of A and B; D amount reducing basis; E suspended carryforward.

| Line | Label / arithmetic |
|---|---|
| 12 | Nondeductible expenses (K-1 box 18) |
| 13 | Depletion for oil and gas (not exceeding allocable share of the property's adjusted basis) |
| — | Column D: if (L12 + L13, column C) ≤ L11a, D = C for each; otherwise **allocate the remaining basis (L11a) proportionately** between lines 12 and 13. Column E = C − D |
| 14 | **Basis after nondeductible expenses and depletion** = L11a reduced by lines 12 and 13, column D |

Columns for lines 15a–15s: A current-year distributive share; B prior-year carryforward; C total; D allowable loss and deductions; E disallowed loss carryforward.

| Line | Label |
|---|---|
| 15a | Ordinary business loss (excluding BIE) |
| 15b | Net rental real estate loss (excluding BIE) |
| 15c | Other net rental loss (excluding BIE) |
| 15d | Foreign taxes paid or accrued |
| 15e | Net short-term capital loss |
| 15f | Net long-term capital loss |
| 15g | Net section 1231 loss |
| 15h | Other losses |
| 15i | Section 179 deduction (full share even if not all deductible) |
| 15j | Charitable contributions |
| 15k | Investment interest expense |
| 15l | Deductions (royalty income) |
| 15m | Section 59(e)(2) |
| 15n | EBIE (excess business interest expense) |
| 15o | Deductions — portfolio (other) |
| 15p | All other |
| 15q | BIE (box 20 code N) |
| 15r | Other decreases to basis |
| 15s | Subtotal (15a through 15r) |
| 15t | Total deductions and losses (15a through 15r, column C) |
| — | Column D: if L14 is zero, skip. If L14 ≥ line 15s column C: D = C on every line. If L14 < line 15s column C: **pro rata** — each line's D = L14 × (that line's C ÷ total C). Total D can't exceed L14. Column E = C − D (suspended; carried forward to the next year in which basis is available; character retained) |
| 16 | Allowable deductions and losses = line 15s column D |
| 17 | Unutilized EBIE on sale of partnership interest (basis increase, Reg. 1.163(j)-6(h)(3)) |
| 18 | **Adjusted basis at the end of the tax year** = L14 + L16 + L17 |

Ordering summary: (1) beginning basis + contributions + net liability increase + all income items (incl. tax-exempt) + gain on contribution + excess depletion; (2) distributions and net liability decreases (excess over basis = gain, line 11b); (3) nondeductible expenses and oil-and-gas depletion (pro rata between the two if basis is short); (4) losses and deductions, pro rata by category if basis is short (Reg. 1.704-1(d)). BIE is a separate loss class (lines 15n + 15q): basis allocated to the class absorbs currently deductible BIE (15q) first, then EBIE (15n). Note the difference from Form 7203: partnership liabilities are part of basis (lines 3/9), and for partners distributions reduce basis before nondeductible expenses and losses just as on Form 7203.

---

## 15. Form 6198 — At-Risk Limitations (outline)

Source: Form 6198 (**Rev. November 2025**, "Created 9/9/25") and Instructions for Form 6198 (Rev. November 2025). File if the taxpayer (or a partnership/S corporation in which they hold an interest) has amounts **not at risk** invested in an at-risk activity that incurred a loss. One form per activity.

**Part I — Current Year Profit (Loss) From the Activity, Including Prior Year Nondeductible Amounts**

| Line | Label |
|---|---|
| 1 | Ordinary income (loss) from the activity |
| 2a / 2b / 2c | Gain (loss) from the sale or other disposition of assets used in the activity (or of the interest) reported on Schedule D / Form 4797 / other form or schedule |
| 3 | Other income and gains from the activity, from Schedule K-1 (Form 1065) or (Form 1120-S), not included on lines 1–2c |
| 4 | (Other deductions and losses from the activity, including investment interest expense allowed from Form 4952, not included on lines 1–2c) |
| 5 | Current year profit (loss) = combine lines 1–4 |

Prior-year amounts disallowed under the at-risk rules are included in Part I as current-year deductions (partners/S shareholders add the prior-year disallowed loss to line 1). If line 5 is a profit, the rest of the form generally isn't needed. If line 5 is a loss, the income and gains on lines 1–3 are fully reportable and the deductions and losses are allowable to the extent of that income (instructions: "divide each deduction or loss from the activity by the total loss from the activity on line 5. Then, multiply the total income and gains by this fraction" to find the allowable portion of each item); the excess loss on line 5 is then tested in Part IV.

**Part II — Simplified Computation of Amount at Risk**

| Line | Label |
|---|---|
| 6 | Adjusted basis (sec. 1011) in the activity (or interest) on the first day of the tax year (not less than zero) |
| 7 | Increases for the tax year: net FMV of other property pledged for nonrecourse loans; cash and adjusted basis of property contributed; recourse loans and **qualified nonrecourse financing**; percentage depletion in excess of basis. (Do not include current-year income from lines 1–3) |
| 8 | L6 + L7 |
| 9 | Decreases for the tax year: nonrecourse loans (other than qualified nonrecourse financing) included on line 6; amounts protected against loss (guarantees, stop-loss); amounts borrowed from persons with an interest in the activity or related parties; withdrawals and distributions; nonrecourse liabilities on contributed property. (Do not include current-year deductions from lines 1–4) |
| 10a | L8 − L9 |
| 10b | If L10a > 0, that amount (go to line 20 or complete Part III); otherwise −0− (possible recapture — Pub. 925) |

**Part III — Detailed Computation of Amount at Risk**

| Line | Label |
|---|---|
| 11 | Investment in the activity (or interest) at the effective date (not less than zero) |
| 12 | Increases at effective date |
| 13 | L11 + L12 |
| 14 | Decreases at effective date |
| 15 | Amount at risk: (a) at effective date = L13 − L14 (not less than zero), or (b) from prior-year Form 6198 line 19b (not line 10b) |
| 16 | Increases since (a) effective date or (b) end of prior year |
| 17 | L15 + L16 |
| 18 | Decreases since (a) effective date or (b) end of prior year |
| 19a | L17 − L18 |
| 19b | If L19a > 0, that amount; otherwise −0− (recapture rules) |

**Part IV — Deductible Loss**

| Line | Label |
|---|---|
| 20 | Amount at risk = larger of L10b or L19b |
| 21 | **Deductible loss** = smaller of the line 5 loss (as a positive number) or L20 |

If line 21 comprises more than one deduction/loss item, each is allowed in the ratio (item ÷ total loss on line 5) × line 21; the remainder of each item is disallowed and carried to next year (indefinitely) as a deduction of the activity. The allowed loss is then subject to the passive rules (Form 8582).

---

## 16. Form 461 — Limitation on Business Losses (2025)

Source: Form 461 (2025) ("Created 2/26/25"); 2025 Instructions for Form 461 (10-Dec-2025).

2025 threshold: **$313,000** (**$626,000** joint return) — instructions cite Rev. Proc. 2024-40, sec. 2.32. File if net losses from all trades or businesses exceed the threshold, **or** a loss of more than $156,500 would be reported on any one of lines 1–8. OBBBA (P.L. 119-21) permanently extended the excess business loss disallowance.

| Line | Arithmetic |
|---|---|
| **Part I — Total Income/Loss Items** | |
| 1 | Reserved for future use (leave blank) |
| 2 | Schedule 1 (Form 1040) line 3 (Schedule C business income/loss) |
| 3 | Form 1040 line 7a (capital gain or loss) |
| 4 | Schedule 1 line 4 (other gains/losses, Form 4797) |
| 5 | Schedule 1 line 5 (Schedule E) |
| 6 | Schedule 1 line 6 (Schedule F) |
| 7 | Reserved for future use (leave blank) |
| 8 | Other trade or business income, gain, or loss not reported on lines 1–7 |
| 9 | Combine lines 1 through 8 |
| **Part II — Adjustment for Amounts Not Attributable to Trade or Business** | |
| 10 | Income or gain reported on lines 1–8 that is **not** attributable to a trade or business (incl. capital gains not attributable to a trade or business) |
| 11 | Losses or deductions reported on lines 1–8 that are **not** attributable to a trade or business — entered as a positive number (incl. all capital losses included on line 3) |
| 12 | L10 − L11 |
| **Part III — Limitation on Losses** | |
| 13 | L12 with the sign reversed (negative → positive; positive → negative) |
| 14 | L9 + L13 (net trade or business income or loss) |
| 15 | $313,000 ($626,000 if married filing jointly) |
| 16 | L14 + L15. **If less than zero, this is the excess business loss**: enter it as a positive number on Schedule 1 (Form 1040) line 8p (with "ELA") |

What counts (instructions "Definitions"):
- **Excess business loss** = total deductions from trades or businesses (computed without regard to any sec. 172 NOL deduction or sec. 199A deduction) over total gross income or gains from trades or businesses **plus** the threshold amount.
- **Wages are excluded:** "Such excess losses should be determined without regard to any deductions, gross income, or gains attributable to any trade or business of performing services of an employee." (The form no longer has a wages line — line 1 is reserved — so W-2 wages cannot shelter business losses beyond the threshold.)
- **Capital gains and losses:** losses from sales or exchanges of capital assets are not included in trade or business deductions (add back on line 11). Capital gains counted as business income can't exceed the lesser of (1) capital gain net income computed using only gains and losses attributable to a trade or business, or (2) capital gain net income; non-business capital gains are removed on line 10.
- Trade or business determination for partnership/S corporation interests is made at the entity level; the limitation is applied at the owner level. Schedule E rental and pass-through business income/loss, Schedule C, Schedule F, and business gains on Form 4797/Schedule D are in the computation.
- **Ordering:** at-risk rules first, then passive activity loss rules, then the excess business loss rules (basis limits precede all). Prior-year losses limited under other provisions are included in the year they become allowed.
- **Disallowed amount:** "the excess business loss is treated as a net operating loss (NOL) carryover for subsequent years" (see Form 172) — it becomes part of the NOL carryforward to the following year (subject there to the 80% limit), not a separately tracked sec. 461(l) carryover. Farming losses: apply the EBL limit before any 2-year farm NOL carryback; allocate the threshold first to farming losses.
- Joint returns: one Form 461 for both spouses.

---

## 17. NOL — Form 172 (Rev. December 2024)

Source: Form 172 (December 2024) and Instructions for Form 172 (Rev. December 2024, "for use with Form 172 (Rev. December 2024) or later revision") — this is the revision available on irs.gov on 2026-11-23; there is no separate 2025 revision at irs-prior, and Pub. 536 is no longer published at irs-pdf (404). **Not updated for OBBBA/Schedule 1-A** — see flags below.

### 17.1 Part I — NOL (current-year computation for an individual)

| Line | Arithmetic |
|---|---|
| 1 | Individuals: **AGI minus standard deduction or itemized deductions** (may be negative). (Estates/trusts: taxable income increased by charitable deduction, income distribution deduction, and exemption) |
| 2 | Nonbusiness capital losses before limitation (positive number; exclude sec. 1202 amounts) |
| 3 | Nonbusiness capital gains (without regard to any sec. 1202 exclusion) |
| 4 | If L2 > L3: L2 − L3; otherwise −0− |
| 5 | If L3 > L2: L3 − L2; otherwise −0− |
| 6 | Nonbusiness deductions (positive number) |
| 7 | Nonbusiness income other than capital gains |
| 8 | L5 + L7 |
| 9 | If L6 > L8: L6 − L8; otherwise −0− (excess nonbusiness deductions — added back) |
| 10 | If L8 > L6: L8 − L6; otherwise −0−. **But don't enter more than L5** |
| 11 | Business capital losses before limitation (positive number) |
| 12 | Business capital gains (without regard to any sec. 1202 exclusion) |
| 13 | L10 + L12 |
| 14 | L11 − L13; −0− floor |
| 15 | L4 + L14 |
| 16 | Combined net short-term and long-term capital loss from Schedule D (Form 1040) line 16, as a positive number. If no loss on that line (and no sec. 1202 exclusion), skip lines 16–21 and enter on line 22 the amount from line 15 |
| 17 | Section 1202 exclusion (positive number) |
| 18 | L16 − L17; −0− floor |
| 19 | If line 16 is a loss: smaller of the loss on line 16 or $3,000 ($1,500 MFS) (positive number) |
| 20 | If L18 > L19: L18 − L19; otherwise −0− |
| 21 | If L19 > L18: L19 − L18; otherwise −0− |
| 22 | L15 − L20; −0− floor |
| 23 | NOL deduction for losses from other years (positive number — added back) |
| 24 | **NOL** = combine lines 1, 9, 17, 21, 22, and 23 ("lines 1, 9, 17, and 21 through 23"). If the result is less than zero, that is the NOL; if zero or more, there is no NOL |

Items not allowed in figuring an NOL (instructions p. 2): capital losses in excess of capital gains; the sec. 1202 exclusion; nonbusiness deductions in excess of nonbusiness income; the NOL deduction; **the sec. 199A QBI deduction**. (Line 1 starts from AGI − standard/itemized deductions, so the QBI deduction never enters.)

**Nonbusiness deductions (line 6)** — deductions not connected with a trade or business, including: HSA deduction; Archer MSA deduction; deductions for payments on behalf of a self-employed individual to a SEP, SIMPLE, or qualified plan; IRA deductions; alimony paid; most itemized deductions (except casualty and theft losses from a federally declared disaster and state income tax on trade or business income); **the standard deduction**.

**Business deductions (do not put on line 6):** state income tax on trade or business income (**including wages, salary, and unemployment compensation**); Armed Forces moving expenses; educator expenses; the deductible part of self-employed health insurance and of self-employment tax; rental losses; loss on sale of business real estate or depreciable property; share of business loss from a partnership or S corporation; ordinary loss on sec. 1244 stock or small business investment company stock; itemized casualty and theft losses from a federally declared disaster (even nonbusiness property); loss on sale of accounts receivable (accrual method); interest and litigation expenses on state and federal income taxes related to the business; unrecovered investment in a pension or annuity on a decedent's final return; federal employee sick-leave buy-back.

**Nonbusiness income (line 7):** income not from a trade or business — taxable IRA distributions, pension benefits, social security benefits, annuity income, dividends, interest on investments, share of nonbusiness income from a partnership or S corporation.

**Business income (not on line 7):** **salaries and wages**; self-employment income; unemployment compensation; rental income; gain on sale of business real estate or depreciable property; share of business income from a partnership or S corporation.

Capital loss rule (lines 19–22): nonbusiness capital losses are deductible only up to nonbusiness capital gains; business capital losses only up to business capital gains plus any nonbusiness capital gains remaining after nonbusiness capital losses and excess nonbusiness deductions (line 10).

**Flags for 2025 (UNVERIFIED — the Rev. 12-2024 instructions predate OBBBA):** the instructions do not say how the Schedule 1-A deductions (Form 1040 line 13b: tips, overtime, car loan interest, senior deduction) enter line 1 or line 6. As written, line 1 subtracts only the standard or itemized deduction, so Schedule 1-A deductions would not create or increase an NOL under the form as printed. Confirm against sec. 172(d) as amended and any later Form 172 revision before relying on this.

### 17.2 NOL carryover with an excess business loss (instructions worksheet)

| Line | Arithmetic |
|---|---|
| 1 | Amount from Form 172 "line 33" [sic — the worksheet as printed says line 33; the NOL is on Part I **line 24**], if less than zero (negative number) |
| 2 | Portion of line 1 that was carried back and used (positive number) |
| 3 | Total excess business loss from Form 461 (negative number) |
| 4 | Combine lines 1–3 = NOL to carry over to the next tax year |

### 17.3 Using a carryforward — the 80% limit

- NOLs arising in tax years ending after 2020 can only be carried forward (indefinitely); only the farming-loss portion may be carried back 2 years. Carryback can be waived by election.
- NOL deduction for tax years beginning after December 31, 2020 cannot exceed the sum of: (1) NOLs carried to the year from tax years beginning **before January 1, 2018**; plus (2) the lesser of (a) NOLs carried to the year from tax years beginning **after December 31, 2017**, or (b) **80% of the excess (if any) of taxable income computed without regard to deductions for NOLs, QBI (sec. 199A), or sec. 250, over the NOLs carried to the year from tax years beginning before January 1, 2018.**
- So "taxable income" for the 80% limit = taxable income before the NOL deduction, before the sec. 199A deduction, and before any sec. 250 deduction (i.e., AGI computed without the NOL, less standard/itemized deductions; reduced by pre-2018 NOLs first). A statement showing the 80% computation must be attached.
- The carryforward deduction is entered as a negative on Schedule 1 line 8a. Multiple NOLs are used in the order incurred, earliest first.
- Change in marital/filing status: only the spouse who had the loss can use it; joint NOLs are split by each spouse's separately computed NOL ratio.

### 17.4 Part II — NOL Carryover (modified taxable income; columns per carryback year)

| Line | Arithmetic |
|---|---|
| 1 | NOL deduction (positive number) |
| 2 | Taxable income before the current-year NOL carryback (if shown as zero on the return, refigure **without limiting to zero** and enter as a negative number) |
| 3 | Net capital loss deduction (the net capital loss deducted, per Schedule D; positive) |
| 4 | Section 1202 exclusion (positive) |
| 5 | Qualified business income deduction (positive) |
| 6 | Adjustment to AGI (refigure AGI-dependent items after adding lines 3 and 4 to AGI: passive rental special allowance, taxable social security, IRA deduction, savings bond interest exclusion, adoption assistance exclusion, student loan interest, tuition and fees) |
| 7 | Adjustment to itemized deductions (line 33) |
| 8 | Estates and trusts: exemption amount |
| 9 | **Modified taxable income** = L2 + L3 + L4 + L5 + L6 + L7 + L8; −0− floor |
| 10 | **NOL carryover to the subsequent year** = L1 − L9; −0− floor |
| 11 | AGI before the current-year NOL carryback |
| 12 | L3 + L4 + L5 + L6 |
| 13 | Modified AGI = L11 + L12 |
| 14 | Medical and dental expenses after AGI limitation (Schedule A) |
| 15 | Medical and dental expenses before AGI limitation |
| 16 | L13 × 7.5% |
| 17 | L15 − L16; −0− floor |
| 18 | L14 − L17 |
| 19 | Mortgage insurance premiums (tax years before 2022) |
| 20 | Refigured mortgage insurance premiums |
| 21 | L19 − L20 |
| 22 | Modified AGI from L13 |
| 23 | NOL carryback from a prior year deducted in figuring L11 (positive) |
| 24 | L22 + L23 |
| 25 | Total charitable contributions (Schedule A) |
| 26 | Refigured charitable contributions |
| 27 | L25 − L26 |
| 28 | Casualty and theft losses deduction (Form 4684) |
| 29 | Casualty and theft losses before AGI limitation |
| 30 | L22 × 10% |
| 31 | L29 − L30; −0− floor |
| 32 | L28 − L31 |
| 33 | L18 + L21 + L27 + L32 → line 7 |

Modified taxable income (instructions p. 4): taxable income with (1) no NOL deduction for the NOL being figured or any later NOL; (2) no net capital loss deduction, and the sec. 1202 exclusion added back; (3) no personal exemptions; (4) AGI-sensitive items refigured; never less than zero. The carryover from a year = NOL deduction − modified taxable income. (For carryforward years the form's Part II columns are labeled for carryback years; the same modified-taxable-income computation determines how much of a carryforward is absorbed, together with the 80% limit.)

---

## 18. Form 2210 (2025) — Underpayment of Estimated Tax

Source: Form 2210 (2025) ("Created 10/21/25"); Instructions for Form 2210 (2025) (17-Feb-2026); Form 1040-ES (2026).

### 18.1 Flowchart ("Do You Have To File Form 2210?")

Complete lines 1–7. If line 4 or line 7 < $1,000 → no penalty, don't file. Otherwise complete lines 8–9: if line 6 ≥ line 9 → no penalty (file page 1 only if box E applies). Otherwise a penalty may be owed; file only if a Part II box applies (B, C, or D → must figure the penalty; A or E only → file page 1, the IRS figures the penalty).

### 18.2 Part I — Required Annual Payment

| Line | Arithmetic |
|---|---|
| 1 | 2025 tax after credits = Form 1040 line 22 |
| 2 | Other taxes: Schedule 2 (Form 1040) lines 4, 8 (additional tax on distributions only), 9*, 11, 12, 14, 15, 16, 17a, 17c, 17d, 17e, 17f, 17g, 17h, 17i, 17j, 17l, 17z, and 19. (*Household employment taxes are excluded if no federal income tax was withheld and estimated payments wouldn't otherwise be required.) So SE tax, Additional Medicare Tax, and NIIT are included |
| 3 | (Other payments and refundable credits): EIC; ACTC; refundable American opportunity credit (Form 8863 line 8); refundable adoption credit (Form 8839 line 13); premium tax credit; fuel tax credit; sec. 1341 credit; (and 75% of the applicable net tax liability under a sec. 1062(a) election — Notice 2026-3) |
| 4 | **Current year tax** = combine lines 1, 2, and 3. If less than **$1,000**, stop — no penalty |
| 5 | L4 × 90% (0.90) (66⅔% for farmers and fishers — at least two-thirds of gross income from farming/fishing in 2024 or 2025) |
| 6 | Withholding taxes (Form 1040 line 25d + Schedule 3 line 11); not estimated payments |
| 7 | L4 − L6. If less than **$1,000**, stop — no penalty |
| 8 | Maximum required annual payment based on prior year's tax: **100% of 2024 tax; 110% if 2024 AGI was more than $150,000 ($75,000 if married filing separately for 2025)**. 2024 tax = 2024 Form 1040 line 22 plus the 2024 equivalents of the line 2 "other taxes," minus the 2024 refundable credits (EIC, ACTC, refundable AOTC, PTC, fuel credit, sec. 1341 credit). Leave blank and use line 5 if no 2024 return was filed or 2024 was a short year. Joint 2025 but not 2024: add both spouses' 2024 tax; separate 2025 after joint 2024: your share of the joint tax |
| 9 | **Required annual payment** = smaller of L5 or L8. If L9 ≤ L6 → no penalty |

Exception: no penalty if there was no tax liability for 2024 (12-month year, U.S. citizen or resident all year). (Net sec. 965 liability may be excluded from lines 1 and 8.)

Part II boxes: A request waiver of entire penalty; B waiver of part; C annualized income installment method (Schedule AI); D withholding treated as paid when actually withheld (default: withholding is deemed paid in four equal amounts on the due dates); E joint return for 2024 or 2025 but not both and line 8 < line 5.

### 18.3 Regular method (Part III) — outline. **There is no "short method" on the 2025 form**; the form has only the regular method (Part III Section A + the penalty worksheet in the instructions) and Schedule AI.

Section A — underpayment per installment; columns (a) 4/15/25, (b) 6/15/25, (c) 9/15/25, (d) 1/15/26:

| Line | Arithmetic |
|---|---|
| 10 | Required installment = 25% of line 9 per column (or Schedule AI line 27 if box C) |
| 11 | Estimated tax paid and tax withheld for the period (withholding ¼ per column unless box D). If L11 ≥ L10 in all columns → no penalty |
| 12 | Line 18 overpayment from the previous column |
| 13 | L11 + L12 |
| 14 | Lines 16 + 17 of the previous column |
| 15 | L13 − L14; −0− floor (column (a): amount from L11) |
| 16 | If L15 is zero: L14 − L13; otherwise −0− |
| 17 | Underpayment: if L10 ≥ L15, L10 − L15 |
| 18 | Overpayment: if L15 > L10, L15 − L10 |
| 19 | Penalty = line 14 of the Penalty Worksheet → Form 1040 line 38 |

Penalty Worksheet (instructions p. 7): for each column's underpayment (line 1a), penalty = underpayment × (number of days unpaid in the rate period ÷ 365) × rate, by rate period, with payments applied in the order made to the earliest underpayment first. **2025 rates as printed: 7% (0.07) for all four rate periods** — Rate Period 1: April 16, 2025–June 30, 2025; Period 2: July 1–September 30, 2025; Period 3: October 1–December 31, 2025; Period 4: January 1, 2026–April 15, 2026. Penalty runs to the earlier of the payment date or 4/15/26.

### 18.4 Schedule AI — annualized income installment method (outline)

Periods (a) 1/1–3/31, (b) 1/1–5/31, (c) 1/1–8/31, (d) 1/1–12/31; annualization factors **4, 2.4, 1.5, 1**; applicable percentages **22.5%, 45%, 67.5%, 90%**.

Part I: 1 AGI for the period; 2 factors; 3 = L1 × L2; 4 itemized deductions for the period; 5 factors; 6 = L4 × L5; 7 standard deduction; 8 larger of L6 or L7; 9 deduction for qualified business income; 10 = L8 + L9; 11 = L3 − L10; 12 (−0− for individuals); 13 = L11 − L12 (−0− floor); 14 tax on L13; 15 SE tax from line 36; 16 other taxes (Additional Medicare Tax, NIIT, etc.); 17 = L14 + L15 + L16; 18 credits; 19 = L17 − L18 (−0− floor); 20 applicable percentage; 21 = L19 × L20; 22 total of line 27 in all previous columns; 23 = L21 − L22 (−0− floor); 24 = 25% of Form 2210 line 9; 25 = previous column's (L26 − L27); 26 = L24 + L25; 27 = smaller of L23 or L26 → Part III line 10.

Part II (annualized SE tax): 28 net SE earnings for the period; 29 prorated social security limit **$44,025 / $73,375 / $117,400 / $176,100**; 30 actual wages subject to social security tax for the period; 31 = L29 − L30 (−0− floor); 32 factors **0.496 / 0.2976 / 0.186 / 0.124**; 33 = L32 × smaller of L28 or L31; 34 factors **0.116 / 0.0696 / 0.0435 / 0.029**; 35 = L28 × L34; 36 = L33 + L35 → line 15.

Schedule 1-A and Schedule AI: the form face has no line for Schedule 1-A deductions (line 9 is the QBI deduction only). The line 14 instructions say that P.L. 119-21 "enacted several provisions that may affect your 2025 tax … You may adjust your 2025 taxable income here for any provision you did not account for elsewhere on Form 2210 before calculating your 2025 tax," naming the Schedule 1-A deductions (tips, overtime, car loan interest, enhanced senior deduction) — i.e., reduce the line 13 annualized taxable income by those deductions when figuring line 14.

### 18.5 2026 estimated tax (Form 1040-ES (2026))

General rule: estimated tax is required for 2026 if the taxpayer expects to owe at least **$1,000** after withholding and refundable credits, and expects withholding and refundable credits to be less than the smaller of (a) **90%** of the 2026 tax or (b) **100%** of the 2025 tax (12-month year). **Higher-income rule: 110%** of 2025 tax if 2025 AGI was more than **$150,000** (**$75,000** if 2026 filing status is MFS). Farmers/fishers: 66⅔% instead of 90% (and the 110% rule doesn't apply).

Installment due dates for 2026 (calendar year): **1st — April 15, 2026; 2nd — June 15, 2026; 3rd — September 15, 2026; 4th — January 15, 2027** (the January payment may be skipped if the 2026 return is filed and the balance paid by February 1, 2027).

---

## 19. Form 6252 (2025) — Installment Sale Income

Source: Form 6252 (2025) ("Created 5/28/25"), including its built-in instructions (pp. 2–4); Pub. 537 (2025).

Header: 1 description of property (code 1 timeshare/residential lot; 2 personal-use property; 3 farm property; 4 all other); 2a date acquired; 2b date sold; 3 sold to a related party? (if yes, Part III for year of sale and 2 following years); 4 can the total selling price be determined by the close of the tax year? (No = contingent payment sale).

**Part I — Gross Profit and Contract Price** (complete every year)

| Line | Arithmetic |
|---|---|
| 5 | Selling price including mortgages and other debts (no interest, stated or unstated) |
| 6 | Mortgages, debts, and other liabilities the buyer assumed or took the property subject to |
| 7 | L5 − L6 |
| 8 | Cost or other basis of property sold |
| 9 | Depreciation allowed or allowable |
| 10 | Adjusted basis = L8 − L9 |
| 11 | Commissions and other expenses of sale |
| 12 | Income recapture from Form 4797, Part III |
| 13 | L10 + L11 + L12 |
| 14 | L5 − L13. If zero or less, don't complete the rest of the form (no installment reporting of a loss) |
| 15 | Excluded gain if the property was the main home; otherwise −0− |
| 16 | **Gross profit** = L14 − L15 |
| 17 | L6 − L13; −0− floor (assumed debt in excess of basis — treated as a payment in the year of sale) |
| 18 | **Contract price** = L7 + L17 |

**Part II — Installment Sale Income** (complete every year)

| Line | Arithmetic |
|---|---|
| 19 | **Gross profit percentage** = L16 ÷ L18 (decimal to at least 4 places; in later years use the year-of-sale percentage) |
| 20 | Year of sale: amount from L17; otherwise −0− |
| 21 | Payments received during the year (no interest). A demand note or readily tradable debt counts as a payment; the buyer's other notes do not; pledged-obligation loan proceeds can be deemed payments |
| 22 | L20 + L21 |
| 23 | Payments received in prior years (informational; incl. deemed payments) |
| 24 | **Installment sale income** = L22 × L19 (cannot be less than zero) |
| 25 | Part of line 24 that is ordinary income under the recapture rules (sec. 1252, 1254, 1255 property; not more than L24) |
| 26 | L24 − L25 → Schedule D or Form 4797 (line 4 for sec. 1231 property held > 1 year; line 10 for ordinary; unrecaptured sec. 1250 gain portion via the Schedule D worksheet) |

**Part III — Related Party Installment Sale Income** (lines 27–37): 27 related party identity; 28 second disposition this year?; 29 exception boxes a–e; 30 selling price of property sold by the related party; 31 contract price (line 18, year of first sale); 32 smaller of L30 or L31; 33 total payments received by the end of this year (L22 + L23); 34 = L32 − L33 (−0− floor); 35 = L34 × year-of-first-sale gross profit percentage; 36 ordinary recapture portion; 37 = L35 − L36.

**Depreciation recapture in the year of sale** (line 12 instructions): "Any ordinary income recapture under section 1245 or 1250 (including sections 179 and 291) is **fully taxable in the year of sale even if no payments were received**." Compute on Form 4797 Part III; the recapture is Form 4797 line 31, entered on Form 6252 line 12 and on Form 4797 line 13 (no entry on Form 4797 line 32). Because line 12 is added to basis on line 13, the recapture amount is removed from gross profit and is not taxed again as payments arrive.

**Sec. 453A interest charge.** Interest must be paid on the deferred tax for any obligation arising during the year from an installment sale if (1) the property had a sales price over **$150,000** (all sales that are part of the same transaction are one sale), and (2) the aggregate balance of all nondealer installment obligations arising during, and outstanding at the close of, the tax year is more than **$5 million**; interest continues in later years while such obligations remain outstanding. Exceptions: farm property; personal-use property sold by an individual; real property sold before 1988; personal property sold before 1989. Computation (Pub. 537): interest = deferred tax liability (unrecognized gain at year end × the maximum tax rate in effect — ordinary or capital gain, as appropriate) × applicable percentage ((year-end face amount of obligations outstanding − $5 million) ÷ year-end face amount outstanding) × the sec. 6621(a)(2) underpayment rate in effect for the month in which the tax year ends. It is not figured on Form 6252; individuals report it on Schedule 2 line 15. The related **pledge rule** (sec. 453A(d)) treats net proceeds of debt secured by an installment obligation (sales price over $150,000) as a payment.

**S corporation stock.** The only stock exclusion in the form instructions and Pub. 537 is for "stock or securities traded on an established securities market" (entire gain reported in the year of sale). Gain on a sale of **closely held (non-publicly-traded) S corporation stock is therefore eligible** for the installment method on Form 6252 (it is a sale of a capital asset; no look-through to the corporation's assets). Contrast: on the sale of a **partnership interest**, the gain allocable to unrealized receivables (including depreciation recapture) and inventory cannot be reported on the installment method (Pub. 537 "Sale of Partnership Interest"); and if an S corporation stock sale is treated as an asset sale (e.g., a sec. 338(h)(10)/336(e) election), the asset-level rules (recapture, inventory) apply — the latter point is **UNVERIFIED** from these sources. Sales of depreciable property to a related person (sec. 453(g)) are generally ineligible. Election out: report the full gain on a timely filed return.

---

## 20. IRA deduction worksheet (outline) and Form 8606 (2025)

### 20.1 IRA Deduction Worksheet — Schedule 1, line 20

Source: 2025 Instructions for Form 1040, pp. 97–98. Don't use if MFJ and either spouse contributed to both a traditional and a Roth IRA (use Pub. 590-A), or if social security benefits are received with workplace-plan coverage (Pub. 590-A).

| Line | Arithmetic (columns: (a) your IRA, (b) spouse's IRA) |
|---|---|
| 1a / 1b | Covered by a retirement plan? (you / spouse if MFJ). If "No" for all, skip 2–6 and enter the limit on line 7: **$7,000** if under 50 at end of 2025; **$8,000** if 50 or older |
| 2 | Phase-out ceiling: **$89,000** single, HOH, or MFS-lived-apart-all-year; **$146,000** QSS; **$146,000** MFJ both columns (but **$246,000** for the spouse who wasn't covered, if only one was covered); **$10,000** MFS who lived with spouse at any time |
| 3 | Form 1040 line 9 (total income) |
| 4 | Total of Schedule 1 lines 11 through 19a, plus 23 and 25 |
| 5 | L3 − L4 (MAGI for IRA purposes; both columns if MFJ) |
| 6 | Is L5 < L2? No → none deductible. Yes → L2 − L5. If single/HOH/MFS and the result is **$10,000 or more**, or MFJ/QSS and the result is **$20,000 or more** ($10,000 or more in the column for a person not covered by a plan): enter the full limit ($7,000/$8,000) on line 7 and go to line 8. Otherwise go to line 7 |
| 7 | L6 × percentage, rounded **up to the next $10**; if the result is less than **$200**, enter $200. Percentages: single/HOH/MFS **70%** (80% if age 50+); MFJ/QSS **35%** (40% if age 50+), but **70%** (80% if 50+) in the column for a spouse who wasn't covered |
| 8 | Wages, etc. (W-2 box 1) + alimony received (Schedule 1 line 2a) + nontaxable combat pay |
| 9 | Self-employment earned income: net SE earnings minus Schedule 1 lines 15 and 16; −0− floor |
| 10 | L8 + L9 (if MFJ and L10 < $14,000 / $15,000 one spouse 50+ / $16,000 both 50+, use Pub. 590-A) |
| 11a / 11b | Traditional IRA contributions made for 2025 (by April 15, 2026) |
| 12a / 12b | Smallest of L7, L10, or L11 for each column; total → Schedule 1 line 20 |

Implied 2025 phase-out ranges: covered single/HOH $79,000–$89,000; covered MFJ/QSS $126,000–$146,000; non-covered spouse of a covered spouse $236,000–$246,000; MFS-lived-together $0–$10,000.

### 20.2 Form 8606 (2025) — Part I (nondeductible contributions, basis, pro-rata rule)

Source: Form 8606 (2025) ("Created 5/7/25"); Instructions for Form 8606 (2025). One form per spouse. "Traditional IRA" includes traditional SEP and SIMPLE IRAs — **all are aggregated**.

| Line | Arithmetic |
|---|---|
| 1 | Nondeductible contributions to traditional IRAs for 2025 (including those made 1/1/2026–4/15/2026 for 2025) |
| 2 | Total basis in traditional IRAs (prior-year Form 8606 line 14, adjusted — Total Basis Chart) |
| 3 | L1 + L2 |
| — | If no distribution from a traditional IRA and no Roth conversion in 2025: enter L3 on L14 and stop |
| 4 | Contributions included on line 1 that were made from January 1, 2026, through April 15, 2026 |
| 5 | L3 − L4 |
| 6 | Value of **all** traditional IRAs (incl. SEP and SIMPLE) as of December 31, 2025, plus any outstanding rollovers (less certain repayments treated as rollovers) |
| 7 | Distributions from traditional IRAs in 2025 — **not** including rollovers, QCDs, a one-time HSA funding distribution, conversions to a Roth IRA, certain returned contributions, or recharacterizations |
| 8 | Net amount converted from traditional IRAs to Roth IRAs in 2025 (also → line 16) |
| 9 | L6 + L7 + L8 |
| 10 | L5 ÷ L9, as a decimal rounded to at least 3 places; if 1.000 or more, enter 1.000 |
| 11 | L8 × L10 = nontaxable portion of the amount converted (also → line 17) |
| 12 | L7 × L10 = nontaxable portion of distributions not converted |
| 13 | L11 + L12 = nontaxable portion of all distributions |
| 14 | L3 − L13 = total basis in traditional IRAs for 2025 and earlier years (carry to next year's line 2) |
| 15a | L7 − L12 |
| 15b | Amount on 15a attributable to qualified disaster distributions (Form 8915-F) |
| 15c | **Taxable amount** = L15a − L15b (reduced by certain repayments treated as rollovers) → Form 1040 line 4b. (Possible 10% additional tax if under 59½) |

**Part II — 2025 Conversions From Traditional IRAs to Roth IRAs**

| Line | Arithmetic |
|---|---|
| 16 | If Part I completed: amount from L8. Otherwise the net amount converted in 2025 |
| 17 | If Part I completed: amount from L11. Otherwise the basis in the amount on L16 |
| 18 | **Taxable amount** = L16 − L17 → Form 1040 line 4b |

Pro-rata rule in one formula: nontaxable fraction = (prior basis + 2025 nondeductible contributions made during 2025) ÷ (12/31/2025 value of all traditional/SEP/SIMPLE IRAs + 2025 distributions + 2025 conversions). Contributions for 2025 made in early 2026 add to basis (line 14) but are excluded from the 2025 fraction (lines 4–5).

**Part III — Distributions From Roth IRAs:** 19 total nonqualified Roth distributions in 2025; 20 qualified first-time homebuyer expenses (max $10,000 lifetime); 21 = L19 − L20 (−0− floor); 22 basis in Roth IRA contributions (if L21 is zero, stop); 23 = L21 − L22 (−0− floor; if zero skip 24–25); 24 basis in conversions and rollovers from qualified plans; 25a = L23 − L24 (−0− floor); 25b qualified disaster distribution portion; 25c taxable amount = L25a − L25b → Form 1040 line 4b.

---

## 21. Form 7206 (2025) — Self-Employed Health Insurance Deduction

Source: Form 7206 (2025) ("Created 10/2/25"); Instructions for Form 7206 (2025) (21-Mar-2025). One form per trade or business under which a plan is established. Form 7206 is required (instead of the worksheet in the 1040 instructions) if there is more than one source of SE income, Form 2555 is filed, or long-term care premiums are included.

| Line | Arithmetic |
|---|---|
| 1 | Total paid in 2025 for health insurance coverage established under the business (or the S corporation in which the taxpayer was a more-than-2% shareholder) for the taxpayer, spouse, dependents (and children under 27). Exclude: amounts for any month the taxpayer was eligible to participate in a health plan subsidized by their own or their spouse's employer (or the employer of a dependent or under-27 child); up to $3,000 paid from nontaxable retired-public-safety-officer plan distributions; long-term care premiums (line 2) |
| 2 | Qualified long-term care insurance: per covered person, the smaller of (a) premiums paid or (b) the 2025 age-based limit — **$480** age 40 or younger; **$900** age 41–50; **$1,800** age 51–60; **$4,810** age 61–70; **$6,020** age 71 or older (age at end of tax year); total for all persons |
| 3 | L1 + L2 |
| 4 | Net profit and any other earned income from the trade or business under which the plan is established (exclude CRP payments exempt from SE tax; if an optional SE method was used, the Schedule SE line 4b amount for that business). **If the business is an S corporation, skip to line 11** |
| 5 | Total of all net profits from Schedule C line 31, Schedule F line 34, and Schedule K-1 (Form 1065) box 14 code A, plus other income allocable to the profitable businesses (no net losses) |
| 6 | L4 ÷ L5 |
| 7 | Schedule 1 line 15 (deductible part of SE tax) × L6 |
| 8 | L4 − L7 |
| 9 | Schedule 1 line 16 (SEP, SIMPLE, qualified plan deduction) attributable to the same trade or business |
| 10 | L8 − L9 |
| 11 | **Medicare wages (Form W-2 box 5) from the S corporation in which the taxpayer is a more-than-2% shareholder and under which the plan is established** |
| 12 | Form 2555 line 45 amount attributable to the line 4 or line 11 amount |
| 13 | L10 or L11 (whichever applies) − L12 |
| 14 | **Self-employed health insurance deduction** = smaller of L3 or L13 → Schedule 1 line 17 (not also deductible as a medical expense on Schedule A) |

More-than-2% S corporation shareholders: the policy may be in the corporation's or the shareholder's name, but the S corporation must pay or reimburse the premiums and **report them as wages in Form W-2 box 1**; otherwise the plan isn't considered established under the business. The deduction is limited to the shareholder's Medicare wages (box 5) from that S corporation (line 11 → 13). Partners: premiums must be paid by the partnership or reimbursed and reported as guaranteed payments. Marketplace coverage with a premium tax credit: iterate using Pub. 974.

---

## 22. Entity returns — line maps and K-1 boxes (labels only)

### 22.1 Form 1120-S (2025) page 1

Source: Form 1120-S (2025) ("Created 4/7/25"); Instructions for Form 1120-S (2025) (15-Jan-2026). Header items: A S election effective date; B business activity code; C Sch. M-3 attached; D EIN; E date incorporated; F total assets; G electing S status this year; H final/name change/address change/amended/S election termination; I number of shareholders; J (1) aggregated activities for sec. 465, (2) grouped activities for sec. 469. "Include only trade or business income and expenses on lines 1a through 22."

| Line | Label |
|---|---|
| 1a / 1b / 1c | Gross receipts or sales / Less returns and allowances / Balance |
| 2 | Cost of goods sold (Form 1125-A) |
| 3 | Gross profit = 1c − 2 |
| 4 | Net gain (loss) from Form 4797, Part II, line 17 |
| 5 | Other income (loss) |
| 6 | Total income (loss) = lines 3 through 5 |
| 7 | Compensation of officers (Form 1125-E) |
| 8 | Salaries and wages (less employment credits) |
| 9 | Repairs and maintenance |
| 10 | Bad debts |
| 11 | Rents |
| 12 | Taxes and licenses |
| 13 | Interest |
| 14 | Depreciation from Form 4562 not claimed on Form 1125-A or elsewhere |
| 15 | Depletion (not oil and gas) |
| 16 | Advertising |
| 17 | Pension, profit-sharing, etc., plans |
| 18 | Employee benefit programs |
| 19 | Energy efficient commercial buildings deduction (Form 7205) |
| 20 | Other deductions |
| 21 | Total deductions = lines 7 through 20 |
| 22 | **Ordinary business income (loss)** = line 6 − line 21 |
| 23a–c | Excess net passive income or LIFO recapture tax; tax from Schedule D (Form 1120-S); total |
| 24a–z | Estimated tax payments; Form 7004 deposit; fuels credit; elective payment election amount; total |
| 25 | Estimated tax penalty |
| 26 / 27 | Amount owed / Overpayment |
| 28a–e | Credited to 2026 estimated tax / refunded / direct deposit routing, type, account (new for 2025) |

### 22.2 Form 1120-S Schedule K — Shareholders' Pro Rata Share Items

| Line | Label |
|---|---|
| 1 | Ordinary business income (loss) (page 1, line 22) |
| 2 | Net rental real estate income (loss) (Form 8825) |
| 3a / 3b / 3c | Other gross rental income (loss) / expenses from other rental activities / other net rental income (loss) |
| 4 | Interest income |
| 5a / 5b | Ordinary dividends / qualified dividends |
| 6 | Royalties |
| 7 | Net short-term capital gain (loss) |
| 8a / 8b / 8c | Net long-term capital gain (loss) / collectibles (28%) gain (loss) / unrecaptured section 1250 gain |
| 9 | Net section 1231 gain (loss) |
| 10 | Other income (loss) |
| 11 | Section 179 deduction |
| 12a / 12b | Cash charitable contributions / noncash charitable contributions |
| 12c | Investment interest expense |
| 12d | Section 59(e)(2) expenditures |
| 12e | Other deductions |
| 13a–13g | Credits: low-income housing (sec. 42(j)(5)); low-income housing (other); qualified rehabilitation expenditures (rental real estate); other rental real estate credits; other rental credits; biofuel producer credit; other credits |
| 14a / 14b | Schedule K-2 attached checkbox / exception to filing K-2 |
| 15a–15f | AMT items: post-1986 depreciation adjustment; adjusted gain or loss; depletion (other than oil and gas); oil, gas, geothermal gross income; oil, gas, geothermal deductions; other AMT items |
| 16a–16f | Items affecting shareholder basis: tax-exempt interest income; other tax-exempt income; nondeductible expenses; distributions; repayment of loans from shareholders; foreign taxes paid or accrued |
| 17a–17d | Other information: investment income; investment expenses; dividend distributions paid from accumulated earnings and profits; other items and amounts |
| 18 | Income (loss) reconciliation = combine lines 1 through 10, minus the sum of lines 11 through 12e and 16f |

(Also on the return: Schedule B other information; Schedule L balance sheets; Schedule M-1 book/return reconciliation; Schedule M-2 analysis of AAA, shareholders' undistributed taxable income previously taxed, accumulated E&P, and other adjustments account.)

### 22.3 Schedule K-1 (Form 1120-S) (2025)

Source: Schedule K-1 (Form 1120-S) 2025 ("Created 4/9/25" — a one-page form; code lists are in the Shareholder's Instructions for Schedule K-1 (Form 1120-S) (2025), 6-Jan-2026, "List of Codes").

Part I: A corporation's EIN; B name/address; C IRS Center; D corporation's total number of shares (beginning/end of year). Part II: E shareholder's identifying number; F1 name/address; F2 disregarded entity/trust/estate/nominee responsible person; F3 type of entity; G current year allocation percentage; H shareholder's number of shares (beginning/end); I loans from shareholder (beginning/end).

Part III boxes:

| Box | Label |
|---|---|
| 1 | Ordinary business income (loss) |
| 2 | Net rental real estate income (loss) |
| 3 | Other net rental income (loss) |
| 4 | Interest income |
| 5a / 5b | Ordinary dividends / qualified dividends |
| 6 | Royalties |
| 7 | Net short-term capital gain (loss) |
| 8a / 8b / 8c | Net long-term capital gain (loss) / collectibles (28%) gain (loss) / unrecaptured section 1250 gain |
| 9 | Net section 1231 gain (loss) |
| 10 | Other income (loss) (codes) |
| 11 | Section 179 deduction |
| 12 | Other deductions (codes) |
| 13 | Credits (codes) |
| 14 | Schedule K-3 is attached if checked |
| 15 | Alternative minimum tax (AMT) items (codes) |
| 16 | Items affecting shareholder basis (codes) |
| 17 | Other information (codes) |
| 18 | More than one activity for at-risk purposes |
| 19 | More than one activity for passive activity purposes |

There is no self-employment box on the S corporation K-1 (S corporation pass-through income is not SE income).

**Box 10 codes:** A other portfolio income (loss); B involuntary conversions; C section 1256 contracts and straddles; D mining exploration costs recapture; E section 951A(a) income inclusions; F inclusions of subpart F income; G section 951(a)(1)(B) inclusions; H reserved; I gain (loss) from disposition of oil, gas, geothermal, or other mineral properties; J recoveries of tax benefit items; K gambling gains and losses; L reserved; M gain eligible for section 1045 rollover (replacement stock purchased by the corporation); N gain eligible for section 1045 rollover (replacement stock not purchased by the corporation); O sale or exchange of QSB stock with section 1202 exclusion; P–R reserved; S non-portfolio capital gain (loss); T–X reserved; ZZ other income (loss).

**Box 12 codes:** A cash contributions (60%); B cash contributions (30%); C noncash contributions (50%); D noncash contributions (30%); E capital gain property to a 50% limit organization (30%); F capital gain property (20%); G contributions (100%); H investment interest expense; I deductions—royalty income; J section 59(e)(2) expenditures; K reserved; L deductions—portfolio income (other); M preproductive period expenses; N reserved; O reforestation expense deduction; P–V reserved; W soil and water conservation; X film, television, theatrical, and qualified sound recording production expenditures; Y expenditures for removal of barriers; Z itemized deductions; AA contributions to a capital construction fund (CCF); AB penalty on early withdrawal of savings; AC interest expense allocated to debt-financed distributions; AD–AJ reserved; ZZ other deductions.

**Box 13 codes (credits):** A zero-emission nuclear power production credit; B credit for production from advanced nuclear power facilities; C low-income housing credit (sec. 42(j)(5)) from post-2007 buildings; D low-income housing credit (other) from post-2007 buildings; E qualified rehabilitation expenditures (rental real estate); F other rental real estate credits; G other rental credits; H undistributed capital gains credit; I biofuel producer credit; J work opportunity credit; K disabled access credit; L empowerment zone employment credit; M credit for increasing research activities; N credit for employer social security and Medicare taxes; O backup withholding; P–U unused investment credits allocated from cooperatives (advanced coal/gasification; advanced energy project; advanced manufacturing investment; clean electricity investment; energy credit; rehabilitation credit); V advanced manufacturing production credit; W clean electricity production credit; X clean fuel production credit; Y clean hydrogen production credit; Z orphan drug credit; AA enhanced oil recovery credit; AB renewable electricity production credit; AC biodiesel, renewable diesel, or sustainable aviation fuels credit; AD new markets credit; AE small employer pension plan startup costs/contributions credit; AF small employer auto-enrollment credit; AG military spouse participation credit; AH employer-provided childcare facilities and services credit; AI low sulfur diesel fuel production credit; AJ qualified railroad track maintenance credit; AK oil and gas production from marginal wells credit; AL distilled spirits credit; AM energy efficient home credit; AN reserved; AO alternative fuel vehicle refueling property credit; AP clean renewable energy bond credit; AQ new clean renewable energy bond credit; AR qualified energy conservation bond credit; AS qualified zone academy bond credit; AT qualified school construction bond credit; AU Build America bond credit; AV employer differential wage payments credit; AW carbon oxide sequestration credit; AX carbon oxide sequestration credit recapture; AY new clean vehicle credit; AZ qualified commercial clean vehicle credit; BA small employer health insurance premiums credit; BB employer credit for paid family and medical leave; BC eligible credits from transferor(s) under section 6418; BD–BG reserved; ZZ other credits.

**Box 15 codes (AMT):** A post-1986 depreciation adjustment; B adjusted gain or loss; C depletion (other than oil & gas); D oil, gas, & geothermal—gross income; E oil, gas, & geothermal—deductions; F other AMT items.

**Box 16 codes (items affecting shareholder basis):** A tax-exempt interest income; B other tax-exempt income; C nondeductible expenses; D distributions; E repayment of loans from shareholders; F foreign taxes paid or accrued.

**Box 17 codes (other information):**

| Code | Label |
|---|---|
| A | Investment income |
| B | Investment expenses |
| C | Qualified rehabilitation expenditures (other than rental real estate) |
| D | Basis of energy property |
| E | Recapture of low-income housing credit (section 42(j)(5)) |
| F | Recapture of low-income housing credit (other) |
| G | Recapture of investment credit |
| H | Recapture of other credits |
| I | Look-back interest—completed long-term contracts |
| J | Look-back interest—income forecast method |
| K | Dispositions of property with section 179 deductions |
| L | Recapture of section 179 deduction |
| M | Section 453(l)(3) information |
| N | Section 453A(c) information |
| O | Section 1260(b) information |
| P | Interest allocable to production expenditures |
| Q | Capital construction fund (CCF) nonqualified withdrawals |
| R | Depletion information—oil and gas |
| S–T | Reserved for future use |
| U | Net investment income |
| **V** | **Section 199A information** |
| W–Z | Reserved for future use |
| AA | Excess taxable income |
| AB | Excess business interest income |
| AC | Gross receipts for section 448(c) |
| AD–AI | Reserved for future use |
| AJ | Excess business loss limitation |
| AK–AM | Reserved for future use |
| AN | Farming and fishing income |
| AO | Reserved for future use |
| AP | Inversion gain |
| AQ–AR | Reserved for future use |
| AS | Qualifying advanced coal project property and qualifying gasification project property |
| AT | Qualifying advanced energy project property |
| AU | Advanced manufacturing investment property |
| AV | Clean electricity investment property |
| AW | Reportable transactions |
| AX–AZ | Reserved for future use |
| BA | Domestic research and experimental expenditures (new for 2025 — sec. 174A / sec. 59(e) election information) |
| BB–BD | Reserved for future use |
| ZZ | Other information |

**Box 17 code V — what the sec. 199A statement must show** (Instructions for Form 1120-S, "Section 199A information (code V)" and "Statement A—QBI Pass-Through Entity Reporting"): the corporation enters code "V*" with "STMT" in box 17 and attaches a statement (Statement A or substantially similar). A single combined number must **not** be reported in box 17. The statement separately identifies, **for each trade or business the S corporation directly conducts (and each aggregation, and each RPE/PTP interest)**, the shareholder's pro rata share of:
- checkboxes per trade or business: **PTP / Aggregated / SSTB** (specified service trade or business must be identified; SSTBs and PTPs can't be aggregated);
- **QBI or qualified PTP items subject to shareholder-specific determinations**: ordinary business income (loss); rental income (loss); royalty income (loss); section 1231 gain (loss); other income (loss) (each item separately stated); section 179 deduction; other deductions (each separately stated);
- **W-2 wages** allocable to QBI of each trade or business (Rev. Proc. 2019-11);
- **UBIA of qualified property** (unadjusted basis immediately after acquisition);
- **Section 199A dividends** (qualified REIT dividends) — may be a single amount, not per trade or business;
- (cooperative patrons: QBI items and W-2 wages allocable to qualified payments, and sec. 199A(g) deduction);
- aggregation elections on Statement B. W-2 wages and UBIA from a PTP are not reported.
The deduction is computed at the shareholder level on Form 8995 (2025 taxable income before QBI deduction ≤ $197,300; $394,600 MFJ) or Form 8995-A.

### 22.4 Form 1065 (2025) page 1

Source: Form 1065 (2025); Instructions for Form 1065 (2025). Header: G initial/final/name change/address change/amended; H accounting method; I number of Schedules K-1; J Schedules C and M-3 attached; K (1) aggregated activities for sec. 465, (2) grouped activities for sec. 469. "Include only trade or business income and expenses on lines 1a through 23."

| Line | Label |
|---|---|
| 1a / 1b / 1c | Gross receipts or sales / Less returns and allowances / Balance |
| 2 | Cost of goods sold (Form 1125-A) |
| 3 | Gross profit = 1c − 2 |
| 4 | Ordinary income (loss) from other partnerships, estates, and trusts |
| 5 | Net farm profit (loss) (Schedule F) |
| 6 | Net gain (loss) from Form 4797, Part II, line 17 |
| 7 | Other income (loss) |
| 8 | Total income (loss) = combine lines 3 through 7 |
| 9 | Salaries and wages (other than to partners) (less employment credits) |
| 10 | Guaranteed payments to partners |
| 11 | Repairs and maintenance |
| 12 | Bad debts |
| 13 | Rent |
| 14 | Taxes and licenses |
| 15 | Interest |
| 16a / 16b / 16c | Depreciation / less depreciation reported on Form 1125-A and elsewhere / net |
| 17 | Depletion (not oil and gas) |
| 18 | Retirement plans, etc. |
| 19 | Employee benefit programs |
| 20 | Energy efficient commercial buildings deduction (Form 7205) |
| 21 | Other deductions |
| 22 | Total deductions = lines 9 through 21 |
| 23 | **Ordinary business income (loss)** = line 8 − line 22 |
| 24 | Interest due under the look-back method—completed long-term contracts (Form 8697) |
| 25 | Interest due under the look-back method—income forecast method (Form 8866) |
| 26 | BBA AAR imputed underpayment |
| 27 | Other taxes |
| 28 | Total balance due = lines 24 through 27 |
| 29 | Elective payment election amount from Form 3800 |
| 30 | Payment |
| 31 | Amount owed |
| 32a–d | Overpayment; direct deposit routing, type, account (new for 2025) |

### 22.5 Form 1065 Schedule K — Partners' Distributive Share Items

| Line | Label |
|---|---|
| 1 | Ordinary business income (loss) (page 1, line 23) |
| 2 | Net rental real estate income (loss) (Form 8825) |
| 3a / 3b / 3c | Other gross rental income (loss) / expenses from other rental activities / other net rental income (loss) |
| 4a / 4b / 4c | Guaranteed payments: services / capital / total |
| 5 | Interest income |
| 6a / 6b / 6c | Ordinary dividends / qualified dividends / dividend equivalents |
| 7 | Royalties |
| 8 | Net short-term capital gain (loss) |
| 9a / 9b / 9c | Net long-term capital gain (loss) / collectibles (28%) gain (loss) / unrecaptured section 1250 gain |
| 10 | Net section 1231 gain (loss) |
| 11 | Other income (loss) |
| 12 | Section 179 deduction |
| 13a / 13b | Cash contributions / noncash contributions |
| 13c | Investment interest expense |
| 13d | Section 59(e)(2) expenditures ((1) type, (2) amount) |
| 13e | Other deductions |
| 14a / 14b / 14c | Net earnings (loss) from self-employment / gross farming or fishing income / gross nonfarm income |
| 15a–15f | Credits: low-income housing (sec. 42(j)(5)); low-income housing (other); qualified rehabilitation expenditures (rental real estate); other rental real estate credits; other rental credits; other credits |
| 16a / 16b | Schedule K-2 attached checkbox / exception to filing K-2 |
| 17a–17f | AMT items: post-1986 depreciation adjustment; adjusted gain or loss; depletion (other than oil and gas); oil, gas, geothermal gross income; oil, gas, geothermal deductions; other AMT items |
| 18a / 18b / 18c | Tax-exempt interest income / other tax-exempt income / nondeductible expenses |
| 19a / 19b | Distributions of cash and marketable securities / distributions of other property |
| 20a / 20b / 20c | Investment income / investment expenses / other items and amounts |
| 21 | Total foreign taxes paid or accrued |

Analysis of Net Income (Loss) per Return, line 1 = combine Schedule K lines 1 through 11, minus the sum of lines 12 through 13e and 21.

### 22.6 Schedule K-1 (Form 1065) (2025)

Source: Schedule K-1 (Form 1065) 2025 ("Created 2/26/25"); Partner's Instructions for Schedule K-1 (Form 1065) (2025), "List of Codes."

Part I: A partnership's EIN; B name/address; C IRS center; D PTP checkbox. Part II: E partner's SSN or TIN; F name/address; G general partner or LLC member-manager / limited partner or other LLC member; H1 domestic/foreign partner; H2 disregarded entity TIN/name; I1 type of entity; I2 retirement plan checkbox; J partner's share of profit, loss, and capital (beginning/ending; checkbox if decrease is due to sale or exchange); K1 partner's share of liabilities (nonrecourse / qualified nonrecourse financing / recourse; beginning/ending); K2 includes lower-tier partnership liabilities; K3 liabilities subject to guarantees or other payment obligations; L partner's capital account analysis (beginning capital account; capital contributed; current year net income (loss); other increase (decrease); withdrawals and distributions; ending capital account); M contributed property with built-in gain (loss)?; N partner's share of net unrecognized section 704(c) gain or (loss) (beginning/ending).

Part III boxes:

| Box | Label |
|---|---|
| 1 | Ordinary business income (loss) |
| 2 | Net rental real estate income (loss) |
| 3 | Other net rental income (loss) |
| 4a / 4b / 4c | Guaranteed payments for services / for capital / total |
| 5 | Interest income |
| 6a / 6b / 6c | Ordinary dividends / qualified dividends / dividend equivalents |
| 7 | Royalties |
| 8 | Net short-term capital gain (loss) |
| 9a / 9b / 9c | Net long-term capital gain (loss) / collectibles (28%) gain (loss) / unrecaptured section 1250 gain |
| 10 | Net section 1231 gain (loss) |
| 11 | Other income (loss) (codes) |
| 12 | Section 179 deduction |
| 13 | Other deductions (codes) |
| 14 | Self-employment earnings (loss) (codes) |
| 15 | Credits (codes) |
| 16 | Schedule K-3 is attached if checked |
| 17 | Alternative minimum tax (AMT) items (codes) |
| 18 | Tax-exempt income and nondeductible expenses (codes) |
| 19 | Distributions (codes) |
| 20 | Other information (codes) |
| 21 | Foreign taxes paid or accrued |
| 22 | More than one activity for at-risk purposes |
| 23 | More than one activity for passive activity purposes |

**Box 11 codes:** A other portfolio income (loss); B involuntary conversions; C section 1256 contracts and straddles; D mining exploration costs recapture; E cancellation of debt; F section 743(b) positive income adjustments; G–H reserved; I gain (loss) from disposition of oil, gas, geothermal, or other mineral properties (section 59(e)); J recoveries of tax benefit items; K gambling gains and losses; L income, gain, or loss from a distribution under section 751(b); M gain eligible for section 1045 rollover (replacement stock purchased by partnership); N gain eligible for section 1045 rollover (replacement stock not purchased by partnership); O sale or exchange of QSB stock with section 1202 exclusion; P gain or loss on disposition of farm recapture property and other items to which section 1252 applies; Q gain or loss on Fannie Mae or Freddie Mac qualified preferred stock; R specially allocated ordinary gain (loss); S non-portfolio capital gain (loss); T–X reserved; ZZ other.

**Box 13 codes:** A cash contributions (60%); B cash contributions (30%); C noncash contributions (50%); D noncash contributions (30%); E capital gain property to a 50% organization (30%); F capital gain property (20%); G contributions (100%); H investment interest expense; I deductions—royalty income; J section 59(e)(2) expenditures; K excess business interest expense (EBIE); L deductions—portfolio income (other); M amounts paid for medical insurance; N educational assistance benefits; O dependent care benefits; P preproductive period expenses; Q reserved; R pensions and IRAs; S reforestation expense deduction; T–U reserved; V section 743(b) negative income adjustments; W soil and water conservation; X qualified film, television, theatrical, and sound recording production expenses; Y expenditures for removal of barriers; Z itemized deductions; AA contributions to a capital construction fund (CCF); AB penalty on early withdrawal of savings; AC interest expense allocated to debt-financed distributions; AD interest expense on working interest in oil or gas; AE deductions—portfolio income; AF–AJ reserved; ZZ other.

**Box 14 codes (self-employment earnings (loss)):**

| Code | Label / use |
|---|---|
| A | Net earnings (loss) from self-employment → Schedule SE line 1a (farm) or line 2. General partners reduce it first by any section 179 deduction claimed, unreimbursed partnership expenses claimed, and oil and gas depletion claimed; do not reduce for separately stated health insurance. If a loss, enter only the deductible amount (after basis/at-risk/passive limits). Each spouse-partner files their own Schedule SE |
| B | Gross farming or fishing income (Schedule E line 42 information; farm optional method) |
| C | Gross nonfarm income (nonfarm optional method) |

**Box 15 codes (credits):** A–BC and ZZ — same list and lettering as Schedule K-1 (Form 1120-S) box 13 above (A zero-emission nuclear power production credit … BC eligible credits from transferor(s) under section 6418; BD–BG reserved; ZZ other).

**Box 17 codes (AMT):** A post-1986 depreciation adjustment; B adjusted gain or loss; C depletion (other than oil & gas); D oil, gas, & geothermal—gross income; E oil, gas, & geothermal—deductions; F other AMT items.

**Box 18 codes:** A tax-exempt interest income; B other tax-exempt income; C nondeductible expenses.

**Box 19 codes (distributions):** A cash and marketable securities; B distribution subject to section 737; C other property; D deemed distributions of money—decreases in partner's share of liabilities; E reserved; F distributions of cash or marketable securities for performing services; G distributions of property other than cash or marketable securities for performing services. (The 2025 instructions state that additional box 19 codes were activated and explain the distribution categories; which codes are new is not stated in the code list.)

**Box 20 codes (other information):**

| Code | Label |
|---|---|
| A | Investment income |
| B | Investment expenses |
| C | Fuel tax credit information |
| D | Qualified rehabilitation expenditures (other than rental real estate) |
| E | Basis of energy property |
| F | Recapture of low-income housing credit for section 42(j)(5) partnerships |
| G | Recapture of low-income housing credit for other partnerships |
| H | Recapture of investment credit |
| I | Recapture of other credits |
| J | Look-back interest—completed long-term contracts |
| K | Look-back interest—income forecast method |
| L | Dispositions of property with section 179 deductions |
| M | Recapture of section 179 deduction |
| N | Business interest expense (BIE) |
| O | Section 453(l)(3) information |
| P | Section 453A(c) information |
| Q | Section 1260(b) information |
| R | Interest allocable to production expenditures |
| S | Capital construction fund (CCF) nonqualified withdrawals |
| T | Depletion information—oil and gas |
| U | Section 743(b) basis adjustment |
| V | Unrelated business taxable income |
| W | Precontribution gain (loss) |
| X | Payment obligations including guarantees and deficit restoration obligations (DROs) |
| Y | Net investment income (NII) |
| **Z** | **Section 199A information** |
| AA | Section 704(c) information |
| AB | Section 751 gain (loss) |
| AC | Section 1(h)(5) collectibles gain |
| AD | Section 1(h)(6) unrecaptured section 1250 gain |
| AE | Excess taxable income |
| AF | Excess business interest income |
| AG | Gross receipts for section 448(c) |
| AH | Noncash charitable contributions |
| AI | Interest and tax on deferred compensation to partners |
| AJ | Excess business loss limitation |
| AK | Gain from mark-to-market election |
| AL | Section 721(c) partnership |
| AM | Section 1061 information |
| AN | Farming and fishing business |
| AO | PTP information |
| AP | Inversion gain |
| AQ | Conservation reserve program payments |
| AR | IRA disclosure |
| AS | Qualifying advanced coal project property and qualifying gasification project property |
| AT | Qualifying advanced energy project property |
| AU | Advanced manufacturing investment property |
| AV | Clean electricity investment property |
| AW | Reportable transactions |
| AX | Corporate alternative minimum tax (CAMT) |
| AY | Foreign partners, Form 8990, Schedule A |
| AZ | Reimbursement of preformation expenditures |
| BA–BD | Reserved for future use |
| ZZ | Other |

**Box 20 code Z (section 199A):** the partnership attaches Statement A—QBI Pass-Through Entity Reporting (or similar), with the same layout as the S corporation statement: per trade or business (PTP / Aggregated / SSTB checkboxes) the partner's share of ordinary business income (loss), rental income (loss), royalty income (loss), section 1231 gain (loss), other income (loss), section 179 deduction, other deductions; W-2 wages; UBIA of qualified property; and qualified REIT dividends. (Partner-specific items such as guaranteed payments for services are not QBI — per Form 8995 instructions, not transcribed here: **UNVERIFIED** in this file.)

---

## Appendix A — 2025 changes observed in the source documents (vs. prior years)

1. **Form 1040**: AGI is now line **11a** (page 1) and repeated as **11b** (page 2); standard/itemized deduction is line **12e** (12a–12d are checkboxes for dependent status, spouse itemizing, dual-status alien, age 65+/blind); QBI deduction is **13a**; new line **13b** for Schedule 1-A; capital gain is line **7a** (7b checkboxes); new checkboxes on 3c, 4c, 5c, 6c/6d; new line **30** refundable adoption credit; EIC is **27a**. Many cross-references in other forms changed accordingly (Schedule A line 2 and Form 8960/461/8812 now cite 11a/11b/7a/12e).
2. **New Schedule 1-A** (tips, overtime, car loan interest, enhanced senior deduction) — below-the-line, line 13b. Different rounding in phase-outs: tips/overtime round the $1,000 increments **down** ($100 per $1,000); car loan interest rounds **up** ($200 per $1,000); senior deduction is a straight 6% with no rounding.
3. **Standard deduction** raised mid-year by OBBBA to $15,750 / $31,500 / $23,625.
4. **Schedule A SALT**: $40,000 cap ($20,000 MFS), 30% phase-down over $500,000 MAGI ($250,000 MFS), $10,000 floor ($5,000 MFS), new worksheet; MFS halving is applied at the last worksheet line.
5. **Form 6251**: line 1 split into **1a/1b**; senior deduction added back as a personal exemption (sec. 56(b)(5)(D)); 2025 exemptions $88,100 / $137,000 / $68,500, phase-out at $626,350 / $1,252,700 (still 25%), 28% breakpoint $239,100.
6. **Schedule 8812**: CTC $2,200 (ACTC cap $1,700); SSN requirement for the taxpayer; line 1 references Form 1040 line 11a.
7. **Schedule D / Form 8949**: new boxes G–L for Form 1099-DA digital asset transactions.
8. **Form 8582**: Parts IV–IX on the form face replace the former worksheets; prior-year unallowed CRD handled in line 3.
9. **Form 461**: threshold $313,000 / $626,000; limitation made permanent by OBBBA; lines 1 and 7 reserved (no wage line).
10. **Form 2210**: the 2025 form contains only the regular method and Schedule AI (no short method — not a 2025 change); 7% penalty rate in all four rate periods; Schedule AI line 14 instruction allows adjusting annualized taxable income for OBBBA provisions (Schedule 1-A deductions) not otherwise reflected; sec. 1062 farmland-sale relief.
11. **Form 6198**: revised November 2025 (continuous-use revision).
12. **Schedule SE**: wage base $176,100; optional-method amounts $7,240 / $10,860 / $7,840.
13. **Form 7206**: 2025 long-term-care premium limits $480 / $900 / $1,800 / $4,810 / $6,020.
14. **Entity forms**: direct-deposit lines added (1120-S line 28c–e; 1065 line 32b–d); new K-1 (1120-S) box 17 code **BA** (domestic R&E expenditures, sec. 174A); box 12/13 code X expanded to sound recording productions; 1065 K-1 box 19 distribution codes expanded; sec. 1062 farmland information under code ZZ.
15. **Not yet reflected in 2025 forms** (later effective dates under OBBBA; listed only because the 2025 documents contain no such lines — effective dates **UNVERIFIED** from these sources): overall limitation on itemized deductions for 37%-bracket taxpayers; 0.5%-of-AGI floor on charitable deductions and non-itemizer charitable deduction; AMT exemption phase-out changes; Form 172 instructions (Rev. 12-2024) not updated for Schedule 1-A.

---

## Appendix B — Items flagged UNVERIFIED (summary)

- 10%/12% ordinary bracket breakpoints (not in the Tax Computation Worksheet; implied by subtraction amounts).
- Correspondence of Form 8582 Parts IV–IX to the old worksheet numbers.
- Schedule 8812 Credit Limit Worksheet B: how line 14 feeds the other credits' limit worksheets.
- Form 172: treatment of Schedule 1-A deductions in the NOL computation; "line 33" reference in the EBL carryover worksheet is as printed.
- OBBBA provisions with post-2025 effective dates (not in 2025 forms).
- Sec. 338(h)(10)/336(e) deemed-asset-sale effect on installment reporting; guaranteed payments and QBI.
- Form 8801 Part III (lines 27–55) and Form 6252 Part III detail not transcribed line-by-line beyond the outline given; Form 2210 Schedule AI given in outline.
