# Hand worksheets — 2025 and 2026 federal returns for the eight sample households

> **Prepared independently of the engine code, by an AI model. NOT reviewed by a CPA.**
>
> These worksheets were computed from the household facts (`packages/demo/src/households/*.ts`), the law values in `packages/law/2025/params.json` and `packages/law/2026/params.json`, and the form transcriptions in `packages/law/research/`. The engine's source code, tests and CLI were not read or run. Arithmetic was done with small throwaway scripts (Python `decimal`) written for this check only. Every figure below is unreviewed and must not be relied on until a CPA has initialed it. All households are fictional.

## CPA sign-off

| Household | Reviewer | Date | Notes |
|---|---|---|---|
| sampleton | | | |
| dana | | | |
| buildwell | | | |
| priya | | | |
| placeholder | | | |
| stateline | | | |
| carryover | | | |
| exitman | | | |

## How to read these worksheets

- "Ref" is the form and line (2025 forms; 2026 uses the same layout with 2026 law values, plus the 2026 draft lines noted).
- Every form line is rounded to whole dollars (50 cents rounds up). Payroll taxes are carried to cents; an S corporation's ordinary income is computed with those cents and then rounded.
- Balance due is positive; an overpayment (refund) is negative.
- Carryforwards are shown as positive amounts.
- Companion file: `hand-values.json` holds the key lines in machine-readable form.

## Conventions and ambiguities that apply to every household

1. **Tax Table vs. rate schedule.** The Form 1040 instructions require the Tax Table (tax at the midpoint of a $50 row) for amounts under $100,000 and the Tax Computation Worksheet (exact) at $100,000 or more. I followed the form. This only matters for Placeholder (both years) and Carryover (2026); the exact rate-schedule figure is shown beside each. For 2026 no IRS Tax Table was in the reference, so the same row-midpoint method was applied to the 2026 brackets.
2. **2026 forms.** Final 2026 forms were not available. The 2025 line layout is used with 2026 law values, plus: the 0.5%-of-AGI charitable floor, the non-itemizer cash-gift deduction (1,000 / 2,000), the $75,000 / $150,000 QBI phase-in range, the $400 minimum QBI deduction (draft Forms 8995/8995-A), the AMT exemption phase-out at 50% from 500,000 / 1,000,000, and the 2/37 limit on itemized deductions (not reached by any household that itemizes).
3. **State income tax paid (Schedule A line 5a)** = state withholding (W-2s and officers) + state estimated payments as listed. For 2026 only three quarterly payments are listed in the facts (the fourth is 0), and they are used as listed.
4. **Form 8960 line 9b** = Schedule A state income tax actually deducted × total investment income (line 8) ÷ AGI. Where the SALT cap binds, the state income tax "actually deducted" is the pro-rata share of the capped amount (line 5e × 5a ÷ 5d).
5. **S corporation conventions** as given: W-2 box 1 = salary − 401(k) deferral + shareholder health insurance; Medicare wages = salary; W-2 wages for the QBI limit = lesser of total box 1 and total Medicare wages (officers plus employees); the shareholder's self-employed health insurance deduction also reduces that corporation's QBI (IRS QBI FAQ A39).
6. **Form 6251** is completed for every return. Itemizers add back Schedule A taxes; non-itemizers add back the standard deduction; the senior deduction is not allowed for AMT. Part III is used whenever there are qualified dividends or capital gains.
7. **Not modeled** (per instructions): EITC, education credits, state returns, IRA deduction phase-outs, Form 4952, underpayment penalties.
8. **JSON keys.** `ordinaryIncome:<entity>` is the entity-level figure (for the partnership, the whole partnership; for a rental or sole proprietorship, its net income). `qbi:<entity>` is after owner-level deductions and before any SSTB scaling, aggregation or loss netting. `itemizedTotal` is the Schedule A total whether or not the household itemizes.


---

# 1. Sampleton — Sam & Alex (MFJ, two W-2s, three children)

Household id: `sampleton`

**Notes and ambiguities for this household**

- The W-2s do not list Medicare wages (box 5). Read as equal to box 1 wages for Form 8959. Neither spouse is over $200,000, so no employer withholding of Additional Medicare Tax.
- Medical of 5,200 is below the 7.5%-of-AGI floor in both years.
- 2026: the 0.5%-of-AGI floor is applied to total gifts (cash 9,000 + non-cash 1,200).

## sampleton — 2025


**Form 1040 (2025) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | 162,000 + 94,000 | 256,000 |
| 1040 2b | Taxable interest |  | 2,400 |
| 1040 3a | Qualified dividends |  | 3,800 |
| 1040 3b | Ordinary dividends |  | 4,100 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) | capital gain distributions (no Schedule D required) | 900 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total |  | 0 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 256,000 + 2,400 + 4,100 + 0 + 0 + 0 + 900 + 0 + 0 − NOL 0 | 263,400 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 0 |
| 1040 10 | Adjustments to income |  | 0 |
| 1040 11 | Adjusted gross income | 263,400 − 0 | 263,400 |

**Schedule A (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 5,200 |
| Sch A 3 | 7.5% × AGI | 263,400 × 0.075 | 19,755 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | W-2 state withholding 12,200; no state estimates listed | 12,200 |
| Sch A 5a | State and local income taxes | see detail above | 12,200 |
| Sch A 5b | Real estate taxes |  | 6,800 |
| Sch A 5c | Personal property taxes |  | 950 |
| Sch A 5d | Add 5a–5c | 12,200 + 6,800 + 950 | 19,950 |
| Sch A 5e | Smaller of 5d or cap (40,000) |  | 19,950 |
| Sch A 7 | Total taxes |  | 19,950 |
| Sch A 8a/10 | Home mortgage interest |  | 14,600 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 158,040) |  | 9,000 |
| Sch A 12 | Gifts other than cash |  | 1,200 |
| Sch A 14 | Gifts to charity allowed |  | 10,200 |
| Sch A 17 | Total itemized deductions | 0 + 19,950 + 14,600 + 10,200 | 44,750 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 31,500 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 44,750 vs 31,500 | YES |
| 1040 12e | Standard or itemized deduction |  | 44,750 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 263,400 − 44,750 − 0 − 0 | 218,650 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 0 |
| 1040 15 | Taxable income (not below 0) | 218,650 − 0 | 218,650 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 218,650 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 3,800 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 900 |
| QDCG 4 | Line 2 + line 3 | 3,800 + 900 | 4,700 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 218,650 − 4,700 | 213,950 |
| QDCG 6 | 0% rate ceiling | law value | 96,700 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 96,700 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 96,700 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 96,700 − 96,700 | 0 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 4,700 |
| QDCG 12 | Line 10 − line 9 | 4,700 − 0 | 4,700 |
| QDCG 13 | 15% rate ceiling | law value | 600,050 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 218,650 |
| QDCG 15 | Line 5 + line 9 | 213,950 + 0 | 213,950 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 218,650 − 213,950 | 4,700 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 4,700 |
| QDCG 18 | Line 17 × 15% | 4,700 × 0.15 | 705 |
| QDCG 19 | Line 9 + line 17 |  | 4,700 |
| QDCG 20 | Line 10 − line 19 | 4,700 − 4,700 | 0 |
| QDCG 21 | Line 20 × 20% | 0 × 0.20 | 0 |
| QDCG 22 | Tax on line 5 (213,950) | Tax Computation Worksheet: 23,850×10% + 73,100×12% + 109,750×22% + 7,250×24% | 37,042 |
| QDCG 23 | Lines 18 + 21 + 22 | 705 + 0 + 37,042 | 37,747 |
| QDCG 24 | Tax on line 1 (218,650) | Tax Computation Worksheet: 23,850×10% + 73,100×12% + 109,750×22% + 11,950×24% | 38,170 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 37,747 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 37,747 |

**Form 6251 — Alternative Minimum Tax (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 44,750 − 0 | 44,750 |
| 6251 1b | AGI − line 1a (may be negative) | 263,400 − 44,750 | 218,650 |
| 6251 2a | Taxes from Schedule A line 7 |  | 19,950 |
| 6251 4 | AMTI | combine lines 1b–3 | 238,600 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 1,252,700) | law value | 137,000 |
| 6251 6 | Line 4 − line 5 (not below 0) | 238,600 − 137,000 | 101,600 |
| 6251 12 | Amount from line 6 |  | 101,600 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 4,700 |
| 6251 16 | Smaller of line 12 or line 15 |  | 4,700 |
| 6251 17 | Line 12 − line 16 | 101,600 − 4,700 | 96,900 |
| 6251 18 | 26% if ≤ 239,100, else 28% − 4,782 |  | 25,194 |
| 6251 19 | 0% rate ceiling | law value | 96,700 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 213,950 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 0 |
| 6251 22 | Smaller of line 12 or line 13 |  | 4,700 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 0 |
| 6251 24 | Line 22 − line 23 |  | 4,700 |
| 6251 25 | 15% rate ceiling | law value | 600,050 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 0 + 213,950 | 213,950 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 386,100 |
| 6251 30 | Smaller of line 24 or line 29 |  | 4,700 |
| 6251 31 | Line 30 × 15% |  | 705 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 4,700 − 4,700 | 0 |
| 6251 34 | Line 33 × 20% |  | 0 |
| 6251 38 | Lines 18 + 31 + 34 | 25,194 + 705 + 0 | 25,899 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 26,416 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 25,899 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 25,899 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 37,747 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 25,899 − 37,747 | 0 |

**Schedule 8812 — Child tax credit**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8812 5/8 | 3 qualifying children × 2,200 | children born 2012, 2015, 2019 — all under 17 at year-end | 6,600 |
| 8812 10–11 | Phase-out: 5% × AGI over 400,000 (rounded up to 1,000) | 0 × 0.05 | 0 |
| 8812 12 | Line 8 − line 11 |  | 6,600 |
| 8812 14 / 1040 19 | Child tax credit (limited to tax, line 18) |  | 6,600 |
| 8812 27 / 1040 28 | Additional (refundable) child tax credit | line 12 − line 14 = 0 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 256,000 |
| 8959 6 | Wages over 250,000 | 256,000 − 250,000 | 6,000 |
| 8959 7 | × 0.9% |  | 54 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 54 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 2,400 |
| 8960 2 | Ordinary dividends |  | 4,100 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 0 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | 0 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 900 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 900 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 7,400 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 12,200 × 7,400 ÷ 263,400 | 343 |
| 8960 12 | Net investment income | 7,400 − 343 | 7,057 |
| 8960 13 | MAGI (= AGI) |  | 263,400 |
| 8960 14 | Threshold | law value | 250,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 13,400 |
| 8960 16 | Smaller of line 12 or line 15 |  | 7,057 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 7,057 × 0.038 | 268 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 37,747 + 0 | 37,747 |
| 1040 19 | Child tax credit |  | 6,600 |
| 1040 22 | Line 18 − credits |  | 31,147 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 54 |
| Sch 2 line 12 | Net investment income tax |  | 268 |
| 1040 24 | Total tax | 31,147 + 0 + 54 + 268 | 31,469 |
| 1040 25d | Federal income tax withheld | W-2 box 2: 32,300 | 32,300 |
| 1040 26 | Estimated tax payments | none listed | 0 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 31,469 − 32,300 − 0 | -831 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | NOL / QBI loss / passive / capital loss / charitable carryforwards | none | 0 |

## sampleton — 2026


**Form 1040 (2026) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | 168,000 + 97,000 | 265,000 |
| 1040 2b | Taxable interest |  | 2,600 |
| 1040 3a | Qualified dividends |  | 4,000 |
| 1040 3b | Ordinary dividends |  | 4,300 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) | capital gain distributions (no Schedule D required) | 900 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total |  | 0 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 265,000 + 2,600 + 4,300 + 0 + 0 + 0 + 900 + 0 + 0 − NOL 0 | 272,800 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 0 |
| 1040 10 | Adjustments to income |  | 0 |
| 1040 11 | Adjusted gross income | 272,800 − 0 | 272,800 |

**Schedule A (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 5,200 |
| Sch A 3 | 7.5% × AGI | 272,800 × 0.075 | 20,460 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | W-2 state withholding 12,650; no state estimates listed | 12,650 |
| Sch A 5a | State and local income taxes | see detail above | 12,650 |
| Sch A 5b | Real estate taxes |  | 6,800 |
| Sch A 5c | Personal property taxes |  | 950 |
| Sch A 5d | Add 5a–5c | 12,650 + 6,800 + 950 | 20,400 |
| Sch A 5e | Smaller of 5d or cap (40,400) |  | 20,400 |
| Sch A 7 | Total taxes |  | 20,400 |
| Sch A 8a/10 | Home mortgage interest |  | 14,200 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 163,680) |  | 9,000 |
| Sch A 12 | Gifts other than cash |  | 1,200 |
| Sch A (2026) | 0.5%-of-AGI floor on charitable contributions | 272,800 × 0.005 | 1,364 |
| Sch A 14 | Gifts to charity allowed |  | 8,836 |
| Sch A 17 | Total itemized deductions | 0 + 20,400 + 14,200 + 8,836 | 43,436 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 32,200 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 43,436 vs 32,200 | YES |
| 1040 12e | Standard or itemized deduction |  | 43,436 |
| Sec. 68 (2026) | 2/37 reduction of itemized deductions | taxable income before itemized deductions is below the 37% bracket — none | 0 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 272,800 − 43,436 − 0 − 0 | 229,364 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 0 |
| 1040 15 | Taxable income (not below 0) | 229,364 − 0 | 229,364 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 229,364 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 4,000 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 900 |
| QDCG 4 | Line 2 + line 3 | 4,000 + 900 | 4,900 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 229,364 − 4,900 | 224,464 |
| QDCG 6 | 0% rate ceiling | law value | 98,900 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 98,900 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 98,900 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 98,900 − 98,900 | 0 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 4,900 |
| QDCG 12 | Line 10 − line 9 | 4,900 − 0 | 4,900 |
| QDCG 13 | 15% rate ceiling | law value | 613,700 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 229,364 |
| QDCG 15 | Line 5 + line 9 | 224,464 + 0 | 224,464 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 229,364 − 224,464 | 4,900 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 4,900 |
| QDCG 18 | Line 17 × 15% | 4,900 × 0.15 | 735 |
| QDCG 19 | Line 9 + line 17 |  | 4,900 |
| QDCG 20 | Line 10 − line 19 | 4,900 − 4,900 | 0 |
| QDCG 21 | Line 20 × 20% | 0 × 0.20 | 0 |
| QDCG 22 | Tax on line 5 (224,464) | Tax Computation Worksheet: 24,800×10% + 76,000×12% + 110,600×22% + 13,064×24% | 39,067 |
| QDCG 23 | Lines 18 + 21 + 22 | 735 + 0 + 39,067 | 39,802 |
| QDCG 24 | Tax on line 1 (229,364) | Tax Computation Worksheet: 24,800×10% + 76,000×12% + 110,600×22% + 17,964×24% | 40,243 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 39,802 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 39,802 |

**Form 6251 — Alternative Minimum Tax (2026 — 2025 form layout applied with 2026 law values)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 43,436 − 0 | 43,436 |
| 6251 1b | AGI − line 1a (may be negative) | 272,800 − 43,436 | 229,364 |
| 6251 2a | Taxes from Schedule A line 7 |  | 20,400 |
| 6251 4 | AMTI | combine lines 1b–3 | 249,764 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 1,000,000) | law value | 140,200 |
| 6251 6 | Line 4 − line 5 (not below 0) | 249,764 − 140,200 | 109,564 |
| 6251 12 | Amount from line 6 |  | 109,564 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 4,900 |
| 6251 16 | Smaller of line 12 or line 15 |  | 4,900 |
| 6251 17 | Line 12 − line 16 | 109,564 − 4,900 | 104,664 |
| 6251 18 | 26% if ≤ 244,500, else 28% − 4,890 |  | 27,213 |
| 6251 19 | 0% rate ceiling | law value | 98,900 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 224,464 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 0 |
| 6251 22 | Smaller of line 12 or line 13 |  | 4,900 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 0 |
| 6251 24 | Line 22 − line 23 |  | 4,900 |
| 6251 25 | 15% rate ceiling | law value | 613,700 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 0 + 224,464 | 224,464 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 389,236 |
| 6251 30 | Smaller of line 24 or line 29 |  | 4,900 |
| 6251 31 | Line 30 × 15% |  | 735 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 4,900 − 4,900 | 0 |
| 6251 34 | Line 33 × 20% |  | 0 |
| 6251 38 | Lines 18 + 31 + 34 | 27,213 + 735 + 0 | 27,948 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 28,487 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 27,948 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 27,948 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 39,802 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 27,948 − 39,802 | 0 |

**Schedule 8812 — Child tax credit**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8812 5/8 | 3 qualifying children × 2,200 | children born 2012, 2015, 2019 — all under 17 at year-end | 6,600 |
| 8812 10–11 | Phase-out: 5% × AGI over 400,000 (rounded up to 1,000) | 0 × 0.05 | 0 |
| 8812 12 | Line 8 − line 11 |  | 6,600 |
| 8812 14 / 1040 19 | Child tax credit (limited to tax, line 18) |  | 6,600 |
| 8812 27 / 1040 28 | Additional (refundable) child tax credit | line 12 − line 14 = 0 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 265,000 |
| 8959 6 | Wages over 250,000 | 265,000 − 250,000 | 15,000 |
| 8959 7 | × 0.9% |  | 135 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 135 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 2,600 |
| 8960 2 | Ordinary dividends |  | 4,300 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 0 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | 0 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 900 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 900 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 7,800 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 12,650 × 7,800 ÷ 272,800 | 362 |
| 8960 12 | Net investment income | 7,800 − 362 | 7,438 |
| 8960 13 | MAGI (= AGI) |  | 272,800 |
| 8960 14 | Threshold | law value | 250,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 22,800 |
| 8960 16 | Smaller of line 12 or line 15 |  | 7,438 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 7,438 × 0.038 | 283 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 39,802 + 0 | 39,802 |
| 1040 19 | Child tax credit |  | 6,600 |
| 1040 22 | Line 18 − credits |  | 33,202 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 135 |
| Sch 2 line 12 | Net investment income tax |  | 283 |
| 1040 24 | Total tax | 33,202 + 0 + 135 + 283 | 33,620 |
| 1040 25d | Federal income tax withheld | W-2 box 2: 33,600 | 33,600 |
| 1040 26 | Estimated tax payments | none listed | 0 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 33,620 − 33,600 − 0 | 20 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | NOL / QBI loss / passive / capital loss / charitable carryforwards | none | 0 |

---

# 2. Dana — Dana Whitfield-Demo (single, S corporation that is a specified service business)

Household id: `dana`

**Notes and ambiguities for this household**

- Dana's 2026 facts DO list an opening stock basis row with amount 0, while the convention says the 2026 opening balance is the 2025 closing balance (80,330). I used the 2025 closing balance; the alternative is shown. No tax effect either way (distributions are below basis after the year's income in both readings).
- SSTB in the phase-in range in both years: Schedule A (Form 8995-A) percentage carried at full precision, dollar results rounded.
- 2026 state estimates: three payments of 1,600 are listed (fourth is 0), so 4,800 is used for Schedule A; likewise federal estimates 3 × 6,500.

## dana — 2025


**Form 1120-S — Whitfield Advisory Group, Inc. (SSTB) (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| W-2 box 1 (dana) | Salary − 401(k) deferral + >2% shareholder health insurance | 100,000 − 23,500 + 9,600 | 86,100 |
| W-2 box 3 (dana) | Social Security wages = salary up to 176,100 |  | 100,000 |
| W-2 box 5 (dana) | Medicare wages = salary |  | 100,000 |
| Employer SS (dana) | 6.2% × SS wages | 100,000 × 0.062 | 6,200 |
| Employer Medicare (dana) | 1.45% × salary | 100,000 × 0.0145 | 1,450 |
| FUTA (dana) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (dana) | 0.027 × salary up to 14,000 | 14,000 × 0.027 | 378 |
| 1120-S 1a | Gross receipts |  | 330,000 |
| 1120-S 2 | Cost of goods sold |  | 0 |
| 1120-S 7 | Compensation of officers = salaries + shareholder health insurance | 100,000 + 9,600 | 109,600 |
| 1120-S 12 (part) | Employer payroll taxes on officers (FICA + FUTA + SUTA), to cents | sum of the above | 8,070 |
| 1120-S 11 | Rents |  | 18,000 |
| 1120-S 20 | Insurance |  | 4,200 |
| 1120-S 20 | Other expenses |  | 36,500 |
| 1120-S 14 | Depreciation |  | 1,300 |
| 1120-S 22 / K-1 box 1 | Ordinary business income | 330,000 − 0 − 109,600 − 8,070 − 0 − (18,000 + 4,200 + 36,500 + 1,300 = 60,000) = 152,330, rounded | 152,330 |
| 199A W-2 wages | Lesser of total box 1 and total Medicare wages, officers + employees (Rev. Proc. 2019-11 unmodified box method) | min(86,100 + 0 = 86,100, 100,000 + 0 = 100,000) | 86,100 |

**K-1 and owner-level QBI — whitfield**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| K-1 box 1 | Dana 100% share of ordinary income |  | 152,330 |
| 7206 14 | SEHI deduction = min(premiums 9,600, Medicare wages) | min(9,600, 100,000) | 9,600 |
| QBI | Ordinary income − SEHI (IRS QBI FAQ A39 position) | 152,330 − 9,600 | 142,730 |

**Form 1040 (2025) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | officer W-2 box 1 | 86,100 |
| 1040 2b | Taxable interest |  | 1,850 |
| 1040 3a | Qualified dividends |  | 2,900 |
| 1040 3b | Ordinary dividends |  | 3,200 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 0 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total | K-1 whitfield (nonpassive) | 152,330 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 86,100 + 1,850 + 3,200 + 0 + 0 + 0 + 0 + 0 + 152,330 − NOL 0 | 243,480 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 9,600 |
| 1040 10 | Adjustments to income |  | 9,600 |
| 1040 11 | Adjusted gross income | 243,480 − 9,600 | 233,880 |

**Schedule A (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 0 |
| Sch A 3 | 7.5% × AGI | 233,880 × 0.075 | 17,541 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | officer state withholding 4,300 + KS estimates 6,000 | 10,300 |
| Sch A 5a | State and local income taxes | see detail above | 10,300 |
| Sch A 5b | Real estate taxes |  | 3,900 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 10,300 + 3,900 + 0 | 14,200 |
| Sch A 5e | Smaller of 5d or cap (40,000) |  | 14,200 |
| Sch A 7 | Total taxes |  | 14,200 |
| Sch A 8a/10 | Home mortgage interest |  | 7,800 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 140,328) |  | 2,500 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A 14 | Gifts to charity allowed |  | 2,500 |
| Sch A 17 | Total itemized deductions | 0 + 14,200 + 7,800 + 2,500 | 24,500 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 15,750 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 24,500 vs 15,750 | YES |
| 1040 12e | Standard or itemized deduction |  | 24,500 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 233,880 − 24,500 − 0 − 0 | 209,380 |

**Form 8995-A (2025) — taxable income before QBI 209,380 exceeds the threshold 197,300 (top of phase-in range 247,300)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 5–9 | Whitfield Advisory (SSTB): (TI − threshold) ÷ range | (209,380 − 197,300) ÷ 50,000 | 24.1600% |
| Sch A 10 | Applicable percentage = 100% − line 9 |  | 75.8400% |
| Sch A 11 | Applicable % of QBI | 142,730 × 75.8400% | 108,246 |
| Sch A 12 | Applicable % of W-2 wages | 86,100 × 75.8400% | 65,298 |
| Sch A 13 | Applicable % of UBIA | 6,500 × 75.8400% | 4,930 |
| 8995-A 2 | QBI — Whitfield Advisory |  | 108,246 |
| 8995-A 3 | Line 2 × 20% | 108,246 × 0.20 | 21,649 |
| 8995-A 4 | W-2 wages |  | 65,298 |
| 8995-A 5 | Line 4 × 50% |  | 32,649 |
| 8995-A 6 | Line 4 × 25% |  | 16,325 |
| 8995-A 7 | UBIA of qualified property |  | 4,930 |
| 8995-A 8 | Line 7 × 2.5% |  | 123 |
| 8995-A 9 | Line 6 + line 8 |  | 16,448 |
| 8995-A 10 | Greater of line 5 or line 9 |  | 32,649 |
| 8995-A 11 | W-2 wage / UBIA limitation = smaller of line 3 or line 10 |  | 21,649 |
| 8995-A 12 | Phased-in reduction: Part III not required (line 10 ≥ line 3) |  | — |
| 8995-A 13 / 15 | QBI component — Whitfield Advisory |  | 21,649 |
| 8995-A 16 / 27 | Total QBI component | sum of line 15 | 21,649 |
| 8995-A 28 | Qualified REIT dividends and PTP income |  | 0 |
| 8995-A 31 | REIT/PTP component = 20% |  | 0 |
| 8995-A 32 | Deduction before income limitation | 21,649 + 0 | 21,649 |
| 8995-A 33 | Taxable income before QBI deduction |  | 209,380 |
| 8995-A 34 | Net capital gain + qualified dividends |  | 2,900 |
| 8995-A 35 | Line 33 − line 34 | 209,380 − 2,900 | 206,480 |
| 8995-A 36 | Income limitation = line 35 × 20% |  | 41,296 |
| 8995-A 37 / 39 | QBI deduction = smaller of line 32 or line 36 |  | 21,649 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 21,649 |
| 1040 15 | Taxable income (not below 0) | 209,380 − 21,649 | 187,731 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 187,731 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 2,900 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 0 |
| QDCG 4 | Line 2 + line 3 | 2,900 + 0 | 2,900 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 187,731 − 2,900 | 184,831 |
| QDCG 6 | 0% rate ceiling | law value | 48,350 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 48,350 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 48,350 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 48,350 − 48,350 | 0 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 2,900 |
| QDCG 12 | Line 10 − line 9 | 2,900 − 0 | 2,900 |
| QDCG 13 | 15% rate ceiling | law value | 533,400 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 187,731 |
| QDCG 15 | Line 5 + line 9 | 184,831 + 0 | 184,831 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 187,731 − 184,831 | 2,900 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 2,900 |
| QDCG 18 | Line 17 × 15% | 2,900 × 0.15 | 435 |
| QDCG 19 | Line 9 + line 17 |  | 2,900 |
| QDCG 20 | Line 10 − line 19 | 2,900 − 2,900 | 0 |
| QDCG 21 | Line 20 × 20% | 0 × 0.20 | 0 |
| QDCG 22 | Tax on line 5 (184,831) | Tax Computation Worksheet: 11,925×10% + 36,550×12% + 54,875×22% + 81,481×24% | 37,206 |
| QDCG 23 | Lines 18 + 21 + 22 | 435 + 0 + 37,206 | 37,641 |
| QDCG 24 | Tax on line 1 (187,731) | Tax Computation Worksheet: 11,925×10% + 36,550×12% + 54,875×22% + 84,381×24% | 37,902 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 37,641 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 37,641 |

**Form 6251 — Alternative Minimum Tax (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 46,149 − 0 | 46,149 |
| 6251 1b | AGI − line 1a (may be negative) | 233,880 − 46,149 | 187,731 |
| 6251 2a | Taxes from Schedule A line 7 |  | 14,200 |
| 6251 4 | AMTI | combine lines 1b–3 | 201,931 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 626,350) | law value | 88,100 |
| 6251 6 | Line 4 − line 5 (not below 0) | 201,931 − 88,100 | 113,831 |
| 6251 12 | Amount from line 6 |  | 113,831 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 2,900 |
| 6251 16 | Smaller of line 12 or line 15 |  | 2,900 |
| 6251 17 | Line 12 − line 16 | 113,831 − 2,900 | 110,931 |
| 6251 18 | 26% if ≤ 239,100, else 28% − 4,782 |  | 28,842 |
| 6251 19 | 0% rate ceiling | law value | 48,350 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 184,831 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 0 |
| 6251 22 | Smaller of line 12 or line 13 |  | 2,900 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 0 |
| 6251 24 | Line 22 − line 23 |  | 2,900 |
| 6251 25 | 15% rate ceiling | law value | 533,400 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 0 + 184,831 | 184,831 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 348,569 |
| 6251 30 | Smaller of line 24 or line 29 |  | 2,900 |
| 6251 31 | Line 30 × 15% |  | 435 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 2,900 − 2,900 | 0 |
| 6251 34 | Line 33 × 20% |  | 0 |
| 6251 38 | Lines 18 + 31 + 34 | 28,842 + 435 + 0 | 29,277 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 29,596 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 29,277 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 29,277 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 37,641 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 29,277 − 37,641 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 100,000 |
| 8959 6 | Wages over 200,000 | 100,000 − 200,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 1,850 |
| 8960 2 | Ordinary dividends |  | 3,200 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 152,330 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -152,330 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 0 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 0 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 5,050 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 10,300 × 5,050 ÷ 233,880 | 222 |
| 8960 12 | Net investment income | 5,050 − 222 | 4,828 |
| 8960 13 | MAGI (= AGI) |  | 233,880 |
| 8960 14 | Threshold | law value | 200,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 33,880 |
| 8960 16 | Smaller of line 12 or line 15 |  | 4,828 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 4,828 × 0.038 | 183 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 37,641 + 0 | 37,641 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 37,641 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 183 |
| 1040 24 | Total tax | 37,641 + 0 + 0 + 183 | 37,824 |
| 1040 25d | Federal income tax withheld | officer W-2 box 2 | 17,000 |
| 1040 26 | Estimated tax payments | 4 × 6,000 | 24,000 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 37,824 − 17,000 − 24,000 | -3,176 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | Stock basis — whitfield (Form 7203) | opening 48,000 + income 152,330 − distributions 120,000 | 80,330 |
| Y/E | NOL / QBI loss / passive / capital loss / charitable carryforwards | none | 0 |

## dana — 2026


**Form 1120-S — Whitfield Advisory Group, Inc. (SSTB) (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| W-2 box 1 (dana) | Salary − 401(k) deferral + >2% shareholder health insurance | 110,000 − 24,500 + 9,600 | 95,100 |
| W-2 box 3 (dana) | Social Security wages = salary up to 184,500 |  | 110,000 |
| W-2 box 5 (dana) | Medicare wages = salary |  | 110,000 |
| Employer SS (dana) | 6.2% × SS wages | 110,000 × 0.062 | 6,820 |
| Employer Medicare (dana) | 1.45% × salary | 110,000 × 0.0145 | 1,595 |
| FUTA (dana) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (dana) | 0.027 × salary up to 14,000 | 14,000 × 0.027 | 378 |
| 1120-S 1a | Gross receipts |  | 350,000 |
| 1120-S 2 | Cost of goods sold |  | 0 |
| 1120-S 7 | Compensation of officers = salaries + shareholder health insurance | 110,000 + 9,600 | 119,600 |
| 1120-S 12 (part) | Employer payroll taxes on officers (FICA + FUTA + SUTA), to cents | sum of the above | 8,835 |
| 1120-S 11 | Rents |  | 18,000 |
| 1120-S 20 | Insurance |  | 4,200 |
| 1120-S 20 | Other expenses |  | 38,000 |
| 1120-S 14 | Depreciation |  | 1,300 |
| 1120-S 22 / K-1 box 1 | Ordinary business income | 350,000 − 0 − 119,600 − 8,835 − 0 − (18,000 + 4,200 + 38,000 + 1,300 = 61,500) = 160,065, rounded | 160,065 |
| 199A W-2 wages | Lesser of total box 1 and total Medicare wages, officers + employees (Rev. Proc. 2019-11 unmodified box method) | min(95,100 + 0 = 95,100, 110,000 + 0 = 110,000) | 95,100 |

**K-1 and owner-level QBI — whitfield**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| K-1 box 1 | Dana 100% share of ordinary income |  | 160,065 |
| 7206 14 | SEHI deduction = min(premiums 9,600, Medicare wages) | min(9,600, 110,000) | 9,600 |
| QBI | Ordinary income − SEHI (IRS QBI FAQ A39 position) | 160,065 − 9,600 | 150,465 |

**Form 1040 (2026) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | officer W-2 box 1 | 95,100 |
| 1040 2b | Taxable interest |  | 2,100 |
| 1040 3a | Qualified dividends |  | 3,100 |
| 1040 3b | Ordinary dividends |  | 3,400 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 0 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total | K-1 whitfield (nonpassive) | 160,065 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 95,100 + 2,100 + 3,400 + 0 + 0 + 0 + 0 + 0 + 160,065 − NOL 0 | 260,665 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 9,600 |
| 1040 10 | Adjustments to income |  | 9,600 |
| 1040 11 | Adjusted gross income | 260,665 − 9,600 | 251,065 |

**Schedule A (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 0 |
| Sch A 3 | 7.5% × AGI | 251,065 × 0.075 | 18,830 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | officer state withholding 4,700 + KS estimates 4,800 | 9,500 |
| Sch A 5a | State and local income taxes | see detail above | 9,500 |
| Sch A 5b | Real estate taxes |  | 3,900 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 9,500 + 3,900 + 0 | 13,400 |
| Sch A 5e | Smaller of 5d or cap (40,400) |  | 13,400 |
| Sch A 7 | Total taxes |  | 13,400 |
| Sch A 8a/10 | Home mortgage interest |  | 7,800 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 150,639) |  | 2,500 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A (2026) | 0.5%-of-AGI floor on charitable contributions | 251,065 × 0.005 | 1,255 |
| Sch A 14 | Gifts to charity allowed |  | 1,245 |
| Sch A 17 | Total itemized deductions | 0 + 13,400 + 7,800 + 1,245 | 22,445 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 16,100 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 22,445 vs 16,100 | YES |
| 1040 12e | Standard or itemized deduction |  | 22,445 |
| Sec. 68 (2026) | 2/37 reduction of itemized deductions | taxable income before itemized deductions is below the 37% bracket — none | 0 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 251,065 − 22,445 − 0 − 0 | 228,620 |

**Form 8995-A (2026) — taxable income before QBI 228,620 exceeds the threshold 201,750 (top of phase-in range 276,750)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 5–9 | Whitfield Advisory (SSTB): (TI − threshold) ÷ range | (228,620 − 201,750) ÷ 75,000 | 35.8267% |
| Sch A 10 | Applicable percentage = 100% − line 9 |  | 64.1733% |
| Sch A 11 | Applicable % of QBI | 150,465 × 64.1733% | 96,558 |
| Sch A 12 | Applicable % of W-2 wages | 95,100 × 64.1733% | 61,029 |
| Sch A 13 | Applicable % of UBIA | 6,500 × 64.1733% | 4,171 |
| 8995-A 2 | QBI — Whitfield Advisory |  | 96,558 |
| 8995-A 3 | Line 2 × 20% | 96,558 × 0.20 | 19,312 |
| 8995-A 4 | W-2 wages |  | 61,029 |
| 8995-A 5 | Line 4 × 50% |  | 30,515 |
| 8995-A 6 | Line 4 × 25% |  | 15,257 |
| 8995-A 7 | UBIA of qualified property |  | 4,171 |
| 8995-A 8 | Line 7 × 2.5% |  | 104 |
| 8995-A 9 | Line 6 + line 8 |  | 15,361 |
| 8995-A 10 | Greater of line 5 or line 9 |  | 30,515 |
| 8995-A 11 | W-2 wage / UBIA limitation = smaller of line 3 or line 10 |  | 19,312 |
| 8995-A 12 | Phased-in reduction: Part III not required (line 10 ≥ line 3) |  | — |
| 8995-A 13 / 15 | QBI component — Whitfield Advisory |  | 19,312 |
| 8995-A 16 / 27 | Total QBI component | sum of line 15 | 19,312 |
| 8995-A 28 | Qualified REIT dividends and PTP income |  | 0 |
| 8995-A 31 | REIT/PTP component = 20% |  | 0 |
| 8995-A 32 | Deduction before income limitation | 19,312 + 0 | 19,312 |
| 8995-A 33 | Taxable income before QBI deduction |  | 228,620 |
| 8995-A 34 | Net capital gain + qualified dividends |  | 3,100 |
| 8995-A 35 | Line 33 − line 34 | 228,620 − 3,100 | 225,520 |
| 8995-A 36 | Income limitation = line 35 × 20% |  | 45,104 |
| 8995-A 37 / 39 | QBI deduction = smaller of line 32 or line 36 |  | 19,312 |
| 8995-A 40 (2026 draft) | Minimum deduction for active QBI | active QBI 150,465 ≥ 1,000 | 400 |
| 8995-A 41 (2026 draft) | Total QBI deduction = greater of line 39 or 40 |  | 19,312 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 19,312 |
| 1040 15 | Taxable income (not below 0) | 228,620 − 19,312 | 209,308 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 209,308 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 3,100 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 0 |
| QDCG 4 | Line 2 + line 3 | 3,100 + 0 | 3,100 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 209,308 − 3,100 | 206,208 |
| QDCG 6 | 0% rate ceiling | law value | 49,450 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 49,450 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 49,450 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 49,450 − 49,450 | 0 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 3,100 |
| QDCG 12 | Line 10 − line 9 | 3,100 − 0 | 3,100 |
| QDCG 13 | 15% rate ceiling | law value | 545,500 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 209,308 |
| QDCG 15 | Line 5 + line 9 | 206,208 + 0 | 206,208 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 209,308 − 206,208 | 3,100 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 3,100 |
| QDCG 18 | Line 17 × 15% | 3,100 × 0.15 | 465 |
| QDCG 19 | Line 9 + line 17 |  | 3,100 |
| QDCG 20 | Line 10 − line 19 | 3,100 − 3,100 | 0 |
| QDCG 21 | Line 20 × 20% | 0 × 0.20 | 0 |
| QDCG 22 | Tax on line 5 (206,208) | Tax Computation Worksheet: 12,400×10% + 38,000×12% + 55,300×22% + 96,075×24% + 4,433×32% | 42,443 |
| QDCG 23 | Lines 18 + 21 + 22 | 465 + 0 + 42,443 | 42,908 |
| QDCG 24 | Tax on line 1 (209,308) | Tax Computation Worksheet: 12,400×10% + 38,000×12% + 55,300×22% + 96,075×24% + 7,533×32% | 43,435 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 42,908 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 42,908 |

**Form 6251 — Alternative Minimum Tax (2026 — 2025 form layout applied with 2026 law values)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 41,757 − 0 | 41,757 |
| 6251 1b | AGI − line 1a (may be negative) | 251,065 − 41,757 | 209,308 |
| 6251 2a | Taxes from Schedule A line 7 |  | 13,400 |
| 6251 4 | AMTI | combine lines 1b–3 | 222,708 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 500,000) | law value | 90,100 |
| 6251 6 | Line 4 − line 5 (not below 0) | 222,708 − 90,100 | 132,608 |
| 6251 12 | Amount from line 6 |  | 132,608 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 3,100 |
| 6251 16 | Smaller of line 12 or line 15 |  | 3,100 |
| 6251 17 | Line 12 − line 16 | 132,608 − 3,100 | 129,508 |
| 6251 18 | 26% if ≤ 244,500, else 28% − 4,890 |  | 33,672 |
| 6251 19 | 0% rate ceiling | law value | 49,450 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 206,208 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 0 |
| 6251 22 | Smaller of line 12 or line 13 |  | 3,100 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 0 |
| 6251 24 | Line 22 − line 23 |  | 3,100 |
| 6251 25 | 15% rate ceiling | law value | 545,500 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 0 + 206,208 | 206,208 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 339,292 |
| 6251 30 | Smaller of line 24 or line 29 |  | 3,100 |
| 6251 31 | Line 30 × 15% |  | 465 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 3,100 − 3,100 | 0 |
| 6251 34 | Line 33 × 20% |  | 0 |
| 6251 38 | Lines 18 + 31 + 34 | 33,672 + 465 + 0 | 34,137 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 34,478 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 34,137 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 34,137 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 42,908 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 34,137 − 42,908 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 110,000 |
| 8959 6 | Wages over 200,000 | 110,000 − 200,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 2,100 |
| 8960 2 | Ordinary dividends |  | 3,400 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 160,065 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -160,065 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 0 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 0 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 5,500 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 9,500 × 5,500 ÷ 251,065 | 208 |
| 8960 12 | Net investment income | 5,500 − 208 | 5,292 |
| 8960 13 | MAGI (= AGI) |  | 251,065 |
| 8960 14 | Threshold | law value | 200,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 51,065 |
| 8960 16 | Smaller of line 12 or line 15 |  | 5,292 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 5,292 × 0.038 | 201 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 42,908 + 0 | 42,908 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 42,908 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 201 |
| 1040 24 | Total tax | 42,908 + 0 + 0 + 201 | 43,109 |
| 1040 25d | Federal income tax withheld | officer W-2 box 2 | 19,000 |
| 1040 26 | Estimated tax payments | 3 × 6,500 | 19,500 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 43,109 − 19,000 − 19,500 | 4,609 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | Stock basis — whitfield (Form 7203) | opening 80,330 + income 160,065 − distributions 125,000 | 115,395 |
| Y/E | Stock basis — alternative if the 2026 facts' opening basis of 0 is used | 0 + 160,065 − 125,000 | 35,065 |
| Y/E | NOL / QBI loss / passive / capital loss / charitable carryforwards | none | 0 |

---

# 3. Buildwell — Marco & Elena (MFJ, S corporation with two officer-shareholders, one child)

Household id: `buildwell`

**Notes and ambiguities for this household**

- The S corporation's 2,500 charitable gift is treated as a cash gift on Schedule A (and reduces stock basis). It does not reduce QBI.
- QBI is shown for the business as one trade or business on the joint return (Marco's SEHI deduction reduces it).
- Taxable income is below the QBI threshold in both years, so Form 8995 applies and the W-2 wage/UBIA figures are informational.
- 2026 estimates: three payments listed (fourth is 0).

## buildwell — 2025


**Form 1120-S — Buildwell Contracting, Inc. (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| W-2 box 1 (marco) | Salary − 401(k) deferral + >2% shareholder health insurance | 92,000 − 12,000 + 14,400 | 94,400 |
| W-2 box 3 (marco) | Social Security wages = salary up to 176,100 |  | 92,000 |
| W-2 box 5 (marco) | Medicare wages = salary |  | 92,000 |
| Employer SS (marco) | 6.2% × SS wages | 92,000 × 0.062 | 5,704 |
| Employer Medicare (marco) | 1.45% × salary | 92,000 × 0.0145 | 1,334 |
| FUTA (marco) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (marco) | 0.027 × salary up to 14,000 | 14,000 × 0.027 | 378 |
| W-2 box 1 (elena) | Salary − 401(k) deferral + >2% shareholder health insurance | 44,000 − 0 + 0 | 44,000 |
| W-2 box 3 (elena) | Social Security wages = salary up to 176,100 |  | 44,000 |
| W-2 box 5 (elena) | Medicare wages = salary |  | 44,000 |
| Employer SS (elena) | 6.2% × SS wages | 44,000 × 0.062 | 2,728 |
| Employer Medicare (elena) | 1.45% × salary | 44,000 × 0.0145 | 638 |
| FUTA (elena) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (elena) | 0.027 × salary up to 14,000 | 14,000 × 0.027 | 378 |
| 1120-S 1a | Gross receipts |  | 2,350,000 |
| 1120-S 2 | Cost of goods sold |  | 1,290,000 |
| 1120-S 7 | Compensation of officers = salaries + shareholder health insurance | 136,000 + 14,400 | 150,400 |
| 1120-S 12 (part) | Employer payroll taxes on officers (FICA + FUTA + SUTA), to cents | sum of the above | 11,244 |
| 1120-S 8 | Salaries and wages (employees) |  | 412,000 |
| 1120-S 12 | Payroll taxes on employees |  | 37,900 |
| 1120-S 18 | Employee benefits |  | 31,000 |
| 1120-S 11 | Rents |  | 54,000 |
| 1120-S 13 | Interest |  | 9,500 |
| 1120-S 20 | Insurance |  | 48,000 |
| 1120-S 9 | Repairs |  | 22,000 |
| 1120-S 20 | Other expenses |  | 86,000 |
| 1120-S 14 | Depreciation |  | 41,000 |
| 1120-S 22 / K-1 box 1 | Ordinary business income | 2,350,000 − 1,290,000 − 150,400 − 11,244 − 0 − (412,000 + 37,900 + 31,000 + 54,000 + 9,500 + 48,000 + 22,000 + 86,000 + 41,000 = 741,400) = 156,956, rounded | 156,956 |
| 199A W-2 wages | Lesser of total box 1 and total Medicare wages, officers + employees (Rev. Proc. 2019-11 unmodified box method) | min(138,400 + 412,000 = 550,400, 136,000 + 412,000 = 548,000) | 548,000 |

**K-1s and owner-level QBI — buildwell**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| K-1 box 1 (Marco 60%) |  | 156,956 × 0.60 | 94,174 |
| K-1 box 1 (Elena 40%) |  | 156,956 × 0.40 | 62,782 |
| K-1 box 12a | Charitable contributions (separately stated; → Schedule A) | 1,500 + 1,000 | 2,500 |
| 7206 14 | SEHI deduction (Marco) = min(premiums 14,400, his Medicare wages) |  | 14,400 |
| QBI | Ordinary income − SEHI (FAQ A39 position) | 156,956 − 14,400 | 142,556 |

**Form 1040 (2025) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | officer W-2s box 1 (Marco + Elena) | 138,400 |
| 1040 2b | Taxable interest |  | 3,100 |
| 1040 3a | Qualified dividends |  | 0 |
| 1040 3b | Ordinary dividends |  | 0 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 0 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total | K-1s buildwell (nonpassive) | 156,956 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 138,400 + 3,100 + 0 + 0 + 0 + 0 + 0 + 0 + 156,956 − NOL 0 | 298,456 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 14,400 |
| 1040 10 | Adjustments to income |  | 14,400 |
| 1040 11 | Adjusted gross income | 298,456 − 14,400 | 284,056 |

**Schedule A (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 0 |
| Sch A 3 | 7.5% × AGI | 284,056 × 0.075 | 21,304 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | officer state withholding 4,400 + 1,900 + KS estimates 12,000 | 18,300 |
| Sch A 5a | State and local income taxes | see detail above | 18,300 |
| Sch A 5b | Real estate taxes |  | 7,400 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 18,300 + 7,400 + 0 | 25,700 |
| Sch A 5e | Smaller of 5d or cap (40,000) |  | 25,700 |
| Sch A 7 | Total taxes |  | 25,700 |
| Sch A 8a/10 | Home mortgage interest |  | 11,800 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 170,434) | personal 6,000 + K-1 2,500 | 8,500 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A 14 | Gifts to charity allowed |  | 8,500 |
| Sch A 17 | Total itemized deductions | 0 + 25,700 + 11,800 + 8,500 | 46,000 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 31,500 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 46,000 vs 31,500 | YES |
| 1040 12e | Standard or itemized deduction |  | 46,000 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 284,056 − 46,000 − 0 − 0 | 238,056 |

**Form 8995 (2025) — taxable income before QBI 238,056 is at or below the threshold 394,600**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8995 1i | QBI — Buildwell Contracting | see QBI detail above | 142,556 |
| 8995 2 | Total QBI | sum of line 1 | 142,556 |
| 8995 3 | QBI net loss carryforward from prior year (incl. released suspended QBI losses) |  | 0 |
| 8995 4 | Total QBI (not below 0) | 142,556 + (0) | 142,556 |
| 8995 5 | QBI component = line 4 × 20% | 142,556 × 0.20 | 28,511 |
| 8995 6 | Qualified REIT dividends and PTP income |  | 0 |
| 8995 9 | REIT/PTP component = 20% | 0 × 0.20 | 0 |
| 8995 10 | Deduction before income limitation | 28,511 + 0 | 28,511 |
| 8995 11 | Taxable income before QBI deduction |  | 238,056 |
| 8995 12 | Net capital gain + qualified dividends |  | 0 |
| 8995 13 | Line 11 − line 12 (not below 0) | 238,056 − 0 | 238,056 |
| 8995 14 | Income limitation = line 13 × 20% | 238,056 × 0.20 | 47,611 |
| 8995 15 | Smaller of line 10 or line 14 |  | 28,511 |
| 8995 16 | QBI net loss carryforward to next year | min(0, line 2 + line 3) | 0 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 28,511 |
| 1040 15 | Taxable income (not below 0) | 238,056 − 28,511 | 209,545 |
| 1040 16 | Tax on taxable income | Tax Computation Worksheet: 23,850×10% + 73,100×12% + 109,750×22% + 2,845×24% | 35,985 |
| 1040 16 | Regular tax |  | 35,985 |

**Form 6251 — Alternative Minimum Tax (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 74,511 − 0 | 74,511 |
| 6251 1b | AGI − line 1a (may be negative) | 284,056 − 74,511 | 209,545 |
| 6251 2a | Taxes from Schedule A line 7 |  | 25,700 |
| 6251 4 | AMTI | combine lines 1b–3 | 235,245 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 1,252,700) | law value | 137,000 |
| 6251 6 | Line 4 − line 5 (not below 0) | 235,245 − 137,000 | 98,245 |
| 6251 7 | 26% of line 6 if ≤ 239,100, else 28% − 4,782 |  | 25,544 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 25,544 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 35,985 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 25,544 − 35,985 | 0 |

**Schedule 8812 — Child tax credit**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8812 5/8 | 1 qualifying children × 2,200 | child born 2010-07-30 — under 17 at year-end | 2,200 |
| 8812 10–11 | Phase-out: 5% × AGI over 400,000 (rounded up to 1,000) | 0 × 0.05 | 0 |
| 8812 12 | Line 8 − line 11 |  | 2,200 |
| 8812 14 / 1040 19 | Child tax credit (limited to tax, line 18) |  | 2,200 |
| 8812 27 / 1040 28 | Additional (refundable) child tax credit | line 12 − line 14 = 0 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 136,000 |
| 8959 6 | Wages over 250,000 | 136,000 − 250,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 3,100 |
| 8960 2 | Ordinary dividends |  | 0 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 156,956 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -156,956 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 0 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 0 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 3,100 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 18,300 × 3,100 ÷ 284,056 | 200 |
| 8960 12 | Net investment income | 3,100 − 200 | 2,900 |
| 8960 13 | MAGI (= AGI) |  | 284,056 |
| 8960 14 | Threshold | law value | 250,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 34,056 |
| 8960 16 | Smaller of line 12 or line 15 |  | 2,900 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 2,900 × 0.038 | 110 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 35,985 + 0 | 35,985 |
| 1040 19 | Child tax credit |  | 2,200 |
| 1040 22 | Line 18 − credits |  | 33,785 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 110 |
| 1040 24 | Total tax | 33,785 + 0 + 0 + 110 | 33,895 |
| 1040 25d | Federal income tax withheld | officer W-2s box 2 | 21,700 |
| 1040 26 | Estimated tax payments | 4 × 9,000 | 36,000 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 33,895 − 21,700 − 36,000 | -23,805 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | Stock basis — buildwell (both spouses combined) | opening 286,000 + income 156,956 − distributions 220,000 − charitable 2,500 | 220,456 |
| Y/E | NOL / QBI loss / passive / capital loss / charitable carryforwards | none | 0 |

## buildwell — 2026


**Form 1120-S — Buildwell Contracting, Inc. (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| W-2 box 1 (marco) | Salary − 401(k) deferral + >2% shareholder health insurance | 95,000 − 12,000 + 14,400 | 97,400 |
| W-2 box 3 (marco) | Social Security wages = salary up to 184,500 |  | 95,000 |
| W-2 box 5 (marco) | Medicare wages = salary |  | 95,000 |
| Employer SS (marco) | 6.2% × SS wages | 95,000 × 0.062 | 5,890 |
| Employer Medicare (marco) | 1.45% × salary | 95,000 × 0.0145 | 1,377.50 |
| FUTA (marco) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (marco) | 0.027 × salary up to 14,000 | 14,000 × 0.027 | 378 |
| W-2 box 1 (elena) | Salary − 401(k) deferral + >2% shareholder health insurance | 45,000 − 0 + 0 | 45,000 |
| W-2 box 3 (elena) | Social Security wages = salary up to 184,500 |  | 45,000 |
| W-2 box 5 (elena) | Medicare wages = salary |  | 45,000 |
| Employer SS (elena) | 6.2% × SS wages | 45,000 × 0.062 | 2,790 |
| Employer Medicare (elena) | 1.45% × salary | 45,000 × 0.0145 | 652.50 |
| FUTA (elena) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (elena) | 0.027 × salary up to 14,000 | 14,000 × 0.027 | 378 |
| 1120-S 1a | Gross receipts |  | 2,480,000 |
| 1120-S 2 | Cost of goods sold |  | 1,355,000 |
| 1120-S 7 | Compensation of officers = salaries + shareholder health insurance | 140,000 + 14,400 | 154,400 |
| 1120-S 12 (part) | Employer payroll taxes on officers (FICA + FUTA + SUTA), to cents | sum of the above | 11,550 |
| 1120-S 8 | Salaries and wages (employees) |  | 428,000 |
| 1120-S 12 | Payroll taxes on employees |  | 39,400 |
| 1120-S 18 | Employee benefits |  | 31,000 |
| 1120-S 11 | Rents |  | 54,000 |
| 1120-S 13 | Interest |  | 9,500 |
| 1120-S 20 | Insurance |  | 48,000 |
| 1120-S 9 | Repairs |  | 22,000 |
| 1120-S 20 | Other expenses |  | 91,000 |
| 1120-S 14 | Depreciation |  | 36,000 |
| 1120-S 22 / K-1 box 1 | Ordinary business income | 2,480,000 − 1,355,000 − 154,400 − 11,550 − 0 − (428,000 + 39,400 + 31,000 + 54,000 + 9,500 + 48,000 + 22,000 + 91,000 + 36,000 = 758,900) = 200,150, rounded | 200,150 |
| 199A W-2 wages | Lesser of total box 1 and total Medicare wages, officers + employees (Rev. Proc. 2019-11 unmodified box method) | min(142,400 + 428,000 = 570,400, 140,000 + 428,000 = 568,000) | 568,000 |

**K-1s and owner-level QBI — buildwell**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| K-1 box 1 (Marco 60%) |  | 200,150 × 0.60 | 120,090 |
| K-1 box 1 (Elena 40%) |  | 200,150 × 0.40 | 80,060 |
| K-1 box 12a | Charitable contributions (separately stated; → Schedule A) | 1,500 + 1,000 | 2,500 |
| 7206 14 | SEHI deduction (Marco) = min(premiums 14,400, his Medicare wages) |  | 14,400 |
| QBI | Ordinary income − SEHI (FAQ A39 position) | 200,150 − 14,400 | 185,750 |

**Form 1040 (2026) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | officer W-2s box 1 (Marco + Elena) | 142,400 |
| 1040 2b | Taxable interest |  | 3,100 |
| 1040 3a | Qualified dividends |  | 0 |
| 1040 3b | Ordinary dividends |  | 0 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 0 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total | K-1s buildwell (nonpassive) | 200,150 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 142,400 + 3,100 + 0 + 0 + 0 + 0 + 0 + 0 + 200,150 − NOL 0 | 345,650 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 14,400 |
| 1040 10 | Adjustments to income |  | 14,400 |
| 1040 11 | Adjusted gross income | 345,650 − 14,400 | 331,250 |

**Schedule A (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 0 |
| Sch A 3 | 7.5% × AGI | 331,250 × 0.075 | 24,844 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | officer state withholding 4,400 + 1,900 + KS estimates 9,600 | 15,900 |
| Sch A 5a | State and local income taxes | see detail above | 15,900 |
| Sch A 5b | Real estate taxes |  | 7,400 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 15,900 + 7,400 + 0 | 23,300 |
| Sch A 5e | Smaller of 5d or cap (40,400) |  | 23,300 |
| Sch A 7 | Total taxes |  | 23,300 |
| Sch A 8a/10 | Home mortgage interest |  | 11,800 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 198,750) | personal 6,000 + K-1 2,500 | 8,500 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A (2026) | 0.5%-of-AGI floor on charitable contributions | 331,250 × 0.005 | 1,656 |
| Sch A 14 | Gifts to charity allowed |  | 6,844 |
| Sch A 17 | Total itemized deductions | 0 + 23,300 + 11,800 + 6,844 | 41,944 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 32,200 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 41,944 vs 32,200 | YES |
| 1040 12e | Standard or itemized deduction |  | 41,944 |
| Sec. 68 (2026) | 2/37 reduction of itemized deductions | taxable income before itemized deductions is below the 37% bracket — none | 0 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 331,250 − 41,944 − 0 − 0 | 289,306 |

**Form 8995 (2026) — taxable income before QBI 289,306 is at or below the threshold 403,500**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8995 1i | QBI — Buildwell Contracting | see QBI detail above | 185,750 |
| 8995 2 | Total QBI | sum of line 1 | 185,750 |
| 8995 3 | QBI net loss carryforward from prior year (incl. released suspended QBI losses) |  | 0 |
| 8995 4 | Total QBI (not below 0) | 185,750 + (0) | 185,750 |
| 8995 5 | QBI component = line 4 × 20% | 185,750 × 0.20 | 37,150 |
| 8995 6 | Qualified REIT dividends and PTP income |  | 0 |
| 8995 9 | REIT/PTP component = 20% | 0 × 0.20 | 0 |
| 8995 10 | Deduction before income limitation | 37,150 + 0 | 37,150 |
| 8995 11 | Taxable income before QBI deduction |  | 289,306 |
| 8995 12 | Net capital gain + qualified dividends |  | 0 |
| 8995 13 | Line 11 − line 12 (not below 0) | 289,306 − 0 | 289,306 |
| 8995 14 | Income limitation = line 13 × 20% | 289,306 × 0.20 | 57,861 |
| 8995 15 | Smaller of line 10 or line 14 |  | 37,150 |
| 8995 16 (2026 draft) | Minimum deduction for active QBI: $400 if current-year QBI from materially-participated businesses ≥ $1,000 | active QBI 185,750 | 400 |
| 8995 17 (2026 draft) | QBI deduction = greater of line 15 or line 16 |  | 37,150 |
| 8995 18 (2026 draft) | QBI net loss carryforward to next year | min(0, line 2 + line 3) | 0 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 37,150 |
| 1040 15 | Taxable income (not below 0) | 289,306 − 37,150 | 252,156 |
| 1040 16 | Tax on taxable income | Tax Computation Worksheet: 24,800×10% + 76,000×12% + 110,600×22% + 40,756×24% | 45,713 |
| 1040 16 | Regular tax |  | 45,713 |

**Form 6251 — Alternative Minimum Tax (2026 — 2025 form layout applied with 2026 law values)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 79,094 − 0 | 79,094 |
| 6251 1b | AGI − line 1a (may be negative) | 331,250 − 79,094 | 252,156 |
| 6251 2a | Taxes from Schedule A line 7 |  | 23,300 |
| 6251 4 | AMTI | combine lines 1b–3 | 275,456 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 1,000,000) | law value | 140,200 |
| 6251 6 | Line 4 − line 5 (not below 0) | 275,456 − 140,200 | 135,256 |
| 6251 7 | 26% of line 6 if ≤ 244,500, else 28% − 4,890 |  | 35,167 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 35,167 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 45,713 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 35,167 − 45,713 | 0 |

**Schedule 8812 — Child tax credit**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8812 5/8 | 1 qualifying children × 2,200 | child born 2010-07-30 — under 17 at year-end | 2,200 |
| 8812 10–11 | Phase-out: 5% × AGI over 400,000 (rounded up to 1,000) | 0 × 0.05 | 0 |
| 8812 12 | Line 8 − line 11 |  | 2,200 |
| 8812 14 / 1040 19 | Child tax credit (limited to tax, line 18) |  | 2,200 |
| 8812 27 / 1040 28 | Additional (refundable) child tax credit | line 12 − line 14 = 0 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 140,000 |
| 8959 6 | Wages over 250,000 | 140,000 − 250,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 3,100 |
| 8960 2 | Ordinary dividends |  | 0 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 200,150 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -200,150 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 0 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 0 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 3,100 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 15,900 × 3,100 ÷ 331,250 | 149 |
| 8960 12 | Net investment income | 3,100 − 149 | 2,951 |
| 8960 13 | MAGI (= AGI) |  | 331,250 |
| 8960 14 | Threshold | law value | 250,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 81,250 |
| 8960 16 | Smaller of line 12 or line 15 |  | 2,951 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 2,951 × 0.038 | 112 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 45,713 + 0 | 45,713 |
| 1040 19 | Child tax credit |  | 2,200 |
| 1040 22 | Line 18 − credits |  | 43,513 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 112 |
| 1040 24 | Total tax | 43,513 + 0 + 0 + 112 | 43,625 |
| 1040 25d | Federal income tax withheld | officer W-2s box 2 | 22,200 |
| 1040 26 | Estimated tax payments | 3 × 10,000 | 30,000 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 43,625 − 22,200 − 30,000 | -8,575 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | Stock basis — buildwell (both spouses combined) | opening 220,456 + income 200,150 − distributions 230,000 − charitable 2,500 | 188,106 |
| Y/E | NOL / QBI loss / passive / capital loss / charitable carryforwards | none | 0 |

---

# 4. Priya — Priya Fictiva (single; S corporation + 50% partnership + two rentals + outside passive K-1)

Household id: `priya`

**Notes and ambiguities for this household**

- S corporation ordinary income 2026 lands exactly on 50 cents (276,252.50) because officer payroll taxes are carried to cents (10,747.50); rounded half-up to 276,253. Rounding the payroll tax line to whole dollars first would give 276,252.
- `ordinaryIncome:twinoaks` is the partnership's total ordinary business income (Form 1065 line 23, after the guaranteed payment). Priya's 50% K-1 share is half of it.
- All of the SE tax arises from Twin Oaks (ordinary share + guaranteed payment). Per the stated convention the whole one-half SE tax deduction reduces Twin Oaks QBI, even though part of it relates to the guaranteed payment, which is not QBI.
- Passive losses: Form 8582 allocates the unallowed loss pro rata by overall loss. For QBI the allowed medinvest loss is taken from the oldest layer first (FIFO, Reg. 1.199A-3(b)(1)(iv)); in both years the allowed amount comes entirely out of prior-year layers, so it is entered on Schedule C (Form 8995-A) line 2 rather than as a current-year business loss. `qbi:medinvest` in the JSON is the total medinvest QBI loss taken into account in the year (current + released). A pro-rata reading would give the same total and the same deduction.
- Oak Avenue (qbiEligible) has no W-2 wages; its component is limited by 2.5% of UBIA, which is not binding.
- Oak Avenue is treated as an ordinary passive rental (not a self-rental), so its income absorbs passive losses and is net investment income.
- The special $25,000 allowance is fully phased out (MAGI over 150,000) in both years.
- 2025 preparer override: Twin Oaks W-2 wages share 26,500 instead of the computed 24,000. It does not change the deduction because the wage limit is not binding.
- 2026 SALT: AGI is above 505,000, so the phase-down worksheet runs; the reduced cap still exceeds taxes paid.

## priya — 2025


**Form 1120-S — Fictiva Dental Lab, Inc. (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| W-2 box 1 (priya) | Salary − 401(k) deferral + >2% shareholder health insurance | 130,000 − 23,500 + 8,400 | 114,900 |
| W-2 box 3 (priya) | Social Security wages = salary up to 176,100 |  | 130,000 |
| W-2 box 5 (priya) | Medicare wages = salary |  | 130,000 |
| Employer SS (priya) | 6.2% × SS wages | 130,000 × 0.062 | 8,060 |
| Employer Medicare (priya) | 1.45% × salary | 130,000 × 0.0145 | 1,885 |
| FUTA (priya) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (priya) | 0.027 × salary up to 14,000 | 14,000 × 0.027 | 378 |
| Employer retirement (priya) | min(requested, 25% × salary, 415(c) limit − regular deferral) | min(20,000, 32,500, 70,000 − 23,500 = 46,500) | 20,000 |
| 1120-S 1a | Gross receipts |  | 1,620,000 |
| 1120-S 2 | Cost of goods sold |  | 540,000 |
| 1120-S 7 | Compensation of officers = salaries + shareholder health insurance | 130,000 + 8,400 | 138,400 |
| 1120-S 12 (part) | Employer payroll taxes on officers (FICA + FUTA + SUTA), to cents | sum of the above | 10,365 |
| 1120-S 17 | Employer retirement contribution |  | 20,000 |
| 1120-S 8 | Salaries and wages (employees) |  | 385,000 |
| 1120-S 12 | Payroll taxes on employees |  | 35,400 |
| 1120-S 18 | Employee benefits |  | 26,000 |
| 1120-S 11 | Rents |  | 96,000 |
| 1120-S 20 | Insurance |  | 21,000 |
| 1120-S 20 | Other expenses |  | 74,000 |
| 1120-S 14 | Depreciation |  | 28,000 |
| 1120-S 22 / K-1 box 1 | Ordinary business income | 1,620,000 − 540,000 − 138,400 − 10,365 − 20,000 − (385,000 + 35,400 + 26,000 + 96,000 + 21,000 + 74,000 + 28,000 = 665,400) = 245,835, rounded | 245,835 |
| 199A W-2 wages | Lesser of total box 1 and total Medicare wages, officers + employees (Rev. Proc. 2019-11 unmodified box method) | min(114,900 + 385,000 = 499,900, 130,000 + 385,000 = 515,000) | 499,900 |

**Form 1065 — Twin Oaks Ventures LLC (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1065 1a | Gross receipts |  | 410,000 |
| 1065 9 | Wages |  | 48,000 |
| 1065 14 | Payroll taxes |  | 4,400 |
| 1065 15 | Interest |  | 38,000 |
| 1065 16 | Depreciation |  | 52,000 |
| 1065 21 | Other expenses |  | 61,000 |
| 1065 10 | Guaranteed payments to partners |  | 24,000 |
| 1065 23 | Ordinary business income | 410,000 − 48,000 − 4,400 − 61,000 − 52,000 − 38,000 − 24,000 | 182,600 |
| K-1 box 1 (Priya 50%) |  | 182,600 × 0.50 | 91,300 |
| K-1 box 4a | Guaranteed payment |  | 24,000 |
| K-1 box 14A | SE earnings = share of ordinary income + guaranteed payment | 91,300 + 24,000 | 115,300 |
| K-1 box 20Z | W-2 wages share | PREPARER OVERRIDE act[twinoaks].w2Wages = 26,500 (computed 50% × 48,000 = 24,000) | 26,500 |
| K-1 box 20Z | UBIA share | 50% × 1,450,000 | 725,000 |

**Schedule E page 1 — rentals (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch E (maple) | 12 Maple Street duplex: rents − taxes − insurance − repairs − interest − other − depreciation | 31,200 − 5,900 − 2,600 − 9,800 − 14,800 − 2,100 − 11,600 | -15,600 |
| Sch E (oak) | 400 Oak Avenue office suite | 58,800 − 9,200 − 3,100 − 2,700 − 12,400 − 1,800 − 14,300 | 15,300 |
| K-1 (medinvest) | Sample Medical Investors LP: box 1 ordinary (passive); box 5 interest 310 |  | -9,400 |

**Form 8582 — Passive Activity Loss Limitations (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8582 1a | Rental real estate w/ active participation — net income (oak) |  | 15,300 |
| 8582 1b | — net loss (maple) |  | -15,600 |
| 8582 1c | — prior-year unallowed losses (maple) | 2023: 7,400 + 2024: 12,900 | -20,300 |
| 8582 1d | Combine 1a–1c |  | -20,600 |
| 8582 2b | Other passive — net loss (medinvest) |  | -9,400 |
| 8582 2c | — prior-year unallowed losses (medinvest) | 2024: 6,200 | -6,200 |
| 8582 2d | Combine 2a–2c |  | -15,600 |
| 8582 3 | Combine 1d and 2d |  | -36,200 |
| 8582 4 | Smaller of loss on 1d or loss on 3 |  | 20,600 |
| 8582 6–9 | Special allowance: MAGI is over 150,000 (see AGI below) | phased out completely | 0 |
| 8582 10 | Income on lines 1a and 2a |  | 15,300 |
| 8582 11 | Total losses allowed | line 9 + line 10 | 15,300 |
| 8582 Pt VII (a) | Overall loss — maple | 15,600 + 20,300 | 35,900 |
| 8582 Pt VII (a) | Overall loss — medinvest | 9,400 + 6,200 | 15,600 |
| 8582 Pt VII (c) | Unallowed loss — maple | 36,200 × 35,900 ÷ 51,500 = 25,234.56 | 25,235 |
| 8582 Pt VII (c) | Unallowed loss — medinvest | 36,200 × 15,600 ÷ 51,500 = 10,965.44 | 10,965 |
| 8582 Pt VIII (c) | Allowed loss — maple | 35,900 − 25,235 | 10,665 |
| 8582 Pt VIII (c) | Allowed loss — medinvest | 15,600 − 10,965 | 4,635 |
| QBI loss tracking | medinvest allowed loss by layer (FIFO, Reg. 1.199A-3(b)(1)(iv)): prior-year layers / current year | prior 4,635 / current 0 | 4,635 |
| Suspended Y/E | maple layers remaining | 2024: 9,635 + 2025: 15,600 | 25,235 |
| Suspended Y/E | medinvest layers remaining (all QBI) | 2024: 1,565 + 2025: 9,400 | 10,965 |

**Schedule E summary**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch E II | fictiva K-1 (nonpassive) |  | 245,835 |
| Sch E II | twinoaks K-1 ordinary + guaranteed payment (nonpassive) | 91,300 + 24,000 | 115,300 |
| Sch E I | oak rental income (passive) |  | 15,300 |
| Sch E I | maple rental loss allowed |  | -10,665 |
| Sch E II | medinvest loss allowed (passive) |  | -4,635 |
| Sch E 41 | Total | 245,835 + 115,300 + 15,300 − 10,665 − 4,635 | 361,135 |

**Schedule SE (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| SE 2/3 | Net profit / partnership SE earnings |  | 115,300 |
| SE 4a/6 | Net earnings = line 3 × 92.35% | 115,300 × 0.9235 = 106,479.55 | 106,480 |
| SE 9 | Wage base 176,100 − Social Security wages 130,000 |  | 46,100 |
| SE 10 | Smaller of line 6 or 9 × 12.4% | 46,100 × 0.124 | 5,716 |
| SE 11 | Line 6 × 2.9% | 106,480 × 0.029 | 3,088 |
| SE 12 | Self-employment tax → Sch 2 line 4 | 5,716 + 3,088 | 8,804 |
| SE 13 | Deduction for one-half → Sch 1 line 15 |  | 4,402 |

**Owner-level QBI by business**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QBI fictiva | Ordinary income − SEHI (FAQ A39) | 245,835 − 8,400 | 237,435 |
| QBI twinoaks | Share of ordinary income − one-half SE tax (guaranteed payment is not QBI) | 91,300 − 4,402 | 86,898 |
| QBI oak | Rental treated as a trade or business (qbiEligible) |  | 15,300 |
| QBI maple | Not a qualified trade or business |  | 0 |
| QBI medinvest | Current-year loss allowed 0; released prior-year suspended QBI loss 4,635 → Schedule C line 2 |  | -4,635 |
| Sch B (8995-A) | Aggregation 1 QBI = fictiva + twinoaks | 237,435 + 86,898 | 324,333 |
| Sch B (8995-A) | Aggregation 1 W-2 wages | 499,900 + 26,500 | 526,400 |
| Sch B (8995-A) | Aggregation 1 UBIA | 240,000 + 725,000 | 965,000 |

**Form 1040 (2025) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | officer W-2 box 1 | 114,900 |
| 1040 2b | Taxable interest | bank 5,200 + medinvest K-1 310 | 5,510 |
| 1040 3a | Qualified dividends |  | 7,900 |
| 1040 3b | Ordinary dividends |  | 8,800 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 0 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total |  | 361,135 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 114,900 + 5,510 + 8,800 + 0 + 0 + 0 + 0 + 0 + 361,135 − NOL 0 | 490,345 |
| Sch 1 line 15 | Deductible part of SE tax |  | 4,402 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 8,400 |
| 1040 10 | Adjustments to income |  | 12,802 |
| 1040 11 | Adjusted gross income | 490,345 − 12,802 | 477,543 |

**Schedule A (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 0 |
| Sch A 3 | 7.5% × AGI | 477,543 × 0.075 | 35,816 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | officer state withholding 6,800 + KS estimates 18,000 | 24,800 |
| Sch A 5a | State and local income taxes | see detail above | 24,800 |
| Sch A 5b | Real estate taxes |  | 8,900 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 24,800 + 8,900 + 0 | 33,700 |
| Sch A 5e | Smaller of 5d or cap (40,000) |  | 33,700 |
| Sch A 7 | Total taxes |  | 33,700 |
| Sch A 8a/10 | Home mortgage interest |  | 16,400 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 286,526) |  | 12,000 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A 14 | Gifts to charity allowed |  | 12,000 |
| Sch A 17 | Total itemized deductions | 0 + 33,700 + 16,400 + 12,000 | 62,100 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 15,750 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 62,100 vs 15,750 | YES |
| 1040 12e | Standard or itemized deduction |  | 62,100 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 477,543 − 62,100 − 0 − 0 | 415,443 |

**Form 8995-A (2025) — taxable income before QBI 415,443 exceeds the threshold 197,300 (top of phase-in range 247,300)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch C 1(a) | QBI/(loss) — Aggregation 1 (fictiva + twinoaks) |  | 324,333 |
| Sch C 1(a) | QBI/(loss) — Oak Avenue rental |  | 15,300 |
| Sch C 2 | Prior-year QBI net loss carryforward (incl. released suspended QBI losses) |  | -4,635 |
| Sch C 3 | Total losses | negative line 1(a) amounts + line 2 | -4,635 |
| Sch C 4 | Total income | positive line 1(a) amounts | 339,633 |
| Sch C 5 | Losses netted with income | −min(abs(line 3), line 4) | -4,635 |
| Sch C 1(b) | Reduction for loss netting — Aggregation 1 (fictiva + twinoaks) | 4,635 × 324,333 ÷ 339,633 | -4,426 |
| Sch C 1(c) | Adjusted QBI — Aggregation 1 (fictiva + twinoaks) | (a) + (b) | 319,907 |
| Sch C 1(b) | Reduction for loss netting — Oak Avenue rental | 4,635 × 15,300 ÷ 339,633 | -209 |
| Sch C 1(c) | Adjusted QBI — Oak Avenue rental | (a) + (b) | 15,091 |
| Sch C 6 | QBI net loss carryforward to next year | line 3 + abs(line 5), not above 0 | 0 |
| 8995-A 2 | QBI — Aggregation 1 (fictiva + twinoaks) |  | 319,907 |
| 8995-A 3 | Line 2 × 20% | 319,907 × 0.20 | 63,981 |
| 8995-A 4 | W-2 wages |  | 526,400 |
| 8995-A 5 | Line 4 × 50% |  | 263,200 |
| 8995-A 6 | Line 4 × 25% |  | 131,600 |
| 8995-A 7 | UBIA of qualified property |  | 965,000 |
| 8995-A 8 | Line 7 × 2.5% |  | 24,125 |
| 8995-A 9 | Line 6 + line 8 |  | 155,725 |
| 8995-A 10 | Greater of line 5 or line 9 |  | 263,200 |
| 8995-A 11 | W-2 wage / UBIA limitation = smaller of line 3 or line 10 |  | 63,981 |
| 8995-A 12 | Phased-in reduction: not applicable (TI above the range) |  | — |
| 8995-A 13 / 15 | QBI component — Aggregation 1 (fictiva + twinoaks) |  | 63,981 |
| 8995-A 2 | QBI — Oak Avenue rental |  | 15,091 |
| 8995-A 3 | Line 2 × 20% | 15,091 × 0.20 | 3,018 |
| 8995-A 4 | W-2 wages |  | 0 |
| 8995-A 5 | Line 4 × 50% |  | 0 |
| 8995-A 6 | Line 4 × 25% |  | 0 |
| 8995-A 7 | UBIA of qualified property |  | 560,000 |
| 8995-A 8 | Line 7 × 2.5% |  | 14,000 |
| 8995-A 9 | Line 6 + line 8 |  | 14,000 |
| 8995-A 10 | Greater of line 5 or line 9 |  | 14,000 |
| 8995-A 11 | W-2 wage / UBIA limitation = smaller of line 3 or line 10 |  | 3,018 |
| 8995-A 12 | Phased-in reduction: not applicable (TI above the range) |  | — |
| 8995-A 13 / 15 | QBI component — Oak Avenue rental |  | 3,018 |
| 8995-A 16 / 27 | Total QBI component | sum of line 15 | 66,999 |
| 8995-A 28 | Qualified REIT dividends and PTP income |  | 600 |
| 8995-A 31 | REIT/PTP component = 20% |  | 120 |
| 8995-A 32 | Deduction before income limitation | 66,999 + 120 | 67,119 |
| 8995-A 33 | Taxable income before QBI deduction |  | 415,443 |
| 8995-A 34 | Net capital gain + qualified dividends |  | 7,900 |
| 8995-A 35 | Line 33 − line 34 | 415,443 − 7,900 | 407,543 |
| 8995-A 36 | Income limitation = line 35 × 20% |  | 81,509 |
| 8995-A 37 / 39 | QBI deduction = smaller of line 32 or line 36 |  | 67,119 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 67,119 |
| 1040 15 | Taxable income (not below 0) | 415,443 − 67,119 | 348,324 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 348,324 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 7,900 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 0 |
| QDCG 4 | Line 2 + line 3 | 7,900 + 0 | 7,900 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 348,324 − 7,900 | 340,424 |
| QDCG 6 | 0% rate ceiling | law value | 48,350 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 48,350 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 48,350 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 48,350 − 48,350 | 0 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 7,900 |
| QDCG 12 | Line 10 − line 9 | 7,900 − 0 | 7,900 |
| QDCG 13 | 15% rate ceiling | law value | 533,400 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 348,324 |
| QDCG 15 | Line 5 + line 9 | 340,424 + 0 | 340,424 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 348,324 − 340,424 | 7,900 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 7,900 |
| QDCG 18 | Line 17 × 15% | 7,900 × 0.15 | 1,185 |
| QDCG 19 | Line 9 + line 17 |  | 7,900 |
| QDCG 20 | Line 10 − line 19 | 7,900 − 7,900 | 0 |
| QDCG 21 | Line 20 × 20% | 0 × 0.20 | 0 |
| QDCG 22 | Tax on line 5 (340,424) | Tax Computation Worksheet: 11,925×10% + 36,550×12% + 54,875×22% + 93,950×24% + 53,225×32% + 89,899×35% | 88,696 |
| QDCG 23 | Lines 18 + 21 + 22 | 1,185 + 0 + 88,696 | 89,881 |
| QDCG 24 | Tax on line 1 (348,324) | Tax Computation Worksheet: 11,925×10% + 36,550×12% + 54,875×22% + 93,950×24% + 53,225×32% + 97,799×35% | 91,461 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 89,881 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 89,881 |

**Form 6251 — Alternative Minimum Tax (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 129,219 − 0 | 129,219 |
| 6251 1b | AGI − line 1a (may be negative) | 477,543 − 129,219 | 348,324 |
| 6251 2a | Taxes from Schedule A line 7 |  | 33,700 |
| 6251 4 | AMTI | combine lines 1b–3 | 382,024 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 626,350) | law value | 88,100 |
| 6251 6 | Line 4 − line 5 (not below 0) | 382,024 − 88,100 | 293,924 |
| 6251 12 | Amount from line 6 |  | 293,924 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 7,900 |
| 6251 16 | Smaller of line 12 or line 15 |  | 7,900 |
| 6251 17 | Line 12 − line 16 | 293,924 − 7,900 | 286,024 |
| 6251 18 | 26% if ≤ 239,100, else 28% − 4,782 |  | 75,305 |
| 6251 19 | 0% rate ceiling | law value | 48,350 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 340,424 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 0 |
| 6251 22 | Smaller of line 12 or line 13 |  | 7,900 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 0 |
| 6251 24 | Line 22 − line 23 |  | 7,900 |
| 6251 25 | 15% rate ceiling | law value | 533,400 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 0 + 340,424 | 340,424 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 192,976 |
| 6251 30 | Smaller of line 24 or line 29 |  | 7,900 |
| 6251 31 | Line 30 × 15% |  | 1,185 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 7,900 − 7,900 | 0 |
| 6251 34 | Line 33 × 20% |  | 0 |
| 6251 38 | Lines 18 + 31 + 34 | 75,305 + 1,185 + 0 | 76,490 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 77,517 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 76,490 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 76,490 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 89,881 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 76,490 − 89,881 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 130,000 |
| 8959 6 | Wages over 200,000 | 130,000 − 200,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 8 | Self-employment income (Sch SE line 6) |  | 106,480 |
| 8959 11 | Threshold − Medicare wages (not below 0) | 200,000 − 130,000 | 70,000 |
| 8959 12 | Line 8 − line 11 (not below 0) |  | 36,480 |
| 8959 13 | × 0.9% |  | 328 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 328 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 5,510 |
| 8960 2 | Ordinary dividends |  | 8,800 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 361,135 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -361,135 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 0 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 0 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 14,310 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 24,800 × 14,310 ÷ 477,543 | 743 |
| 8960 12 | Net investment income | 14,310 − 743 | 13,567 |
| 8960 13 | MAGI (= AGI) |  | 477,543 |
| 8960 14 | Threshold | law value | 200,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 277,543 |
| 8960 16 | Smaller of line 12 or line 15 |  | 13,567 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 13,567 × 0.038 | 516 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 89,881 + 0 | 89,881 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 89,881 |
| Sch 2 line 4 | Self-employment tax |  | 8,804 |
| Sch 2 line 11 | Additional Medicare Tax |  | 328 |
| Sch 2 line 12 | Net investment income tax |  | 516 |
| 1040 24 | Total tax | 89,881 + 8,804 + 328 + 516 | 99,529 |
| 1040 25d | Federal income tax withheld | officer W-2 box 2 | 26,000 |
| 1040 26 | Estimated tax payments | 4 × 16,000 | 64,000 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 99,529 − 26,000 − 64,000 | 9,529 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | Stock basis — fictiva | 195,000 + 245,835 − 210,000 | 230,835 |
| Y/E | Partner basis — twinoaks | 310,000 + 91,300 − distributions 60,000 (guaranteed payment does not change basis) | 341,300 |
| Y/E | Partner basis — medinvest | 61,000 + interest 310 − loss 9,400 (basis is reduced even though the loss is suspended under sec. 469) | 51,910 |
| Y/E | Suspended passive loss — maple |  | 25,235 |
| Y/E | Suspended passive loss — medinvest (all QBI) |  | 10,965 |
| Y/E | QBI net loss carryforward | Schedule C (8995-A) line 6 | 0 |
| Y/E | NOL / capital loss / charitable carryforwards | none | 0 |

## priya — 2026


**Form 1120-S — Fictiva Dental Lab, Inc. (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| W-2 box 1 (priya) | Salary − 401(k) deferral + >2% shareholder health insurance | 135,000 − 23,500 + 8,400 | 119,900 |
| W-2 box 3 (priya) | Social Security wages = salary up to 184,500 |  | 135,000 |
| W-2 box 5 (priya) | Medicare wages = salary |  | 135,000 |
| Employer SS (priya) | 6.2% × SS wages | 135,000 × 0.062 | 8,370 |
| Employer Medicare (priya) | 1.45% × salary | 135,000 × 0.0145 | 1,957.50 |
| FUTA (priya) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (priya) | 0.027 × salary up to 14,000 | 14,000 × 0.027 | 378 |
| Employer retirement (priya) | min(requested, 25% × salary, 415(c) limit − regular deferral) | min(20,000, 33,750, 72,000 − 23,500 = 48,500) | 20,000 |
| 1120-S 1a | Gross receipts |  | 1,700,000 |
| 1120-S 2 | Cost of goods sold |  | 566,000 |
| 1120-S 7 | Compensation of officers = salaries + shareholder health insurance | 135,000 + 8,400 | 143,400 |
| 1120-S 12 (part) | Employer payroll taxes on officers (FICA + FUTA + SUTA), to cents | sum of the above | 10,747.50 |
| 1120-S 17 | Employer retirement contribution |  | 20,000 |
| 1120-S 8 | Salaries and wages (employees) |  | 398,000 |
| 1120-S 12 | Payroll taxes on employees |  | 36,600 |
| 1120-S 18 | Employee benefits |  | 26,000 |
| 1120-S 11 | Rents |  | 96,000 |
| 1120-S 20 | Insurance |  | 21,000 |
| 1120-S 20 | Other expenses |  | 78,000 |
| 1120-S 14 | Depreciation |  | 28,000 |
| 1120-S 22 / K-1 box 1 | Ordinary business income | 1,700,000 − 566,000 − 143,400 − 10,747.50 − 20,000 − (398,000 + 36,600 + 26,000 + 96,000 + 21,000 + 78,000 + 28,000 = 683,600) = 276,252.50, rounded | 276,253 |
| 199A W-2 wages | Lesser of total box 1 and total Medicare wages, officers + employees (Rev. Proc. 2019-11 unmodified box method) | min(119,900 + 398,000 = 517,900, 135,000 + 398,000 = 533,000) | 517,900 |

**Form 1065 — Twin Oaks Ventures LLC (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1065 1a | Gross receipts |  | 432,000 |
| 1065 9 | Wages |  | 48,000 |
| 1065 14 | Payroll taxes |  | 4,400 |
| 1065 15 | Interest |  | 38,000 |
| 1065 16 | Depreciation |  | 52,000 |
| 1065 21 | Other expenses |  | 64,000 |
| 1065 10 | Guaranteed payments to partners |  | 24,000 |
| 1065 23 | Ordinary business income | 432,000 − 48,000 − 4,400 − 64,000 − 52,000 − 38,000 − 24,000 | 201,600 |
| K-1 box 1 (Priya 50%) |  | 201,600 × 0.50 | 100,800 |
| K-1 box 4a | Guaranteed payment |  | 24,000 |
| K-1 box 14A | SE earnings = share of ordinary income + guaranteed payment | 100,800 + 24,000 | 124,800 |
| K-1 box 20Z | W-2 wages share | 50% × 48,000 | 24,000 |
| K-1 box 20Z | UBIA share | 50% × 1,450,000 | 725,000 |

**Schedule E page 1 — rentals (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch E (maple) | 12 Maple Street duplex: rents − taxes − insurance − repairs − interest − other − depreciation | 31,200 − 5,900 − 2,600 − 4,200 − 14,800 − 2,100 − 11,600 | -10,000 |
| Sch E (oak) | 400 Oak Avenue office suite | 58,800 − 9,200 − 3,100 − 2,700 − 12,400 − 1,800 − 14,300 | 15,300 |
| K-1 (medinvest) | Sample Medical Investors LP: box 1 ordinary (passive); box 5 interest 310 |  | -3,800 |

**Form 8582 — Passive Activity Loss Limitations (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8582 1a | Rental real estate w/ active participation — net income (oak) |  | 15,300 |
| 8582 1b | — net loss (maple) |  | -10,000 |
| 8582 1c | — prior-year unallowed losses (maple) | 2024: 9,635 + 2025: 15,600 | -25,235 |
| 8582 1d | Combine 1a–1c |  | -19,935 |
| 8582 2b | Other passive — net loss (medinvest) |  | -3,800 |
| 8582 2c | — prior-year unallowed losses (medinvest) | 2024: 1,565 + 2025: 9,400 | -10,965 |
| 8582 2d | Combine 2a–2c |  | -14,765 |
| 8582 3 | Combine 1d and 2d |  | -34,700 |
| 8582 4 | Smaller of loss on 1d or loss on 3 |  | 19,935 |
| 8582 6–9 | Special allowance: MAGI is over 150,000 (see AGI below) | phased out completely | 0 |
| 8582 10 | Income on lines 1a and 2a |  | 15,300 |
| 8582 11 | Total losses allowed | line 9 + line 10 | 15,300 |
| 8582 Pt VII (a) | Overall loss — maple | 10,000 + 25,235 | 35,235 |
| 8582 Pt VII (a) | Overall loss — medinvest | 3,800 + 10,965 | 14,765 |
| 8582 Pt VII (c) | Unallowed loss — maple | 34,700 × 35,235 ÷ 50,000 = 24,453.09 | 24,453 |
| 8582 Pt VII (c) | Unallowed loss — medinvest | 34,700 × 14,765 ÷ 50,000 = 10,246.91 | 10,247 |
| 8582 Pt VIII (c) | Allowed loss — maple | 35,235 − 24,453 | 10,782 |
| 8582 Pt VIII (c) | Allowed loss — medinvest | 14,765 − 10,247 | 4,518 |
| QBI loss tracking | medinvest allowed loss by layer (FIFO, Reg. 1.199A-3(b)(1)(iv)): prior-year layers / current year | prior 4,518 / current 0 | 4,518 |
| Suspended Y/E | maple layers remaining | 2025: 14,453 + 2026: 10,000 | 24,453 |
| Suspended Y/E | medinvest layers remaining (all QBI) | 2025: 6,447 + 2026: 3,800 | 10,247 |

**Schedule E summary**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch E II | fictiva K-1 (nonpassive) |  | 276,253 |
| Sch E II | twinoaks K-1 ordinary + guaranteed payment (nonpassive) | 100,800 + 24,000 | 124,800 |
| Sch E I | oak rental income (passive) |  | 15,300 |
| Sch E I | maple rental loss allowed |  | -10,782 |
| Sch E II | medinvest loss allowed (passive) |  | -4,518 |
| Sch E 41 | Total | 276,253 + 124,800 + 15,300 − 10,782 − 4,518 | 401,053 |

**Schedule SE (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| SE 2/3 | Net profit / partnership SE earnings |  | 124,800 |
| SE 4a/6 | Net earnings = line 3 × 92.35% | 124,800 × 0.9235 = 115,252.80 | 115,253 |
| SE 9 | Wage base 184,500 − Social Security wages 135,000 |  | 49,500 |
| SE 10 | Smaller of line 6 or 9 × 12.4% | 49,500 × 0.124 | 6,138 |
| SE 11 | Line 6 × 2.9% | 115,253 × 0.029 | 3,342 |
| SE 12 | Self-employment tax → Sch 2 line 4 | 6,138 + 3,342 | 9,480 |
| SE 13 | Deduction for one-half → Sch 1 line 15 |  | 4,740 |

**Owner-level QBI by business**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QBI fictiva | Ordinary income − SEHI (FAQ A39) | 276,253 − 8,400 | 267,853 |
| QBI twinoaks | Share of ordinary income − one-half SE tax (guaranteed payment is not QBI) | 100,800 − 4,740 | 96,060 |
| QBI oak | Rental treated as a trade or business (qbiEligible) |  | 15,300 |
| QBI maple | Not a qualified trade or business |  | 0 |
| QBI medinvest | Current-year loss allowed 0; released prior-year suspended QBI loss 4,518 → Schedule C line 2 |  | -4,518 |
| Sch B (8995-A) | Aggregation 1 QBI = fictiva + twinoaks | 267,853 + 96,060 | 363,913 |
| Sch B (8995-A) | Aggregation 1 W-2 wages | 517,900 + 24,000 | 541,900 |
| Sch B (8995-A) | Aggregation 1 UBIA | 240,000 + 725,000 | 965,000 |

**Form 1040 (2026) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | officer W-2 box 1 | 119,900 |
| 1040 2b | Taxable interest | bank 5,200 + medinvest K-1 310 | 5,510 |
| 1040 3a | Qualified dividends |  | 7,900 |
| 1040 3b | Ordinary dividends |  | 8,800 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 0 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total |  | 401,053 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 119,900 + 5,510 + 8,800 + 0 + 0 + 0 + 0 + 0 + 401,053 − NOL 0 | 535,263 |
| Sch 1 line 15 | Deductible part of SE tax |  | 4,740 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 8,400 |
| 1040 10 | Adjustments to income |  | 13,140 |
| 1040 11 | Adjusted gross income | 535,263 − 13,140 | 522,123 |

**Schedule A (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 0 |
| Sch A 3 | 7.5% × AGI | 522,123 × 0.075 | 39,159 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | officer state withholding 6,800 + KS estimates 14,400 | 21,200 |
| Sch A 5a | State and local income taxes | see detail above | 21,200 |
| Sch A 5b | Real estate taxes |  | 8,900 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 21,200 + 8,900 + 0 | 30,100 |
| SALT ws 1 | Cap before phase-down | law value | 40,400 |
| SALT ws 6 | MAGI over 505,000 | 522,123 − 505,000 | 17,123 |
| SALT ws 7 | × 30% | 17,123 × 0.30 | 5,137 |
| SALT ws 8 | Line 1 − line 7 | 40,400 − 5,137 | 35,263 |
| SALT ws 9 | Larger of line 8 or 10,000 |  | 35,263 |
| Sch A 5e | Smaller of 5d or cap (35,263) |  | 30,100 |
| Sch A 7 | Total taxes |  | 30,100 |
| Sch A 8a/10 | Home mortgage interest |  | 16,400 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 313,274) |  | 12,000 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A (2026) | 0.5%-of-AGI floor on charitable contributions | 522,123 × 0.005 | 2,611 |
| Sch A 14 | Gifts to charity allowed |  | 9,389 |
| Sch A 17 | Total itemized deductions | 0 + 30,100 + 16,400 + 9,389 | 55,889 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 16,100 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 55,889 vs 16,100 | YES |
| 1040 12e | Standard or itemized deduction |  | 55,889 |
| Sec. 68 (2026) | 2/37 reduction of itemized deductions | taxable income before itemized deductions is below the 37% bracket — none | 0 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 522,123 − 55,889 − 0 − 0 | 466,234 |

**Form 8995-A (2026) — taxable income before QBI 466,234 exceeds the threshold 201,750 (top of phase-in range 276,750)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch C 1(a) | QBI/(loss) — Aggregation 1 (fictiva + twinoaks) |  | 363,913 |
| Sch C 1(a) | QBI/(loss) — Oak Avenue rental |  | 15,300 |
| Sch C 2 | Prior-year QBI net loss carryforward (incl. released suspended QBI losses) |  | -4,518 |
| Sch C 3 | Total losses | negative line 1(a) amounts + line 2 | -4,518 |
| Sch C 4 | Total income | positive line 1(a) amounts | 379,213 |
| Sch C 5 | Losses netted with income | −min(abs(line 3), line 4) | -4,518 |
| Sch C 1(b) | Reduction for loss netting — Aggregation 1 (fictiva + twinoaks) | 4,518 × 363,913 ÷ 379,213 | -4,336 |
| Sch C 1(c) | Adjusted QBI — Aggregation 1 (fictiva + twinoaks) | (a) + (b) | 359,577 |
| Sch C 1(b) | Reduction for loss netting — Oak Avenue rental | 4,518 × 15,300 ÷ 379,213 | -182 |
| Sch C 1(c) | Adjusted QBI — Oak Avenue rental | (a) + (b) | 15,118 |
| Sch C 6 | QBI net loss carryforward to next year | line 3 + abs(line 5), not above 0 | 0 |
| 8995-A 2 | QBI — Aggregation 1 (fictiva + twinoaks) |  | 359,577 |
| 8995-A 3 | Line 2 × 20% | 359,577 × 0.20 | 71,915 |
| 8995-A 4 | W-2 wages |  | 541,900 |
| 8995-A 5 | Line 4 × 50% |  | 270,950 |
| 8995-A 6 | Line 4 × 25% |  | 135,475 |
| 8995-A 7 | UBIA of qualified property |  | 965,000 |
| 8995-A 8 | Line 7 × 2.5% |  | 24,125 |
| 8995-A 9 | Line 6 + line 8 |  | 159,600 |
| 8995-A 10 | Greater of line 5 or line 9 |  | 270,950 |
| 8995-A 11 | W-2 wage / UBIA limitation = smaller of line 3 or line 10 |  | 71,915 |
| 8995-A 12 | Phased-in reduction: not applicable (TI above the range) |  | — |
| 8995-A 13 / 15 | QBI component — Aggregation 1 (fictiva + twinoaks) |  | 71,915 |
| 8995-A 2 | QBI — Oak Avenue rental |  | 15,118 |
| 8995-A 3 | Line 2 × 20% | 15,118 × 0.20 | 3,024 |
| 8995-A 4 | W-2 wages |  | 0 |
| 8995-A 5 | Line 4 × 50% |  | 0 |
| 8995-A 6 | Line 4 × 25% |  | 0 |
| 8995-A 7 | UBIA of qualified property |  | 560,000 |
| 8995-A 8 | Line 7 × 2.5% |  | 14,000 |
| 8995-A 9 | Line 6 + line 8 |  | 14,000 |
| 8995-A 10 | Greater of line 5 or line 9 |  | 14,000 |
| 8995-A 11 | W-2 wage / UBIA limitation = smaller of line 3 or line 10 |  | 3,024 |
| 8995-A 12 | Phased-in reduction: not applicable (TI above the range) |  | — |
| 8995-A 13 / 15 | QBI component — Oak Avenue rental |  | 3,024 |
| 8995-A 16 / 27 | Total QBI component | sum of line 15 | 74,939 |
| 8995-A 28 | Qualified REIT dividends and PTP income |  | 600 |
| 8995-A 31 | REIT/PTP component = 20% |  | 120 |
| 8995-A 32 | Deduction before income limitation | 74,939 + 120 | 75,059 |
| 8995-A 33 | Taxable income before QBI deduction |  | 466,234 |
| 8995-A 34 | Net capital gain + qualified dividends |  | 7,900 |
| 8995-A 35 | Line 33 − line 34 | 466,234 − 7,900 | 458,334 |
| 8995-A 36 | Income limitation = line 35 × 20% |  | 91,667 |
| 8995-A 37 / 39 | QBI deduction = smaller of line 32 or line 36 |  | 75,059 |
| 8995-A 40 (2026 draft) | Minimum deduction for active QBI | active QBI 363,913 ≥ 1,000 | 400 |
| 8995-A 41 (2026 draft) | Total QBI deduction = greater of line 39 or 40 |  | 75,059 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 75,059 |
| 1040 15 | Taxable income (not below 0) | 466,234 − 75,059 | 391,175 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 391,175 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 7,900 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 0 |
| QDCG 4 | Line 2 + line 3 | 7,900 + 0 | 7,900 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 391,175 − 7,900 | 383,275 |
| QDCG 6 | 0% rate ceiling | law value | 49,450 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 49,450 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 49,450 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 49,450 − 49,450 | 0 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 7,900 |
| QDCG 12 | Line 10 − line 9 | 7,900 − 0 | 7,900 |
| QDCG 13 | 15% rate ceiling | law value | 545,500 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 391,175 |
| QDCG 15 | Line 5 + line 9 | 383,275 + 0 | 383,275 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 391,175 − 383,275 | 7,900 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 7,900 |
| QDCG 18 | Line 17 × 15% | 7,900 × 0.15 | 1,185 |
| QDCG 19 | Line 9 + line 17 |  | 7,900 |
| QDCG 20 | Line 10 − line 19 | 7,900 − 7,900 | 0 |
| QDCG 21 | Line 20 × 20% | 0 × 0.20 | 0 |
| QDCG 22 | Tax on line 5 (383,275) | Tax Computation Worksheet: 12,400×10% + 38,000×12% + 55,300×22% + 96,075×24% + 54,450×32% + 127,050×35% | 102,916 |
| QDCG 23 | Lines 18 + 21 + 22 | 1,185 + 0 + 102,916 | 104,101 |
| QDCG 24 | Tax on line 1 (391,175) | Tax Computation Worksheet: 12,400×10% + 38,000×12% + 55,300×22% + 96,075×24% + 54,450×32% + 134,950×35% | 105,681 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 104,101 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 104,101 |

**Form 6251 — Alternative Minimum Tax (2026 — 2025 form layout applied with 2026 law values)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 130,948 − 0 | 130,948 |
| 6251 1b | AGI − line 1a (may be negative) | 522,123 − 130,948 | 391,175 |
| 6251 2a | Taxes from Schedule A line 7 |  | 30,100 |
| 6251 4 | AMTI | combine lines 1b–3 | 421,275 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 500,000) | law value | 90,100 |
| 6251 6 | Line 4 − line 5 (not below 0) | 421,275 − 90,100 | 331,175 |
| 6251 12 | Amount from line 6 |  | 331,175 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 7,900 |
| 6251 16 | Smaller of line 12 or line 15 |  | 7,900 |
| 6251 17 | Line 12 − line 16 | 331,175 − 7,900 | 323,275 |
| 6251 18 | 26% if ≤ 244,500, else 28% − 4,890 |  | 85,627 |
| 6251 19 | 0% rate ceiling | law value | 49,450 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 383,275 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 0 |
| 6251 22 | Smaller of line 12 or line 13 |  | 7,900 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 0 |
| 6251 24 | Line 22 − line 23 |  | 7,900 |
| 6251 25 | 15% rate ceiling | law value | 545,500 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 0 + 383,275 | 383,275 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 162,225 |
| 6251 30 | Smaller of line 24 or line 29 |  | 7,900 |
| 6251 31 | Line 30 × 15% |  | 1,185 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 7,900 − 7,900 | 0 |
| 6251 34 | Line 33 × 20% |  | 0 |
| 6251 38 | Lines 18 + 31 + 34 | 85,627 + 1,185 + 0 | 86,812 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 87,839 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 86,812 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 86,812 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 104,101 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 86,812 − 104,101 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 135,000 |
| 8959 6 | Wages over 200,000 | 135,000 − 200,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 8 | Self-employment income (Sch SE line 6) |  | 115,253 |
| 8959 11 | Threshold − Medicare wages (not below 0) | 200,000 − 135,000 | 65,000 |
| 8959 12 | Line 8 − line 11 (not below 0) |  | 50,253 |
| 8959 13 | × 0.9% |  | 452 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 452 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 5,510 |
| 8960 2 | Ordinary dividends |  | 8,800 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 401,053 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -401,053 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 0 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 0 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 14,310 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 21,200 × 14,310 ÷ 522,123 | 581 |
| 8960 12 | Net investment income | 14,310 − 581 | 13,729 |
| 8960 13 | MAGI (= AGI) |  | 522,123 |
| 8960 14 | Threshold | law value | 200,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 322,123 |
| 8960 16 | Smaller of line 12 or line 15 |  | 13,729 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 13,729 × 0.038 | 522 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 104,101 + 0 | 104,101 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 104,101 |
| Sch 2 line 4 | Self-employment tax |  | 9,480 |
| Sch 2 line 11 | Additional Medicare Tax |  | 452 |
| Sch 2 line 12 | Net investment income tax |  | 522 |
| 1040 24 | Total tax | 104,101 + 9,480 + 452 + 522 | 114,555 |
| 1040 25d | Federal income tax withheld | officer W-2 box 2 | 27,000 |
| 1040 26 | Estimated tax payments | 3 × 17,000 | 51,000 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 114,555 − 27,000 − 51,000 | 36,555 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | Stock basis — fictiva | 230,835 + 276,253 − 220,000 | 287,088 |
| Y/E | Partner basis — twinoaks | 341,300 + 100,800 − distributions 60,000 (guaranteed payment does not change basis) | 382,100 |
| Y/E | Partner basis — medinvest | 51,910 + interest 310 − loss 3,800 (basis is reduced even though the loss is suspended under sec. 469) | 48,420 |
| Y/E | Suspended passive loss — maple |  | 24,453 |
| Y/E | Suspended passive loss — medinvest (all QBI) |  | 10,247 |
| Y/E | QBI net loss carryforward | Schedule C (8995-A) line 6 | 0 |
| Y/E | NOL / capital loss / charitable carryforwards | none | 0 |

---

# 5. Placeholder — Harold & June (MFJ, retired; Social Security, pension, IRA with QCD)

Household id: `placeholder`

**Notes and ambiguities for this household**

- Both spouses are 65 or over in both years (Harold born 1952, June born 1955): two additional standard deduction amounts and two enhanced senior deductions.
- The 10,000 QCD is excluded from line 4b and is not also deducted as a charitable gift. The separate 4,000 cash gift is on Schedule A; they do not itemize.
- 2026: as non-itemizers they take the new cash-gift deduction (4,000 given, capped at 2,000 MFJ). It is subtracted in arriving at taxable income and is not treated as an AMT add-back here.
- TAX TABLE: the ordinary-rate portion of taxable income is under $100,000, so the IRS Tax Table (tax at the midpoint of the $50 row) applies to worksheet line 22. This differs by $1–$3 from the exact rate-schedule computation; both are shown. For 2026 no IRS Tax Table was in the reference, so the same row-midpoint method was applied to the 2026 brackets.
- No state income tax paid is listed, so Schedule A line 5a is zero.
- IRMAA and RMD sufficiency are outside the requested lines (distributions used as listed).

## placeholder — 2025


**Qualified charitable distribution**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QCD | Harold (born 1952-04-09) is over 70½; QCD 10,000 excluded from IRA income (limit 108,000) | 36,000 − 10,000 | 26,000 |

**Form 1040 (2025) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) |  | 0 |
| 1040 2a | Tax-exempt interest |  | 6,400 |
| 1040 2b | Taxable interest |  | 8,600 |
| 1040 3a | Qualified dividends |  | 17,800 |
| 1040 3b | Ordinary dividends |  | 21,500 |
| 1040 4a | IRA distributions (gross) |  | 36,000 |
| 1040 4b | Taxable IRA distributions | gross less QCD 10,000 | 26,000 |
| 1040 5b | Taxable pensions |  | 29,400 |
| 1040 7 | Capital gain or (loss) | capital gain distributions (no Schedule D required) | 5,200 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total |  | 0 |

**Social Security Benefits Worksheet**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| SS 1 | Total benefits (box 5) → 1040 line 6a |  | 62,200 |
| SS 2 | Line 1 × 50% |  | 31,100 |
| SS 3 | 1040 lines 1z, 2b, 3b, 4b, 5b, 7, 8 |  | 90,700 |
| SS 4 | Tax-exempt interest |  | 6,400 |
| SS 5 | Lines 2 + 3 + 4 |  | 128,200 |
| SS 6 | Adjustments (Sch 1 lines 11–20, 23, 25) |  | 0 |
| SS 7 | Line 5 − line 6 |  | 128,200 |
| SS 8 | Base amount |  | 32,000 |
| SS 9 | Line 7 − line 8 |  | 96,200 |
| SS 10 | Second-tier amount |  | 12,000 |
| SS 11 | Line 9 − line 10 (not below 0) |  | 84,200 |
| SS 12 | Smaller of line 9 or 10 |  | 12,000 |
| SS 13 | Line 12 ÷ 2 |  | 6,000 |
| SS 14 | Smaller of line 2 or 13 |  | 6,000 |
| SS 15 | Line 11 × 85% | 84,200 × 0.85 | 71,570 |
| SS 16 | Line 14 + 15 |  | 77,570 |
| SS 17 | Line 1 × 85% | 62,200 × 0.85 | 52,870 |
| SS 18 / 1040 6b | Taxable Social Security = smaller of 16 or 17 |  | 52,870 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 0 + 8,600 + 21,500 + 26,000 + 29,400 + 52,870 + 5,200 + 0 + 0 − NOL 0 | 143,570 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 0 |
| 1040 10 | Adjustments to income |  | 0 |
| 1040 11 | Adjusted gross income | 143,570 − 0 | 143,570 |

**Schedule A (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 9,800 |
| Sch A 3 | 7.5% × AGI | 143,570 × 0.075 | 10,768 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | no state withholding or estimates listed | 0 |
| Sch A 5a | State and local income taxes | see detail above | 0 |
| Sch A 5b | Real estate taxes |  | 5,600 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 0 + 5,600 + 0 | 5,600 |
| Sch A 5e | Smaller of 5d or cap (40,000) |  | 5,600 |
| Sch A 7 | Total taxes |  | 5,600 |
| Sch A 8a/10 | Home mortgage interest |  | 0 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 86,142) |  | 4,000 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A 14 | Gifts to charity allowed |  | 4,000 |
| Sch A 17 | Total itemized deductions | 0 + 5,600 + 0 + 4,000 | 9,600 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction (incl. 2 × 1,600 age 65+) | law value | 34,700 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 9,600 vs 34,700 | NO |
| 1040 12e | Standard or itemized deduction |  | 34,700 |
| Sch 1-A 33 | MAGI over 150,000 | 143,570 − 150,000 | 0 |
| Sch 1-A 34 | × 6% |  | 0 |
| Sch 1-A 35 | 6,000 − line 34 (not below 0) |  | 6,000 |
| Sch 1-A 37 | Enhanced senior deduction | 6,000 × 2 eligible | 12,000 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 143,570 − 34,700 − 0 − 12,000 | 96,870 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 0 |
| 1040 15 | Taxable income (not below 0) | 96,870 − 0 | 96,870 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 96,870 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 17,800 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 5,200 |
| QDCG 4 | Line 2 + line 3 | 17,800 + 5,200 | 23,000 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 96,870 − 23,000 | 73,870 |
| QDCG 6 | 0% rate ceiling | law value | 96,700 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 96,700 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 73,870 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 96,700 − 73,870 | 22,830 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 23,000 |
| QDCG 12 | Line 10 − line 9 | 23,000 − 22,830 | 170 |
| QDCG 13 | 15% rate ceiling | law value | 600,050 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 96,870 |
| QDCG 15 | Line 5 + line 9 | 73,870 + 22,830 | 96,700 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 96,870 − 96,700 | 170 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 170 |
| QDCG 18 | Line 17 × 15% | 170 × 0.15 | 26 |
| QDCG 19 | Line 9 + line 17 |  | 23,000 |
| QDCG 20 | Line 10 − line 19 | 23,000 − 23,000 | 0 |
| QDCG 21 | Line 20 × 20% | 0 × 0.20 | 0 |
| QDCG 22 | Tax on line 5 (73,870) | Tax Table row 73,850–73,900, tax at midpoint 73,875 (exact rate schedule would give 8,387) | 8,388 |
| QDCG 23 | Lines 18 + 21 + 22 | 26 + 0 + 8,388 | 8,414 |
| QDCG 24 | Tax on line 1 (96,870) | Tax Table row 96,850–96,900, tax at midpoint 96,875 (exact rate schedule would give 11,147) | 11,148 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 8,414 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 8,414 |

> Note: lines taxed from the Tax Table (amounts under $100,000) differ from the exact rate schedule. Using the exact rate schedule throughout, line 16 would be **8,413** instead of 8,414.


**Form 6251 — Alternative Minimum Tax (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 46,700 − 12,000 | 34,700 |
| 6251 1b | AGI − line 1a (may be negative) | 143,570 − 34,700 | 108,870 |
| 6251 2a | Standard deduction (non-itemizer) |  | 34,700 |
| 6251 4 | AMTI | combine lines 1b–3 | 143,570 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 1,252,700) | law value | 137,000 |
| 6251 6 | Line 4 − line 5 (not below 0) | 143,570 − 137,000 | 6,570 |
| 6251 12 | Amount from line 6 |  | 6,570 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 23,000 |
| 6251 16 | Smaller of line 12 or line 15 |  | 6,570 |
| 6251 17 | Line 12 − line 16 | 6,570 − 6,570 | 0 |
| 6251 18 | 26% if ≤ 239,100, else 28% − 4,782 |  | 0 |
| 6251 19 | 0% rate ceiling | law value | 96,700 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 73,870 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 22,830 |
| 6251 22 | Smaller of line 12 or line 13 |  | 6,570 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 6,570 |
| 6251 24 | Line 22 − line 23 |  | 0 |
| 6251 25 | 15% rate ceiling | law value | 600,050 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 22,830 + 73,870 | 96,700 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 503,350 |
| 6251 30 | Smaller of line 24 or line 29 |  | 0 |
| 6251 31 | Line 30 × 15% |  | 0 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 6,570 − 6,570 | 0 |
| 6251 34 | Line 33 × 20% |  | 0 |
| 6251 38 | Lines 18 + 31 + 34 | 0 + 0 + 0 | 0 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 1,708 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 0 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 0 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 8,414 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 0 − 8,414 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 0 |
| 8959 6 | Wages over 250,000 | 0 − 250,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 8,600 |
| 8960 2 | Ordinary dividends |  | 21,500 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 0 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | 0 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 5,200 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 5,200 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 35,300 |
| 8960 9b | State income tax allocable to investment income | not itemizing — none deducted | 0 |
| 8960 12 | Net investment income | 35,300 − 0 | 35,300 |
| 8960 13 | MAGI (= AGI) |  | 143,570 |
| 8960 14 | Threshold | law value | 250,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 0 |
| 8960 16 | Smaller of line 12 or line 15 |  | 0 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 0 × 0.038 | 0 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 8,414 + 0 | 8,414 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 8,414 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 0 |
| 1040 24 | Total tax | 8,414 + 0 + 0 + 0 | 8,414 |
| 1040 25d | Federal income tax withheld | SSA 3,800 + pension 3,000 + IRA 5,400 | 12,200 |
| 1040 26 | Estimated tax payments | 4 × 1,500 | 6,000 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 8,414 − 12,200 − 6,000 | -9,786 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | NOL / QBI loss / passive / capital loss / charitable carryforwards | none | 0 |

## placeholder — 2026


**Qualified charitable distribution**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QCD | Harold (born 1952-04-09) is over 70½; QCD 10,000 excluded from IRA income (limit 111,000) | 40,000 − 10,000 | 30,000 |

**Form 1040 (2026) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) |  | 0 |
| 1040 2a | Tax-exempt interest |  | 6,400 |
| 1040 2b | Taxable interest |  | 9,100 |
| 1040 3a | Qualified dividends |  | 18,500 |
| 1040 3b | Ordinary dividends |  | 22,400 |
| 1040 4a | IRA distributions (gross) |  | 40,000 |
| 1040 4b | Taxable IRA distributions | gross less QCD 10,000 | 30,000 |
| 1040 5b | Taxable pensions |  | 30,100 |
| 1040 7 | Capital gain or (loss) | capital gain distributions (no Schedule D required) | 5,200 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total |  | 0 |

**Social Security Benefits Worksheet**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| SS 1 | Total benefits (box 5) → 1040 line 6a |  | 64,000 |
| SS 2 | Line 1 × 50% |  | 32,000 |
| SS 3 | 1040 lines 1z, 2b, 3b, 4b, 5b, 7, 8 |  | 96,800 |
| SS 4 | Tax-exempt interest |  | 6,400 |
| SS 5 | Lines 2 + 3 + 4 |  | 135,200 |
| SS 6 | Adjustments (Sch 1 lines 11–20, 23, 25) |  | 0 |
| SS 7 | Line 5 − line 6 |  | 135,200 |
| SS 8 | Base amount |  | 32,000 |
| SS 9 | Line 7 − line 8 |  | 103,200 |
| SS 10 | Second-tier amount |  | 12,000 |
| SS 11 | Line 9 − line 10 (not below 0) |  | 91,200 |
| SS 12 | Smaller of line 9 or 10 |  | 12,000 |
| SS 13 | Line 12 ÷ 2 |  | 6,000 |
| SS 14 | Smaller of line 2 or 13 |  | 6,000 |
| SS 15 | Line 11 × 85% | 91,200 × 0.85 | 77,520 |
| SS 16 | Line 14 + 15 |  | 83,520 |
| SS 17 | Line 1 × 85% | 64,000 × 0.85 | 54,400 |
| SS 18 / 1040 6b | Taxable Social Security = smaller of 16 or 17 |  | 54,400 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 0 + 9,100 + 22,400 + 30,000 + 30,100 + 54,400 + 5,200 + 0 + 0 − NOL 0 | 151,200 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 0 |
| 1040 10 | Adjustments to income |  | 0 |
| 1040 11 | Adjusted gross income | 151,200 − 0 | 151,200 |

**Schedule A (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 9,800 |
| Sch A 3 | 7.5% × AGI | 151,200 × 0.075 | 11,340 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | no state withholding or estimates listed | 0 |
| Sch A 5a | State and local income taxes | see detail above | 0 |
| Sch A 5b | Real estate taxes |  | 5,600 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 0 + 5,600 + 0 | 5,600 |
| Sch A 5e | Smaller of 5d or cap (40,400) |  | 5,600 |
| Sch A 7 | Total taxes |  | 5,600 |
| Sch A 8a/10 | Home mortgage interest |  | 0 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 90,720) |  | 4,000 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A (2026) | 0.5%-of-AGI floor on charitable contributions | 151,200 × 0.005 | 756 |
| Sch A 14 | Gifts to charity allowed |  | 3,244 |
| Sch A 17 | Total itemized deductions | 0 + 5,600 + 0 + 3,244 | 8,844 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction (incl. 2 × 1,650 age 65+) | law value | 35,500 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 8,844 vs 35,500 | NO |
| 1040 12e | Standard or itemized deduction |  | 35,500 |
| 1040 12f (2026) | Charitable deduction for non-itemizers (cash gifts, max 2,000) |  | 2,000 |
| Sch 1-A 33 | MAGI over 150,000 | 151,200 − 150,000 | 1,200 |
| Sch 1-A 34 | × 6% |  | 72 |
| Sch 1-A 35 | 6,000 − line 34 (not below 0) |  | 5,928 |
| Sch 1-A 37 | Enhanced senior deduction | 5,928 × 2 eligible | 11,856 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 151,200 − 35,500 − 2,000 − 11,856 | 101,844 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 0 |
| 1040 15 | Taxable income (not below 0) | 101,844 − 0 | 101,844 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 101,844 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 18,500 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 5,200 |
| QDCG 4 | Line 2 + line 3 | 18,500 + 5,200 | 23,700 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 101,844 − 23,700 | 78,144 |
| QDCG 6 | 0% rate ceiling | law value | 98,900 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 98,900 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 78,144 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 98,900 − 78,144 | 20,756 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 23,700 |
| QDCG 12 | Line 10 − line 9 | 23,700 − 20,756 | 2,944 |
| QDCG 13 | 15% rate ceiling | law value | 613,700 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 101,844 |
| QDCG 15 | Line 5 + line 9 | 78,144 + 20,756 | 98,900 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 101,844 − 98,900 | 2,944 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 2,944 |
| QDCG 18 | Line 17 × 15% | 2,944 × 0.15 | 442 |
| QDCG 19 | Line 9 + line 17 |  | 23,700 |
| QDCG 20 | Line 10 − line 19 | 23,700 − 23,700 | 0 |
| QDCG 21 | Line 20 × 20% | 0 × 0.20 | 0 |
| QDCG 22 | Tax on line 5 (78,144) | Tax Table row 78,100–78,150, tax at midpoint 78,125 (exact rate schedule would give 8,881) | 8,879 |
| QDCG 23 | Lines 18 + 21 + 22 | 442 + 0 + 8,879 | 9,321 |
| QDCG 24 | Tax on line 1 (101,844) | Tax Computation Worksheet: 24,800×10% + 76,000×12% + 1,044×22% | 11,830 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 9,321 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 9,321 |

> Note: lines taxed from the Tax Table (amounts under $100,000) differ from the exact rate schedule. Using the exact rate schedule throughout, line 16 would be **9,323** instead of 9,321.


**Form 6251 — Alternative Minimum Tax (2026 — 2025 form layout applied with 2026 law values)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 49,356 − 11,856 | 37,500 |
| 6251 1b | AGI − line 1a (may be negative) | 151,200 − 37,500 | 113,700 |
| 6251 2a | Standard deduction (non-itemizer) |  | 35,500 |
| 6251 4 | AMTI | combine lines 1b–3 | 149,200 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 1,000,000) | law value | 140,200 |
| 6251 6 | Line 4 − line 5 (not below 0) | 149,200 − 140,200 | 9,000 |
| 6251 12 | Amount from line 6 |  | 9,000 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 23,700 |
| 6251 16 | Smaller of line 12 or line 15 |  | 9,000 |
| 6251 17 | Line 12 − line 16 | 9,000 − 9,000 | 0 |
| 6251 18 | 26% if ≤ 244,500, else 28% − 4,890 |  | 0 |
| 6251 19 | 0% rate ceiling | law value | 98,900 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 78,144 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 20,756 |
| 6251 22 | Smaller of line 12 or line 13 |  | 9,000 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 9,000 |
| 6251 24 | Line 22 − line 23 |  | 0 |
| 6251 25 | 15% rate ceiling | law value | 613,700 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 20,756 + 78,144 | 98,900 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 514,800 |
| 6251 30 | Smaller of line 24 or line 29 |  | 0 |
| 6251 31 | Line 30 × 15% |  | 0 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 9,000 − 9,000 | 0 |
| 6251 34 | Line 33 × 20% |  | 0 |
| 6251 38 | Lines 18 + 31 + 34 | 0 + 0 + 0 | 0 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 2,340 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 0 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 0 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 9,321 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 0 − 9,321 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 0 |
| 8959 6 | Wages over 250,000 | 0 − 250,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 9,100 |
| 8960 2 | Ordinary dividends |  | 22,400 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 0 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | 0 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 5,200 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 5,200 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 36,700 |
| 8960 9b | State income tax allocable to investment income | not itemizing — none deducted | 0 |
| 8960 12 | Net investment income | 36,700 − 0 | 36,700 |
| 8960 13 | MAGI (= AGI) |  | 151,200 |
| 8960 14 | Threshold | law value | 250,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 0 |
| 8960 16 | Smaller of line 12 or line 15 |  | 0 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 0 × 0.038 | 0 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 9,321 + 0 | 9,321 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 9,321 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 0 |
| 1040 24 | Total tax | 9,321 + 0 + 0 + 0 | 9,321 |
| 1040 25d | Federal income tax withheld | SSA 3,800 + pension 3,000 + IRA 6,000 | 12,800 |
| 1040 26 | Estimated tax payments | 3 × 1,800 | 5,400 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 9,321 − 12,800 − 5,400 | -8,879 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | NOL / QBI loss / passive / capital loss / charitable carryforwards | none | 0 |

---

# 6. Stateline — Casey Stateline (single, Kansas resident, Missouri S corporation; no PTET election)

Household id: `stateline`

**Notes and ambiguities for this household**

- No PTET is elected in either state in the base facts, so no entity-level state tax is deducted.
- State income tax on Schedule A = Missouri officer withholding + Missouri and Kansas estimates as listed (2026: three payments each).
- SUTA uses the entity's own rate and wage base (2.376% × 9,500 = 225.72).

## stateline — 2025


**Form 1120-S — Stateline Fabrication, Inc. (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| W-2 box 1 (casey) | Salary − 401(k) deferral + >2% shareholder health insurance | 115,000 − 23,500 + 7,800 | 99,300 |
| W-2 box 3 (casey) | Social Security wages = salary up to 176,100 |  | 115,000 |
| W-2 box 5 (casey) | Medicare wages = salary |  | 115,000 |
| Employer SS (casey) | 6.2% × SS wages | 115,000 × 0.062 | 7,130 |
| Employer Medicare (casey) | 1.45% × salary | 115,000 × 0.0145 | 1,667.50 |
| FUTA (casey) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (casey) | 0.02376 × salary up to 9,500 | 9,500 × 0.02376 | 225.72 |
| 1120-S 1a | Gross receipts |  | 1,840,000 |
| 1120-S 2 | Cost of goods sold |  | 905,000 |
| 1120-S 7 | Compensation of officers = salaries + shareholder health insurance | 115,000 + 7,800 | 122,800 |
| 1120-S 12 (part) | Employer payroll taxes on officers (FICA + FUTA + SUTA), to cents | sum of the above | 9,065.22 |
| 1120-S 8 | Salaries and wages (employees) |  | 268,000 |
| 1120-S 12 | Payroll taxes on employees |  | 24,700 |
| 1120-S 18 | Employee benefits |  | 19,000 |
| 1120-S 11 | Rents |  | 66,000 |
| 1120-S 20 | Insurance |  | 24,000 |
| 1120-S 9 | Repairs |  | 11,000 |
| 1120-S 20 | Other expenses |  | 58,000 |
| 1120-S 14 | Depreciation |  | 47,000 |
| 1120-S 22 / K-1 box 1 | Ordinary business income | 1,840,000 − 905,000 − 122,800 − 9,065.22 − 0 − (268,000 + 24,700 + 19,000 + 66,000 + 24,000 + 11,000 + 58,000 + 47,000 = 517,700) = 285,434.78, rounded | 285,435 |
| 199A W-2 wages | Lesser of total box 1 and total Medicare wages, officers + employees (Rev. Proc. 2019-11 unmodified box method) | min(99,300 + 268,000 = 367,300, 115,000 + 268,000 = 383,000) | 367,300 |

**K-1 and owner-level QBI — stateline**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| K-1 box 1 | Casey 100% |  | 285,435 |
| 7206 14 | SEHI deduction | min(7,800, Medicare wages) | 7,800 |
| QBI | Ordinary income − SEHI (FAQ A39) | 285,435 − 7,800 | 277,635 |

**Form 1040 (2025) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | officer W-2 box 1 | 99,300 |
| 1040 2b | Taxable interest |  | 4,300 |
| 1040 3a | Qualified dividends |  | 5,600 |
| 1040 3b | Ordinary dividends |  | 6,100 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 0 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total | K-1 stateline (nonpassive) | 285,435 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 99,300 + 4,300 + 6,100 + 0 + 0 + 0 + 0 + 0 + 285,435 − NOL 0 | 395,135 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 7,800 |
| 1040 10 | Adjustments to income |  | 7,800 |
| 1040 11 | Adjusted gross income | 395,135 − 7,800 | 387,335 |

**Schedule A (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 0 |
| Sch A 3 | 7.5% × AGI | 387,335 × 0.075 | 29,050 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | officer MO withholding 4,900 + MO estimates 14,000 + KS estimates 4,800 | 23,700 |
| Sch A 5a | State and local income taxes | see detail above | 23,700 |
| Sch A 5b | Real estate taxes |  | 6,900 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 23,700 + 6,900 + 0 | 30,600 |
| Sch A 5e | Smaller of 5d or cap (40,000) |  | 30,600 |
| Sch A 7 | Total taxes |  | 30,600 |
| Sch A 8a/10 | Home mortgage interest |  | 12,300 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 232,401) |  | 5,000 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A 14 | Gifts to charity allowed |  | 5,000 |
| Sch A 17 | Total itemized deductions | 0 + 30,600 + 12,300 + 5,000 | 47,900 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 15,750 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 47,900 vs 15,750 | YES |
| 1040 12e | Standard or itemized deduction |  | 47,900 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 387,335 − 47,900 − 0 − 0 | 339,435 |

**Form 8995-A (2025) — taxable income before QBI 339,435 exceeds the threshold 197,300 (top of phase-in range 247,300)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8995-A 2 | QBI — Stateline Fabrication |  | 277,635 |
| 8995-A 3 | Line 2 × 20% | 277,635 × 0.20 | 55,527 |
| 8995-A 4 | W-2 wages |  | 367,300 |
| 8995-A 5 | Line 4 × 50% |  | 183,650 |
| 8995-A 6 | Line 4 × 25% |  | 91,825 |
| 8995-A 7 | UBIA of qualified property |  | 520,000 |
| 8995-A 8 | Line 7 × 2.5% |  | 13,000 |
| 8995-A 9 | Line 6 + line 8 |  | 104,825 |
| 8995-A 10 | Greater of line 5 or line 9 |  | 183,650 |
| 8995-A 11 | W-2 wage / UBIA limitation = smaller of line 3 or line 10 |  | 55,527 |
| 8995-A 12 | Phased-in reduction: not applicable (TI above the range) |  | — |
| 8995-A 13 / 15 | QBI component — Stateline Fabrication |  | 55,527 |
| 8995-A 16 / 27 | Total QBI component | sum of line 15 | 55,527 |
| 8995-A 28 | Qualified REIT dividends and PTP income |  | 0 |
| 8995-A 31 | REIT/PTP component = 20% |  | 0 |
| 8995-A 32 | Deduction before income limitation | 55,527 + 0 | 55,527 |
| 8995-A 33 | Taxable income before QBI deduction |  | 339,435 |
| 8995-A 34 | Net capital gain + qualified dividends |  | 5,600 |
| 8995-A 35 | Line 33 − line 34 | 339,435 − 5,600 | 333,835 |
| 8995-A 36 | Income limitation = line 35 × 20% |  | 66,767 |
| 8995-A 37 / 39 | QBI deduction = smaller of line 32 or line 36 |  | 55,527 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 55,527 |
| 1040 15 | Taxable income (not below 0) | 339,435 − 55,527 | 283,908 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 283,908 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 5,600 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 0 |
| QDCG 4 | Line 2 + line 3 | 5,600 + 0 | 5,600 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 283,908 − 5,600 | 278,308 |
| QDCG 6 | 0% rate ceiling | law value | 48,350 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 48,350 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 48,350 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 48,350 − 48,350 | 0 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 5,600 |
| QDCG 12 | Line 10 − line 9 | 5,600 − 0 | 5,600 |
| QDCG 13 | 15% rate ceiling | law value | 533,400 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 283,908 |
| QDCG 15 | Line 5 + line 9 | 278,308 + 0 | 278,308 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 283,908 − 278,308 | 5,600 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 5,600 |
| QDCG 18 | Line 17 × 15% | 5,600 × 0.15 | 840 |
| QDCG 19 | Line 9 + line 17 |  | 5,600 |
| QDCG 20 | Line 10 − line 19 | 5,600 − 5,600 | 0 |
| QDCG 21 | Line 20 × 20% | 0 × 0.20 | 0 |
| QDCG 22 | Tax on line 5 (278,308) | Tax Computation Worksheet: 11,925×10% + 36,550×12% + 54,875×22% + 93,950×24% + 53,225×32% + 27,783×35% | 66,955 |
| QDCG 23 | Lines 18 + 21 + 22 | 840 + 0 + 66,955 | 67,795 |
| QDCG 24 | Tax on line 1 (283,908) | Tax Computation Worksheet: 11,925×10% + 36,550×12% + 54,875×22% + 93,950×24% + 53,225×32% + 33,383×35% | 68,915 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 67,795 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 67,795 |

**Form 6251 — Alternative Minimum Tax (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 103,427 − 0 | 103,427 |
| 6251 1b | AGI − line 1a (may be negative) | 387,335 − 103,427 | 283,908 |
| 6251 2a | Taxes from Schedule A line 7 |  | 30,600 |
| 6251 4 | AMTI | combine lines 1b–3 | 314,508 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 626,350) | law value | 88,100 |
| 6251 6 | Line 4 − line 5 (not below 0) | 314,508 − 88,100 | 226,408 |
| 6251 12 | Amount from line 6 |  | 226,408 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 5,600 |
| 6251 16 | Smaller of line 12 or line 15 |  | 5,600 |
| 6251 17 | Line 12 − line 16 | 226,408 − 5,600 | 220,808 |
| 6251 18 | 26% if ≤ 239,100, else 28% − 4,782 |  | 57,410 |
| 6251 19 | 0% rate ceiling | law value | 48,350 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 278,308 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 0 |
| 6251 22 | Smaller of line 12 or line 13 |  | 5,600 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 0 |
| 6251 24 | Line 22 − line 23 |  | 5,600 |
| 6251 25 | 15% rate ceiling | law value | 533,400 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 0 + 278,308 | 278,308 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 255,092 |
| 6251 30 | Smaller of line 24 or line 29 |  | 5,600 |
| 6251 31 | Line 30 × 15% |  | 840 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 5,600 − 5,600 | 0 |
| 6251 34 | Line 33 × 20% |  | 0 |
| 6251 38 | Lines 18 + 31 + 34 | 57,410 + 840 + 0 | 58,250 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 58,866 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 58,250 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 58,250 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 67,795 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 58,250 − 67,795 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 115,000 |
| 8959 6 | Wages over 200,000 | 115,000 − 200,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 4,300 |
| 8960 2 | Ordinary dividends |  | 6,100 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 285,435 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -285,435 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 0 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 0 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 10,400 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 23,700 × 10,400 ÷ 387,335 | 636 |
| 8960 12 | Net investment income | 10,400 − 636 | 9,764 |
| 8960 13 | MAGI (= AGI) |  | 387,335 |
| 8960 14 | Threshold | law value | 200,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 187,335 |
| 8960 16 | Smaller of line 12 or line 15 |  | 9,764 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 9,764 × 0.038 | 371 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 67,795 + 0 | 67,795 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 67,795 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 371 |
| 1040 24 | Total tax | 67,795 + 0 + 0 + 371 | 68,166 |
| 1040 25d | Federal income tax withheld | officer W-2 box 2 | 21,000 |
| 1040 26 | Estimated tax payments | 4 × 18,000 | 72,000 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 68,166 − 21,000 − 72,000 | -24,834 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | Stock basis — stateline | 402,000 + 285,435 − 240,000 | 447,435 |
| Y/E | NOL / QBI loss / passive / capital loss / charitable carryforwards | none | 0 |

## stateline — 2026


**Form 1120-S — Stateline Fabrication, Inc. (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| W-2 box 1 (casey) | Salary − 401(k) deferral + >2% shareholder health insurance | 120,000 − 23,500 + 7,800 | 104,300 |
| W-2 box 3 (casey) | Social Security wages = salary up to 184,500 |  | 120,000 |
| W-2 box 5 (casey) | Medicare wages = salary |  | 120,000 |
| Employer SS (casey) | 6.2% × SS wages | 120,000 × 0.062 | 7,440 |
| Employer Medicare (casey) | 1.45% × salary | 120,000 × 0.0145 | 1,740 |
| FUTA (casey) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (casey) | 0.02376 × salary up to 9,500 | 9,500 × 0.02376 | 225.72 |
| 1120-S 1a | Gross receipts |  | 1,920,000 |
| 1120-S 2 | Cost of goods sold |  | 942,000 |
| 1120-S 7 | Compensation of officers = salaries + shareholder health insurance | 120,000 + 7,800 | 127,800 |
| 1120-S 12 (part) | Employer payroll taxes on officers (FICA + FUTA + SUTA), to cents | sum of the above | 9,447.72 |
| 1120-S 8 | Salaries and wages (employees) |  | 277,000 |
| 1120-S 12 | Payroll taxes on employees |  | 25,500 |
| 1120-S 18 | Employee benefits |  | 19,000 |
| 1120-S 11 | Rents |  | 66,000 |
| 1120-S 20 | Insurance |  | 24,000 |
| 1120-S 9 | Repairs |  | 11,000 |
| 1120-S 20 | Other expenses |  | 61,000 |
| 1120-S 14 | Depreciation |  | 47,000 |
| 1120-S 22 / K-1 box 1 | Ordinary business income | 1,920,000 − 942,000 − 127,800 − 9,447.72 − 0 − (277,000 + 25,500 + 19,000 + 66,000 + 24,000 + 11,000 + 61,000 + 47,000 = 530,500) = 310,252.28, rounded | 310,252 |
| 199A W-2 wages | Lesser of total box 1 and total Medicare wages, officers + employees (Rev. Proc. 2019-11 unmodified box method) | min(104,300 + 277,000 = 381,300, 120,000 + 277,000 = 397,000) | 381,300 |

**K-1 and owner-level QBI — stateline**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| K-1 box 1 | Casey 100% |  | 310,252 |
| 7206 14 | SEHI deduction | min(7,800, Medicare wages) | 7,800 |
| QBI | Ordinary income − SEHI (FAQ A39) | 310,252 − 7,800 | 302,452 |

**Form 1040 (2026) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | officer W-2 box 1 | 104,300 |
| 1040 2b | Taxable interest |  | 4,300 |
| 1040 3a | Qualified dividends |  | 5,600 |
| 1040 3b | Ordinary dividends |  | 6,100 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 0 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total | K-1 stateline (nonpassive) | 310,252 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 104,300 + 4,300 + 6,100 + 0 + 0 + 0 + 0 + 0 + 310,252 − NOL 0 | 424,952 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 7,800 |
| 1040 10 | Adjustments to income |  | 7,800 |
| 1040 11 | Adjusted gross income | 424,952 − 7,800 | 417,152 |

**Schedule A (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 0 |
| Sch A 3 | 7.5% × AGI | 417,152 × 0.075 | 31,286 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | officer MO withholding 5,100 + MO estimates 11,100 + KS estimates 3,900 | 20,100 |
| Sch A 5a | State and local income taxes | see detail above | 20,100 |
| Sch A 5b | Real estate taxes |  | 6,900 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 20,100 + 6,900 + 0 | 27,000 |
| Sch A 5e | Smaller of 5d or cap (40,400) |  | 27,000 |
| Sch A 7 | Total taxes |  | 27,000 |
| Sch A 8a/10 | Home mortgage interest |  | 12,300 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 250,291) |  | 5,000 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A (2026) | 0.5%-of-AGI floor on charitable contributions | 417,152 × 0.005 | 2,086 |
| Sch A 14 | Gifts to charity allowed |  | 2,914 |
| Sch A 17 | Total itemized deductions | 0 + 27,000 + 12,300 + 2,914 | 42,214 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 16,100 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 42,214 vs 16,100 | YES |
| 1040 12e | Standard or itemized deduction |  | 42,214 |
| Sec. 68 (2026) | 2/37 reduction of itemized deductions | taxable income before itemized deductions is below the 37% bracket — none | 0 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 417,152 − 42,214 − 0 − 0 | 374,938 |

**Form 8995-A (2026) — taxable income before QBI 374,938 exceeds the threshold 201,750 (top of phase-in range 276,750)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8995-A 2 | QBI — Stateline Fabrication |  | 302,452 |
| 8995-A 3 | Line 2 × 20% | 302,452 × 0.20 | 60,490 |
| 8995-A 4 | W-2 wages |  | 381,300 |
| 8995-A 5 | Line 4 × 50% |  | 190,650 |
| 8995-A 6 | Line 4 × 25% |  | 95,325 |
| 8995-A 7 | UBIA of qualified property |  | 520,000 |
| 8995-A 8 | Line 7 × 2.5% |  | 13,000 |
| 8995-A 9 | Line 6 + line 8 |  | 108,325 |
| 8995-A 10 | Greater of line 5 or line 9 |  | 190,650 |
| 8995-A 11 | W-2 wage / UBIA limitation = smaller of line 3 or line 10 |  | 60,490 |
| 8995-A 12 | Phased-in reduction: not applicable (TI above the range) |  | — |
| 8995-A 13 / 15 | QBI component — Stateline Fabrication |  | 60,490 |
| 8995-A 16 / 27 | Total QBI component | sum of line 15 | 60,490 |
| 8995-A 28 | Qualified REIT dividends and PTP income |  | 0 |
| 8995-A 31 | REIT/PTP component = 20% |  | 0 |
| 8995-A 32 | Deduction before income limitation | 60,490 + 0 | 60,490 |
| 8995-A 33 | Taxable income before QBI deduction |  | 374,938 |
| 8995-A 34 | Net capital gain + qualified dividends |  | 5,600 |
| 8995-A 35 | Line 33 − line 34 | 374,938 − 5,600 | 369,338 |
| 8995-A 36 | Income limitation = line 35 × 20% |  | 73,868 |
| 8995-A 37 / 39 | QBI deduction = smaller of line 32 or line 36 |  | 60,490 |
| 8995-A 40 (2026 draft) | Minimum deduction for active QBI | active QBI 302,452 ≥ 1,000 | 400 |
| 8995-A 41 (2026 draft) | Total QBI deduction = greater of line 39 or 40 |  | 60,490 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 60,490 |
| 1040 15 | Taxable income (not below 0) | 374,938 − 60,490 | 314,448 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 314,448 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 5,600 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 0 |
| QDCG 4 | Line 2 + line 3 | 5,600 + 0 | 5,600 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 314,448 − 5,600 | 308,848 |
| QDCG 6 | 0% rate ceiling | law value | 49,450 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 49,450 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 49,450 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 49,450 − 49,450 | 0 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 5,600 |
| QDCG 12 | Line 10 − line 9 | 5,600 − 0 | 5,600 |
| QDCG 13 | 15% rate ceiling | law value | 545,500 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 314,448 |
| QDCG 15 | Line 5 + line 9 | 308,848 + 0 | 308,848 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 314,448 − 308,848 | 5,600 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 5,600 |
| QDCG 18 | Line 17 × 15% | 5,600 × 0.15 | 840 |
| QDCG 19 | Line 9 + line 17 |  | 5,600 |
| QDCG 20 | Line 10 − line 19 | 5,600 − 5,600 | 0 |
| QDCG 21 | Line 20 × 20% | 0 × 0.20 | 0 |
| QDCG 22 | Tax on line 5 (308,848) | Tax Computation Worksheet: 12,400×10% + 38,000×12% + 55,300×22% + 96,075×24% + 54,450×32% + 52,623×35% | 76,866 |
| QDCG 23 | Lines 18 + 21 + 22 | 840 + 0 + 76,866 | 77,706 |
| QDCG 24 | Tax on line 1 (314,448) | Tax Computation Worksheet: 12,400×10% + 38,000×12% + 55,300×22% + 96,075×24% + 54,450×32% + 58,223×35% | 78,826 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 77,706 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 77,706 |

**Form 6251 — Alternative Minimum Tax (2026 — 2025 form layout applied with 2026 law values)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 102,704 − 0 | 102,704 |
| 6251 1b | AGI − line 1a (may be negative) | 417,152 − 102,704 | 314,448 |
| 6251 2a | Taxes from Schedule A line 7 |  | 27,000 |
| 6251 4 | AMTI | combine lines 1b–3 | 341,448 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 500,000) | law value | 90,100 |
| 6251 6 | Line 4 − line 5 (not below 0) | 341,448 − 90,100 | 251,348 |
| 6251 12 | Amount from line 6 |  | 251,348 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 5,600 |
| 6251 16 | Smaller of line 12 or line 15 |  | 5,600 |
| 6251 17 | Line 12 − line 16 | 251,348 − 5,600 | 245,748 |
| 6251 18 | 26% if ≤ 244,500, else 28% − 4,890 |  | 63,919 |
| 6251 19 | 0% rate ceiling | law value | 49,450 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 308,848 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 0 |
| 6251 22 | Smaller of line 12 or line 13 |  | 5,600 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 0 |
| 6251 24 | Line 22 − line 23 |  | 5,600 |
| 6251 25 | 15% rate ceiling | law value | 545,500 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 0 + 308,848 | 308,848 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 236,652 |
| 6251 30 | Smaller of line 24 or line 29 |  | 5,600 |
| 6251 31 | Line 30 × 15% |  | 840 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 5,600 − 5,600 | 0 |
| 6251 34 | Line 33 × 20% |  | 0 |
| 6251 38 | Lines 18 + 31 + 34 | 63,919 + 840 + 0 | 64,759 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 65,487 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 64,759 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 64,759 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 77,706 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 64,759 − 77,706 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 120,000 |
| 8959 6 | Wages over 200,000 | 120,000 − 200,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 4,300 |
| 8960 2 | Ordinary dividends |  | 6,100 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 310,252 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -310,252 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 0 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 0 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 10,400 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 20,100 × 10,400 ÷ 417,152 | 501 |
| 8960 12 | Net investment income | 10,400 − 501 | 9,899 |
| 8960 13 | MAGI (= AGI) |  | 417,152 |
| 8960 14 | Threshold | law value | 200,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 217,152 |
| 8960 16 | Smaller of line 12 or line 15 |  | 9,899 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 9,899 × 0.038 | 376 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 77,706 + 0 | 77,706 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 77,706 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 376 |
| 1040 24 | Total tax | 77,706 + 0 + 0 + 376 | 78,082 |
| 1040 25d | Federal income tax withheld | officer W-2 box 2 | 22,000 |
| 1040 26 | Estimated tax payments | 3 × 19,000 | 57,000 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 78,082 − 22,000 − 57,000 | -918 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | Stock basis — stateline | 447,435 + 310,252 − 250,000 | 507,687 |
| Y/E | NOL / QBI loss / passive / capital loss / charitable carryforwards | none | 0 |

---

# 7. Carryover — Robin Carryover (single, sole proprietor; 2025 loss, 2026 recovery)

Household id: `carryover`

**Notes and ambiguities for this household**

- 2025: no self-employed health insurance deduction is allowed because there is no net profit. The 6,600 of premiums could be a Schedule A medical expense, but no itemized deductions are in the facts and AGI is negative, so it has no effect.
- 2025 `tiBeforeQbi` is reported as the unfloored negative amount (AGI − standard deduction = −139,850); taxable income is 0.
- 2025 NOL follows Form 172: the standard deduction is a nonbusiness deduction allowed only up to nonbusiness income (interest 3,900), so the NOL equals the 128,000 business loss.
- 2026 NOL deduction = lesser of 128,000 or 80% × taxable income before the NOL and QBI deductions (0.80 × 70,806 = 56,644.80, rounded to 56,645). The unrounded figure would leave a carryforward of 71,355.20.
- 2026 Schedule SE line 4a lands exactly on 50 cents (99,000 × 0.9235 = 91,426.50), rounded half-up to 91,427. SE tax is 13,988 whether or not that line is rounded first.
- 2026 QBI: the 128,000 QBI loss carryforward exceeds 2026 QBI of 84,806, so the regular deduction is 0. Because current-year QBI from the materially-participated business (before the carryforward) is at least 1,000, the 400 minimum deduction applies (2026 draft Form 8995 lines 16–17), taken after the income limitation. The carryforward to 2027 (43,194) is not affected by the minimum.
- 2026 retirement plan is a SEP with a 0 employer contribution, so nothing is deducted.
- TAX TABLE: 2026 taxable income is under $100,000. Using the Tax Table row-midpoint method on the 2026 brackets gives 1,405; the exact rate schedule gives 1,403. No 2026 IRS Tax Table was available in the reference.
- AMT NOL (ATNOLD) is not computed; it cannot matter because AMTI without it is below the exemption.

## carryover — 2025


**Schedule C — Carryover Coffee Roasters (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch C | Gross receipts |  | 388,000 |
| Sch C | Cost of goods sold |  | -251,000 |
| Sch C | Wages |  | -96,000 |
| Sch C | Payroll taxes |  | -8,800 |
| Sch C | Rent |  | -54,000 |
| Sch C | Insurance |  | -9,200 |
| Sch C | Repairs |  | -21,500 |
| Sch C | Interest |  | -14,200 |
| Sch C | Other expenses |  | -39,300 |
| Sch C | Depreciation |  | -22,000 |
| Sch C 31 | Net profit or (loss) | sum | -128,000 |

**Schedule SE (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| SE 2/3 | Net profit / partnership SE earnings |  | -128,000 |
| SE 12 | Self-employment tax | loss — no SE tax | 0 |

**Form 7206 — self-employed health insurance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 7206 14 | SEHI deduction: no net profit, so none | premiums 6,600 not deductible here | 0 |

**Owner-level QBI — roasters**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QBI | Net profit − half SE tax − SEHI − SEP | -128,000 − 0 − 0 − 0 | -128,000 |

**Form 1040 (2025) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) |  | 0 |
| 1040 2b | Taxable interest |  | 3,900 |
| 1040 3a | Qualified dividends |  | 0 |
| 1040 3b | Ordinary dividends |  | 0 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 0 |
| Sch 1 line 3 | Business income (Schedule C) |  | -128,000 |
| Sch 1 line 5 | Schedule E total |  | 0 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 0 + 3,900 + 0 + 0 + 0 + 0 + 0 + -128,000 + 0 − NOL 0 | -124,100 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 0 |
| 1040 10 | Adjustments to income |  | 0 |
| 1040 11 | Adjusted gross income | -124,100 − 0 | -124,100 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 15,750 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 0 vs 15,750 | NO |
| 1040 12e | Standard or itemized deduction |  | 15,750 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | -124,100 − 15,750 − 0 − 0 | -139,850 |

**Form 8995 (2025) — taxable income before QBI -139,850 is at or below the threshold 197,300**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8995 1i | QBI — Carryover Coffee Roasters | see QBI detail above | -128,000 |
| 8995 2 | Total QBI | sum of line 1 | -128,000 |
| 8995 3 | QBI net loss carryforward from prior year (incl. released suspended QBI losses) |  | 0 |
| 8995 4 | Total QBI (not below 0) | -128,000 + (0) | 0 |
| 8995 5 | QBI component = line 4 × 20% | 0 × 0.20 | 0 |
| 8995 6 | Qualified REIT dividends and PTP income |  | 0 |
| 8995 9 | REIT/PTP component = 20% | 0 × 0.20 | 0 |
| 8995 10 | Deduction before income limitation | 0 + 0 | 0 |
| 8995 11 | Taxable income before QBI deduction |  | -139,850 |
| 8995 12 | Net capital gain + qualified dividends |  | 0 |
| 8995 13 | Line 11 − line 12 (not below 0) | -139,850 − 0 | 0 |
| 8995 14 | Income limitation = line 13 × 20% | 0 × 0.20 | 0 |
| 8995 15 | Smaller of line 10 or line 14 |  | 0 |
| 8995 16 | QBI net loss carryforward to next year | min(0, line 2 + line 3) | -128,000 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 0 |
| 1040 15 | Taxable income (not below 0) | -139,850 − 0 | 0 |
| 1040 16 | Tax | taxable income is zero | 0 |
| 1040 16 | Regular tax |  | 0 |

**Form 6251 — Alternative Minimum Tax (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 15,750 − 0 | 15,750 |
| 6251 1b | AGI − line 1a (may be negative) | -124,100 − 15,750 | -139,850 |
| 6251 2a | Standard deduction (non-itemizer) |  | 15,750 |
| 6251 4 | AMTI | combine lines 1b–3 | -124,100 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 626,350) | law value | 88,100 |
| 6251 6 | Line 4 − line 5 (not below 0) | -124,100 − 88,100 | 0 |
| 6251 7 | Tentative minimum tax | line 6 is zero | 0 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 0 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 0 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 0 − 0 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 0 |
| 8959 6 | Wages over 200,000 | 0 − 200,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 3,900 |
| 8960 2 | Ordinary dividends |  | 0 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | -128,000 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | 128,000 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 0 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 0 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 3,900 |
| 8960 9b | State income tax allocable to investment income | not itemizing — none deducted | 0 |
| 8960 12 | Net investment income | 3,900 − 0 | 3,900 |
| 8960 13 | MAGI (= AGI) |  | -124,100 |
| 8960 14 | Threshold | law value | 200,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 0 |
| 8960 16 | Smaller of line 12 or line 15 |  | 0 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 0 × 0.038 | 0 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 0 + 0 | 0 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 0 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 0 |
| 1040 24 | Total tax | 0 + 0 + 0 + 0 | 0 |
| 1040 25d | Federal income tax withheld | none | 0 |
| 1040 26 | Estimated tax payments | none | 0 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 0 − 0 − 0 | 0 |

**Form 172 — Net operating loss (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 172 1 | AGI − standard deduction | -124,100 − 15,750 | -139,850 |
| 172 6 | Nonbusiness deductions (standard deduction) |  | 15,750 |
| 172 7 | Nonbusiness income (interest) |  | 3,900 |
| 172 9 | Excess nonbusiness deductions (added back) | 15,750 − 3,900 | 11,850 |
| 172 24 | NOL (as a positive amount) | −(-139,850 + 11,850) | 128,000 |
| Form 461 | Excess business loss check: business loss 128,000 is under the 313,000 threshold | no limitation | — |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | NOL carryforward |  | 128,000 |
| Y/E | QBI net loss carryforward (shown as a positive amount) | Form 8995 line 16 / 18 | 128,000 |
| Y/E | Passive / capital loss / charitable carryforwards | none | 0 |

## carryover — 2026


**Schedule C — Carryover Coffee Roasters (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch C | Gross receipts |  | 700,000 |
| Sch C | Cost of goods sold |  | -345,000 |
| Sch C | Wages |  | -104,000 |
| Sch C | Payroll taxes |  | -9,500 |
| Sch C | Rent |  | -54,000 |
| Sch C | Insurance |  | -9,600 |
| Sch C | Repairs |  | -6,800 |
| Sch C | Interest |  | -12,100 |
| Sch C | Other expenses |  | -41,000 |
| Sch C | Depreciation |  | -19,000 |
| Sch C 31 | Net profit or (loss) | sum | 99,000 |

**Schedule SE (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| SE 2/3 | Net profit / partnership SE earnings |  | 99,000 |
| SE 4a/6 | Net earnings = line 3 × 92.35% | 99,000 × 0.9235 = 91,426.50 | 91,427 |
| SE 9 | Wage base 184,500 − Social Security wages 0 |  | 184,500 |
| SE 10 | Smaller of line 6 or 9 × 12.4% | 91,427 × 0.124 | 11,337 |
| SE 11 | Line 6 × 2.9% | 91,427 × 0.029 | 2,651 |
| SE 12 | Self-employment tax → Sch 2 line 4 | 11,337 + 2,651 | 13,988 |
| SE 13 | Deduction for one-half → Sch 1 line 15 |  | 6,994 |

**Form 7206 — self-employed health insurance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 7206 10 | Net profit − half SE tax − SEP (0) | 99,000 − 6,994 − 0 | 92,006 |
| 7206 14 | SEHI deduction = smaller of premiums or line 10 | min(7,200, 92,006) | 7,200 |

**Owner-level QBI — roasters**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QBI | Net profit − half SE tax − SEHI − SEP | 99,000 − 6,994 − 7,200 − 0 | 84,806 |

**Form 1040 (2026) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) |  | 0 |
| 1040 2b | Taxable interest |  | 2,100 |
| 1040 3a | Qualified dividends |  | 0 |
| 1040 3b | Ordinary dividends |  | 0 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 0 |
| Sch 1 line 3 | Business income (Schedule C) |  | 99,000 |
| Sch 1 line 5 | Schedule E total |  | 0 |

**NOL deduction (IRC 172(a)(2): 80% limit) — computed before Schedule 1 line 8a**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| NOL a | AGI without the NOL deduction | 101,100 − 14,194 | 86,906 |
| NOL b | Standard deduction |  | 16,100 |
| NOL c | Taxable income without NOL and without QBI deduction | 86,906 − 16,100 | 70,806 |
| NOL d | 80% × line c | 70,806 × 0.80 = 56,644.80 | 56,645 |
| NOL e | NOL carried in |  | 128,000 |
| Sch 1 line 8a | NOL deduction = smaller of d or e (entered as negative) |  | -56,645 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 0 + 2,100 + 0 + 0 + 0 + 0 + 0 + 99,000 + 0 − NOL 56,645 | 44,455 |
| Sch 1 line 15 | Deductible part of SE tax |  | 6,994 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 7,200 |
| 1040 10 | Adjustments to income |  | 14,194 |
| 1040 11 | Adjusted gross income | 44,455 − 14,194 | 30,261 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 16,100 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 0 vs 16,100 | NO |
| 1040 12e | Standard or itemized deduction |  | 16,100 |
| 1040 12f (2026) | Charitable deduction for non-itemizers (cash gifts, max 1,000) |  | 0 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 30,261 − 16,100 − 0 − 0 | 14,161 |

**Form 8995 (2026) — taxable income before QBI 14,161 is at or below the threshold 201,750**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8995 1i | QBI — Carryover Coffee Roasters | see QBI detail above | 84,806 |
| 8995 2 | Total QBI | sum of line 1 | 84,806 |
| 8995 3 | QBI net loss carryforward from prior year (incl. released suspended QBI losses) |  | -128,000 |
| 8995 4 | Total QBI (not below 0) | 84,806 + (-128,000) | 0 |
| 8995 5 | QBI component = line 4 × 20% | 0 × 0.20 | 0 |
| 8995 6 | Qualified REIT dividends and PTP income |  | 0 |
| 8995 9 | REIT/PTP component = 20% | 0 × 0.20 | 0 |
| 8995 10 | Deduction before income limitation | 0 + 0 | 0 |
| 8995 11 | Taxable income before QBI deduction |  | 14,161 |
| 8995 12 | Net capital gain + qualified dividends |  | 0 |
| 8995 13 | Line 11 − line 12 (not below 0) | 14,161 − 0 | 14,161 |
| 8995 14 | Income limitation = line 13 × 20% | 14,161 × 0.20 | 2,832 |
| 8995 15 | Smaller of line 10 or line 14 |  | 0 |
| 8995 16 (2026 draft) | Minimum deduction for active QBI: $400 if current-year QBI from materially-participated businesses ≥ $1,000 | active QBI 84,806 | 400 |
| 8995 17 (2026 draft) | QBI deduction = greater of line 15 or line 16 |  | 400 |
| 8995 18 (2026 draft) | QBI net loss carryforward to next year | min(0, line 2 + line 3) | -43,194 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 400 |
| 1040 15 | Taxable income (not below 0) | 14,161 − 400 | 13,761 |
| 1040 16 | Tax on taxable income | Tax Table row 13,750–13,800, tax at midpoint 13,775 (exact rate schedule would give 1,403) | 1,405 |
| 1040 16 | Regular tax |  | 1,405 |

> Note: lines taxed from the Tax Table (amounts under $100,000) differ from the exact rate schedule. Using the exact rate schedule throughout, line 16 would be **1,403** instead of 1,405.


**Form 6251 — Alternative Minimum Tax (2026 — 2025 form layout applied with 2026 law values)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 16,500 − 0 | 16,500 |
| 6251 1b | AGI − line 1a (may be negative) | 30,261 − 16,500 | 13,761 |
| 6251 2a | Standard deduction (non-itemizer) |  | 16,100 |
| 6251 2e | NOL deduction added back |  | 56,645 |
| 6251 2f | Alternative tax NOL deduction | NOT computed here — AMTI shown without it (conservative); see note | — |
| 6251 4 | AMTI | combine lines 1b–3 | 86,506 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 500,000) | law value | 90,100 |
| 6251 6 | Line 4 − line 5 (not below 0) | 86,506 − 90,100 | 0 |
| 6251 7 | Tentative minimum tax | line 6 is zero | 0 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 0 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 1,405 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 0 − 1,405 | 0 |

The alternative tax NOL deduction (line 2f) is not computed. Even with no ATNOLD at all, AMTI is below the exemption, so AMT is zero.


**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 0 |
| 8959 6 | Wages over 200,000 | 0 − 200,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 8 | Self-employment income (Sch SE line 6) |  | 91,427 |
| 8959 11 | Threshold − Medicare wages (not below 0) | 200,000 − 0 | 200,000 |
| 8959 12 | Line 8 − line 11 (not below 0) |  | 0 |
| 8959 13 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 0 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 2,100 |
| 8960 2 | Ordinary dividends |  | 0 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 99,000 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -99,000 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 0 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 0 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 2,100 |
| 8960 9b | State income tax allocable to investment income | not itemizing — none deducted | 0 |
| 8960 12 | Net investment income | 2,100 − 0 | 2,100 |
| 8960 13 | MAGI (= AGI) |  | 30,261 |
| 8960 14 | Threshold | law value | 200,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 0 |
| 8960 16 | Smaller of line 12 or line 15 |  | 0 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 0 × 0.038 | 0 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 1,405 + 0 | 1,405 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 1,405 |
| Sch 2 line 4 | Self-employment tax |  | 13,988 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 0 |
| 1040 24 | Total tax | 1,405 + 13,988 + 0 + 0 | 15,393 |
| 1040 25d | Federal income tax withheld | none | 0 |
| 1040 26 | Estimated tax payments | Q3 1,500 | 1,500 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 15,393 − 0 − 1,500 | 13,893 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | NOL carryforward | 128,000 − 56,645 used | 71,355 |
| Y/E | QBI net loss carryforward (shown as a positive amount) | Form 8995 line 16 / 18 | 43,194 |
| Y/E | Passive / capital loss / charitable carryforwards | none | 0 |

---

# 8. Exitman — Morgan & Pat (MFJ, S corporation; stock sold in 2026 for a lump sum)

Household id: `exitman`

**Notes and ambiguities for this household**

- Officer deferral exceeds the basic 401(k) limit (31,000 in 2025 = 23,500 + 7,500 catch-up; 32,500 in 2026 = 24,500 + 8,000). The 415(c) test for the employer contribution subtracts only the regular (non-catch-up) deferral. Either reading leaves the 30,000 employer contribution fully allowed.
- Social Security wages are capped at the wage base (176,100 / 184,500); Medicare wages are the full salary.
- Morgan's Medicare wages exceed 200,000, so the employer withholds Additional Medicare Tax (0.9% × excess: 90 in 2025, 180 in 2026). On the joint return no Additional Medicare Tax is due (wages under 250,000), so the amount withheld is a credit included in federal withholding.
- SALT: AGI is over the phase-down threshold in both years; the cap falls to the 10,000 floor. For Form 8960 line 9b the state INCOME tax 'actually deducted' is taken as the pro-rata share of the capped amount (5e × 5a ÷ 5d).
- 2026 sale gain uses the basis in the sale facts (380,000): 6,000,000 − 380,000 − 180,000 = 5,440,000 long-term, excluded from net investment income (IRC 1411(c)(4)) on Form 8960 line 5c. The Form 7203 roll-forward gives a stock basis of 552,968 just before the sale, which does not agree with the 380,000 in the facts; using the roll-forward basis would reduce the gain by 172,968. Flag for review.
- 2026 itemizing: the 30,000 cash gift is entirely below the 0.5%-of-AGI floor (31,317), and SALT is at the 10,000 floor, so Schedule A totals 31,800 — less than the 32,200 standard deduction. They take the standard deduction plus the 2,000 non-itemizer cash-gift deduction. Sec. 68 therefore does not apply (had they itemized, the 2/37 reduction would have been 1,719).
- 2026 AMT: the exemption is fully phased out (50% of AMTI over 1,000,000). Tentative minimum tax (28% on ordinary AMTI, 20% on the gain) exceeds the regular tax, so AMT is due. The standard deduction is added back on line 2a; the 2,000 non-itemizer charitable deduction is treated as allowed for AMT (no IRS guidance in the reference).
- The S corporation is in the return for the full year 2026 (sale closes 30 December); no suspended losses to release.

## exitman — 2025


**Form 1120-S — Exitman Software, Inc. (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| W-2 box 1 (morgan) | Salary − 401(k) deferral + >2% shareholder health insurance | 210,000 − 31,000 + 16,800 | 195,800 |
| W-2 box 3 (morgan) | Social Security wages = salary up to 176,100 |  | 176,100 |
| W-2 box 5 (morgan) | Medicare wages = salary |  | 210,000 |
| Employer SS (morgan) | 6.2% × SS wages | 176,100 × 0.062 | 10,918.20 |
| Employer Medicare (morgan) | 1.45% × salary | 210,000 × 0.0145 | 3,045 |
| FUTA (morgan) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (morgan) | 0.027 × salary up to 14,000 | 14,000 × 0.027 | 378 |
| Employer retirement (morgan) | min(requested, 25% × salary, 415(c) limit − regular deferral) | min(30,000, 52,500, 70,000 − 23,500 = 46,500) | 30,000 |
| 1120-S 1a | Gross receipts |  | 3,150,000 |
| 1120-S 2 | Cost of goods sold |  | 0 |
| 1120-S 7 | Compensation of officers = salaries + shareholder health insurance | 210,000 + 16,800 | 226,800 |
| 1120-S 12 (part) | Employer payroll taxes on officers (FICA + FUTA + SUTA), to cents | sum of the above | 14,383.20 |
| 1120-S 17 | Employer retirement contribution |  | 30,000 |
| 1120-S 8 | Salaries and wages (employees) |  | 1,480,000 |
| 1120-S 12 | Payroll taxes on employees |  | 121,000 |
| 1120-S 18 | Employee benefits |  | 168,000 |
| 1120-S 11 | Rents |  | 132,000 |
| 1120-S 20 | Insurance |  | 38,000 |
| 1120-S 20 | Other expenses |  | 402,000 |
| 1120-S 14 | Depreciation |  | 24,000 |
| 1120-S 22 / K-1 box 1 | Ordinary business income | 3,150,000 − 0 − 226,800 − 14,383.20 − 30,000 − (1,480,000 + 121,000 + 168,000 + 132,000 + 38,000 + 402,000 + 24,000 = 2,365,000) = 513,816.80, rounded | 513,817 |
| 199A W-2 wages | Lesser of total box 1 and total Medicare wages, officers + employees (Rev. Proc. 2019-11 unmodified box method) | min(195,800 + 1,480,000 = 1,675,800, 210,000 + 1,480,000 = 1,690,000) | 1,675,800 |

**K-1 and owner-level QBI — exitsoft**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| K-1 box 1 | Morgan 100% |  | 513,817 |
| 7206 14 | SEHI deduction | min(16,800, Medicare wages) | 16,800 |
| QBI | Ordinary income − SEHI (FAQ A39) | 513,817 − 16,800 | 497,017 |

**Schedule D**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch D 8 | Long-term: Fictional Growth Fund shares | 64,000 − 41,000 | 23,000 |
| Sch D 13 | Capital gain distributions |  | 7,800 |
| Sch D 15 / 16 | Net long-term gain / total |  | 30,800 |

**Form 1040 (2025) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | officer W-2 box 1 | 195,800 |
| 1040 2b | Taxable interest |  | 11,200 |
| 1040 3a | Qualified dividends |  | 24,100 |
| 1040 3b | Ordinary dividends |  | 26,500 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 30,800 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total | K-1 exitsoft (nonpassive) | 513,817 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 195,800 + 11,200 + 26,500 + 0 + 0 + 0 + 30,800 + 0 + 513,817 − NOL 0 | 778,117 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 16,800 |
| 1040 10 | Adjustments to income |  | 16,800 |
| 1040 11 | Adjusted gross income | 778,117 − 16,800 | 761,317 |

**Schedule A (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 0 |
| Sch A 3 | 7.5% × AGI | 761,317 × 0.075 | 57,099 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | officer state withholding 11,000 + KS estimates 36,000 | 47,000 |
| Sch A 5a | State and local income taxes | see detail above | 47,000 |
| Sch A 5b | Real estate taxes |  | 14,200 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 47,000 + 14,200 + 0 | 61,200 |
| SALT ws 1 | Cap before phase-down | law value | 40,000 |
| SALT ws 6 | MAGI over 500,000 | 761,317 − 500,000 | 261,317 |
| SALT ws 7 | × 30% | 261,317 × 0.30 | 78,395 |
| SALT ws 8 | Line 1 − line 7 | 40,000 − 78,395 | -38,395 |
| SALT ws 9 | Larger of line 8 or 10,000 |  | 10,000 |
| Sch A 5e | Smaller of 5d or cap (10,000) |  | 10,000 |
| Sch A 7 | Total taxes |  | 10,000 |
| Sch A 8a/10 | Home mortgage interest |  | 21,800 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 456,790) |  | 30,000 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A 14 | Gifts to charity allowed |  | 30,000 |
| Sch A 17 | Total itemized deductions | 0 + 10,000 + 21,800 + 30,000 | 61,800 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 31,500 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 61,800 vs 31,500 | YES |
| 1040 12e | Standard or itemized deduction |  | 61,800 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 761,317 − 61,800 − 0 − 0 | 699,517 |

**Form 8995-A (2025) — taxable income before QBI 699,517 exceeds the threshold 394,600 (top of phase-in range 494,600)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8995-A 2 | QBI — Exitman Software |  | 497,017 |
| 8995-A 3 | Line 2 × 20% | 497,017 × 0.20 | 99,403 |
| 8995-A 4 | W-2 wages |  | 1,675,800 |
| 8995-A 5 | Line 4 × 50% |  | 837,900 |
| 8995-A 6 | Line 4 × 25% |  | 418,950 |
| 8995-A 7 | UBIA of qualified property |  | 190,000 |
| 8995-A 8 | Line 7 × 2.5% |  | 4,750 |
| 8995-A 9 | Line 6 + line 8 |  | 423,700 |
| 8995-A 10 | Greater of line 5 or line 9 |  | 837,900 |
| 8995-A 11 | W-2 wage / UBIA limitation = smaller of line 3 or line 10 |  | 99,403 |
| 8995-A 12 | Phased-in reduction: not applicable (TI above the range) |  | — |
| 8995-A 13 / 15 | QBI component — Exitman Software |  | 99,403 |
| 8995-A 16 / 27 | Total QBI component | sum of line 15 | 99,403 |
| 8995-A 28 | Qualified REIT dividends and PTP income |  | 0 |
| 8995-A 31 | REIT/PTP component = 20% |  | 0 |
| 8995-A 32 | Deduction before income limitation | 99,403 + 0 | 99,403 |
| 8995-A 33 | Taxable income before QBI deduction |  | 699,517 |
| 8995-A 34 | Net capital gain + qualified dividends |  | 54,900 |
| 8995-A 35 | Line 33 − line 34 | 699,517 − 54,900 | 644,617 |
| 8995-A 36 | Income limitation = line 35 × 20% |  | 128,923 |
| 8995-A 37 / 39 | QBI deduction = smaller of line 32 or line 36 |  | 99,403 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 99,403 |
| 1040 15 | Taxable income (not below 0) | 699,517 − 99,403 | 600,114 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 600,114 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 24,100 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 30,800 |
| QDCG 4 | Line 2 + line 3 | 24,100 + 30,800 | 54,900 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 600,114 − 54,900 | 545,214 |
| QDCG 6 | 0% rate ceiling | law value | 96,700 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 96,700 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 96,700 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 96,700 − 96,700 | 0 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 54,900 |
| QDCG 12 | Line 10 − line 9 | 54,900 − 0 | 54,900 |
| QDCG 13 | 15% rate ceiling | law value | 600,050 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 600,050 |
| QDCG 15 | Line 5 + line 9 | 545,214 + 0 | 545,214 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 600,050 − 545,214 | 54,836 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 54,836 |
| QDCG 18 | Line 17 × 15% | 54,836 × 0.15 | 8,225 |
| QDCG 19 | Line 9 + line 17 |  | 54,836 |
| QDCG 20 | Line 10 − line 19 | 54,900 − 54,836 | 64 |
| QDCG 21 | Line 20 × 20% | 64 × 0.20 | 13 |
| QDCG 22 | Tax on line 5 (545,214) | Tax Computation Worksheet: 23,850×10% + 73,100×12% + 109,750×22% + 187,900×24% + 106,450×32% + 44,164×35% | 129,919 |
| QDCG 23 | Lines 18 + 21 + 22 | 8,225 + 13 + 129,919 | 138,157 |
| QDCG 24 | Tax on line 1 (600,114) | Tax Computation Worksheet: 23,850×10% + 73,100×12% + 109,750×22% + 187,900×24% + 106,450×32% + 99,064×35% | 149,134 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 138,157 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 138,157 |

**Form 6251 — Alternative Minimum Tax (2025)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 161,203 − 0 | 161,203 |
| 6251 1b | AGI − line 1a (may be negative) | 761,317 − 161,203 | 600,114 |
| 6251 2a | Taxes from Schedule A line 7 |  | 10,000 |
| 6251 4 | AMTI | combine lines 1b–3 | 610,114 |
| 6251 5 | Exemption (AMTI not over phase-out threshold 1,252,700) | law value | 137,000 |
| 6251 6 | Line 4 − line 5 (not below 0) | 610,114 − 137,000 | 473,114 |
| 6251 12 | Amount from line 6 |  | 473,114 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 54,900 |
| 6251 16 | Smaller of line 12 or line 15 |  | 54,900 |
| 6251 17 | Line 12 − line 16 | 473,114 − 54,900 | 418,214 |
| 6251 18 | 26% if ≤ 239,100, else 28% − 4,782 |  | 112,318 |
| 6251 19 | 0% rate ceiling | law value | 96,700 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 545,214 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 0 |
| 6251 22 | Smaller of line 12 or line 13 |  | 54,900 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 0 |
| 6251 24 | Line 22 − line 23 |  | 54,900 |
| 6251 25 | 15% rate ceiling | law value | 600,050 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 0 + 545,214 | 545,214 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 54,836 |
| 6251 30 | Smaller of line 24 or line 29 |  | 54,836 |
| 6251 31 | Line 30 × 15% |  | 8,225 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 54,900 − 54,836 | 64 |
| 6251 34 | Line 33 × 20% |  | 13 |
| 6251 38 | Lines 18 + 31 + 34 | 112,318 + 8,225 + 13 | 120,556 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 127,690 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 120,556 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 120,556 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 138,157 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 120,556 − 138,157 | 0 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 210,000 |
| 8959 6 | Wages over 250,000 | 210,000 − 250,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 90 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 11,200 |
| 8960 2 | Ordinary dividends |  | 26,500 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 513,817 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -513,817 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 30,800 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | 0 |
| 8960 5d | Line 5a + 5b + 5c |  | 30,800 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 68,500 |
| 8960 9b | State income tax allocable to investment income = Sch A state income tax actually deducted × line 8 ÷ AGI | 7,680 × 68,500 ÷ 761,317 | 691 |
| 8960 12 | Net investment income | 68,500 − 691 | 67,809 |
| 8960 13 | MAGI (= AGI) |  | 761,317 |
| 8960 14 | Threshold | law value | 250,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 511,317 |
| 8960 16 | Smaller of line 12 or line 15 |  | 67,809 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 67,809 × 0.038 | 2,577 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 138,157 + 0 | 138,157 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 138,157 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 2,577 |
| 1040 24 | Total tax | 138,157 + 0 + 0 + 2,577 | 140,734 |
| 1040 25d | Federal income tax withheld | officer W-2 box 2 + Additional Medicare Tax withheld 90 | 46,090 |
| 1040 26 | Estimated tax payments | 4 × 32,000 | 128,000 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 140,734 − 46,090 − 128,000 | -33,356 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | Stock basis — exitsoft (Form 7203) | 310,000 + 513,817 − 420,000 | 403,817 |
| Y/E | NOL / QBI loss / passive / capital loss carryforwards | none | 0 |

## exitman — 2026


**Form 1120-S — Exitman Software, Inc. (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| W-2 box 1 (morgan) | Salary − 401(k) deferral + >2% shareholder health insurance | 220,000 − 32,500 + 16,800 | 204,300 |
| W-2 box 3 (morgan) | Social Security wages = salary up to 184,500 |  | 184,500 |
| W-2 box 5 (morgan) | Medicare wages = salary |  | 220,000 |
| Employer SS (morgan) | 6.2% × SS wages | 184,500 × 0.062 | 11,439 |
| Employer Medicare (morgan) | 1.45% × salary | 220,000 × 0.0145 | 3,190 |
| FUTA (morgan) | 0.6% × first 7,000 | 7,000 × 0.006 | 42 |
| SUTA (morgan) | 0.027 × salary up to 14,000 | 14,000 × 0.027 | 378 |
| Employer retirement (morgan) | min(requested, 25% × salary, 415(c) limit − regular deferral) | min(30,000, 55,000, 72,000 − 24,500 = 47,500) | 30,000 |
| 1120-S 1a | Gross receipts |  | 3,320,000 |
| 1120-S 2 | Cost of goods sold |  | 0 |
| 1120-S 7 | Compensation of officers = salaries + shareholder health insurance | 220,000 + 16,800 | 236,800 |
| 1120-S 12 (part) | Employer payroll taxes on officers (FICA + FUTA + SUTA), to cents | sum of the above | 15,049 |
| 1120-S 17 | Employer retirement contribution |  | 30,000 |
| 1120-S 8 | Salaries and wages (employees) |  | 1,540,000 |
| 1120-S 12 | Payroll taxes on employees |  | 126,000 |
| 1120-S 18 | Employee benefits |  | 168,000 |
| 1120-S 11 | Rents |  | 132,000 |
| 1120-S 20 | Insurance |  | 38,000 |
| 1120-S 20 | Other expenses |  | 421,000 |
| 1120-S 14 | Depreciation |  | 24,000 |
| 1120-S 22 / K-1 box 1 | Ordinary business income | 3,320,000 − 0 − 236,800 − 15,049 − 30,000 − (1,540,000 + 126,000 + 168,000 + 132,000 + 38,000 + 421,000 + 24,000 = 2,449,000) = 589,151, rounded | 589,151 |
| 199A W-2 wages | Lesser of total box 1 and total Medicare wages, officers + employees (Rev. Proc. 2019-11 unmodified box method) | min(204,300 + 1,540,000 = 1,744,300, 220,000 + 1,540,000 = 1,760,000) | 1,744,300 |

**K-1 and owner-level QBI — exitsoft**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| K-1 box 1 | Morgan 100% |  | 589,151 |
| 7206 14 | SEHI deduction | min(16,800, Medicare wages) | 16,800 |
| QBI | Ordinary income − SEHI (FAQ A39) | 589,151 − 16,800 | 572,351 |

**Schedule D**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch D 8 | Long-term: sale of Exitman Software stock (lump sum) | 6,000,000 − basis 380,000 − selling expenses 180,000 | 5,440,000 |
| Sch D 13 | Capital gain distributions |  | 7,800 |
| Sch D 15 / 16 | Net long-term gain / total |  | 5,447,800 |

**Form 1040 (2026) — income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 1a/1z | Wages (W-2 box 1) | officer W-2 box 1 | 204,300 |
| 1040 2b | Taxable interest |  | 12,400 |
| 1040 3a | Qualified dividends |  | 24,100 |
| 1040 3b | Ordinary dividends |  | 26,500 |
| 1040 4b | Taxable IRA distributions |  | 0 |
| 1040 5b | Taxable pensions |  | 0 |
| 1040 7 | Capital gain or (loss) |  | 5,447,800 |
| Sch 1 line 3 | Business income (Schedule C) |  | 0 |
| Sch 1 line 5 | Schedule E total | K-1 exitsoft (nonpassive) | 589,151 |

**Total income, adjustments, AGI**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 9 | Total income | 204,300 + 12,400 + 26,500 + 0 + 0 + 0 + 5,447,800 + 0 + 589,151 − NOL 0 | 6,280,151 |
| Sch 1 line 15 | Deductible part of SE tax |  | 0 |
| Sch 1 line 17 | Self-employed health insurance deduction |  | 16,800 |
| 1040 10 | Adjustments to income |  | 16,800 |
| 1040 11 | Adjusted gross income | 6,280,151 − 16,800 | 6,263,351 |

**Schedule A (2026)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Sch A 1 | Medical expenses |  | 0 |
| Sch A 3 | 7.5% × AGI | 6,263,351 × 0.075 | 469,751 |
| Sch A 4 | Medical deduction (not below 0) |  | 0 |
| — | State income tax paid detail | officer state withholding 11,000 + KS estimates 28,500 | 39,500 |
| Sch A 5a | State and local income taxes | see detail above | 39,500 |
| Sch A 5b | Real estate taxes |  | 14,200 |
| Sch A 5c | Personal property taxes |  | 0 |
| Sch A 5d | Add 5a–5c | 39,500 + 14,200 + 0 | 53,700 |
| SALT ws 1 | Cap before phase-down | law value | 40,400 |
| SALT ws 6 | MAGI over 505,000 | 6,263,351 − 505,000 | 5,758,351 |
| SALT ws 7 | × 30% | 5,758,351 × 0.30 | 1,727,505 |
| SALT ws 8 | Line 1 − line 7 | 40,400 − 1,727,505 | -1,687,105 |
| SALT ws 9 | Larger of line 8 or 10,000 |  | 10,000 |
| Sch A 5e | Smaller of 5d or cap (10,000) |  | 10,000 |
| Sch A 7 | Total taxes |  | 10,000 |
| Sch A 8a/10 | Home mortgage interest |  | 21,800 |
| Sch A 11 | Gifts by cash or check (limit 60% of AGI = 3,758,011) |  | 30,000 |
| Sch A 12 | Gifts other than cash |  | 0 |
| Sch A (2026) | 0.5%-of-AGI floor on charitable contributions | 6,263,351 × 0.005 | 31,317 |
| Sch A 14 | Gifts to charity allowed |  | 0 |
| Sch A 17 | Total itemized deductions | 0 + 10,000 + 21,800 + 0 | 31,800 |

**Deductions and taxable income**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Std ded | Standard deduction | law value | 32,200 |
| Itemize? | Itemize if Schedule A total exceeds the standard deduction | 31,800 vs 32,200 | NO |
| 1040 12e | Standard or itemized deduction |  | 32,200 |
| 1040 12f (2026) | Charitable deduction for non-itemizers (cash gifts, max 2,000) |  | 2,000 |
| TI before QBI | AGI − deduction − 12f − Schedule 1-A | 6,263,351 − 32,200 − 2,000 − 0 | 6,229,151 |

**Form 8995-A (2026) — taxable income before QBI 6,229,151 exceeds the threshold 403,500 (top of phase-in range 553,500)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8995-A 2 | QBI — Exitman Software |  | 572,351 |
| 8995-A 3 | Line 2 × 20% | 572,351 × 0.20 | 114,470 |
| 8995-A 4 | W-2 wages |  | 1,744,300 |
| 8995-A 5 | Line 4 × 50% |  | 872,150 |
| 8995-A 6 | Line 4 × 25% |  | 436,075 |
| 8995-A 7 | UBIA of qualified property |  | 190,000 |
| 8995-A 8 | Line 7 × 2.5% |  | 4,750 |
| 8995-A 9 | Line 6 + line 8 |  | 440,825 |
| 8995-A 10 | Greater of line 5 or line 9 |  | 872,150 |
| 8995-A 11 | W-2 wage / UBIA limitation = smaller of line 3 or line 10 |  | 114,470 |
| 8995-A 12 | Phased-in reduction: not applicable (TI above the range) |  | — |
| 8995-A 13 / 15 | QBI component — Exitman Software |  | 114,470 |
| 8995-A 16 / 27 | Total QBI component | sum of line 15 | 114,470 |
| 8995-A 28 | Qualified REIT dividends and PTP income |  | 0 |
| 8995-A 31 | REIT/PTP component = 20% |  | 0 |
| 8995-A 32 | Deduction before income limitation | 114,470 + 0 | 114,470 |
| 8995-A 33 | Taxable income before QBI deduction |  | 6,229,151 |
| 8995-A 34 | Net capital gain + qualified dividends |  | 5,471,900 |
| 8995-A 35 | Line 33 − line 34 | 6,229,151 − 5,471,900 | 757,251 |
| 8995-A 36 | Income limitation = line 35 × 20% |  | 151,450 |
| 8995-A 37 / 39 | QBI deduction = smaller of line 32 or line 36 |  | 114,470 |
| 8995-A 40 (2026 draft) | Minimum deduction for active QBI | active QBI 572,351 ≥ 1,000 | 400 |
| 8995-A 41 (2026 draft) | Total QBI deduction = greater of line 39 or 40 |  | 114,470 |

**Taxable income and tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 13 (QBI) | Qualified business income deduction |  | 114,470 |
| 1040 15 | Taxable income (not below 0) | 6,229,151 − 114,470 | 6,114,681 |

**Qualified Dividends and Capital Gain Tax Worksheet (Form 1040 line 16)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| QDCG 1 | Taxable income (1040 line 15) |  | 6,114,681 |
| QDCG 2 | Qualified dividends (1040 line 3a) |  | 24,100 |
| QDCG 3 | Net capital gain (Sch D smaller of line 15/16, or 1040 line 7a) |  | 5,447,800 |
| QDCG 4 | Line 2 + line 3 | 24,100 + 5,447,800 | 5,471,900 |
| QDCG 5 | Line 1 − line 4 (ordinary-rate income) | 6,114,681 − 5,471,900 | 642,781 |
| QDCG 6 | 0% rate ceiling | law value | 98,900 |
| QDCG 7 | Smaller of line 1 or line 6 |  | 98,900 |
| QDCG 8 | Smaller of line 5 or line 7 |  | 98,900 |
| QDCG 9 | Line 7 − line 8 (taxed at 0%) | 98,900 − 98,900 | 0 |
| QDCG 10 | Smaller of line 1 or line 4 |  | 5,471,900 |
| QDCG 12 | Line 10 − line 9 | 5,471,900 − 0 | 5,471,900 |
| QDCG 13 | 15% rate ceiling | law value | 613,700 |
| QDCG 14 | Smaller of line 1 or line 13 |  | 613,700 |
| QDCG 15 | Line 5 + line 9 | 642,781 + 0 | 642,781 |
| QDCG 16 | Line 14 − line 15 (not below 0) | 613,700 − 642,781 | 0 |
| QDCG 17 | Smaller of line 12 or line 16 |  | 0 |
| QDCG 18 | Line 17 × 15% | 0 × 0.15 | 0 |
| QDCG 19 | Line 9 + line 17 |  | 0 |
| QDCG 20 | Line 10 − line 19 | 5,471,900 − 0 | 5,471,900 |
| QDCG 21 | Line 20 × 20% | 5,471,900 × 0.20 | 1,094,380 |
| QDCG 22 | Tax on line 5 (642,781) | Tax Computation Worksheet: 24,800×10% + 76,000×12% + 110,600×22% + 192,150×24% + 108,900×32% + 130,331×35% | 162,512 |
| QDCG 23 | Lines 18 + 21 + 22 | 0 + 1,094,380 + 162,512 | 1,256,892 |
| QDCG 24 | Tax on line 1 (6,114,681) | Tax Computation Worksheet: 24,800×10% + 76,000×12% + 110,600×22% + 192,150×24% + 108,900×32% + 256,250×35% + 5,345,981×37% | 2,184,596 |
| QDCG 25 | Tax = smaller of line 23 or 24 → 1040 line 16 |  | 1,256,892 |

**Tax (continued)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 16 | Regular tax |  | 1,256,892 |

**Form 6251 — Alternative Minimum Tax (2026 — 2025 form layout applied with 2026 law values)**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 6251 1a | Form 1040 line 14 (total deductions) − Schedule 1-A senior deduction | 148,670 − 0 | 148,670 |
| 6251 1b | AGI − line 1a (may be negative) | 6,263,351 − 148,670 | 6,114,681 |
| 6251 2a | Standard deduction (non-itemizer) |  | 32,200 |
| 6251 4 | AMTI | combine lines 1b–3 | 6,146,881 |
| 6251 5 (Exemption ws) | Exemption 140,200 − 50% × (AMTI − 1,000,000) | 140,200 − 2,573,441 (not below 0) | 0 |
| 6251 6 | Line 4 − line 5 (not below 0) | 6,146,881 − 0 | 6,146,881 |
| 6251 12 | Amount from line 6 |  | 6,146,881 |
| 6251 13 | QDCG worksheet line 4 (qualified dividends + net capital gain) |  | 5,471,900 |
| 6251 16 | Smaller of line 12 or line 15 |  | 5,471,900 |
| 6251 17 | Line 12 − line 16 | 6,146,881 − 5,471,900 | 674,981 |
| 6251 18 | 26% if ≤ 244,500, else 28% − 4,890 |  | 184,105 |
| 6251 19 | 0% rate ceiling | law value | 98,900 |
| 6251 20 | QDCG worksheet line 5 (regular tax) |  | 642,781 |
| 6251 21 | Line 19 − line 20 (not below 0) |  | 0 |
| 6251 22 | Smaller of line 12 or line 13 |  | 5,471,900 |
| 6251 23 | Smaller of line 21 or line 22 (taxed at 0%) |  | 0 |
| 6251 24 | Line 22 − line 23 |  | 5,471,900 |
| 6251 25 | 15% rate ceiling | law value | 613,700 |
| 6251 28 | Line 26 (= line 21) + line 27 (= QDCG line 5) | 0 + 642,781 | 642,781 |
| 6251 29 | Line 25 − line 28 (not below 0) |  | 0 |
| 6251 30 | Smaller of line 24 or line 29 |  | 0 |
| 6251 31 | Line 30 × 15% |  | 0 |
| 6251 33 | Line 22 − line 32 (line 32 = line 23 + line 30) | 5,471,900 − 0 | 5,471,900 |
| 6251 34 | Line 33 × 20% |  | 1,094,380 |
| 6251 38 | Lines 18 + 31 + 34 | 184,105 + 0 + 1,094,380 | 1,278,485 |
| 6251 39 | Flat 26%/28% tax on line 12 |  | 1,716,237 |
| 6251 40 / 7 | Smaller of line 38 or line 39 |  | 1,278,485 |
| 6251 9 | Tentative minimum tax | no AMT foreign tax credit | 1,278,485 |
| 6251 10 | Regular tax (Form 1040 line 16) |  | 1,256,892 |
| 6251 11 | AMT = line 9 − line 10 (not below 0) | 1,278,485 − 1,256,892 | 21,593 |

**Form 8959 — Additional Medicare Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8959 4 | Medicare wages (W-2 box 5, all) |  | 220,000 |
| 8959 6 | Wages over 250,000 | 220,000 − 250,000 | 0 |
| 8959 7 | × 0.9% |  | 0 |
| 8959 18 | Additional Medicare Tax → Sch 2 line 11 |  | 0 |
| 8959 24 | Additional Medicare Tax withheld by employer (0.9% × each employee's Medicare wages over 200,000) → 1040 line 25c |  | 180 |

**Form 8960 — Net Investment Income Tax**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 8960 1 | Taxable interest |  | 12,400 |
| 8960 2 | Ordinary dividends |  | 26,500 |
| 8960 4a | Schedule C/E/F income (Sch 1 lines 3 + 5) |  | 589,151 |
| 8960 4b | Adjustment for nonpassive trade or business income (and NOL is not on 4a) | reverse nonpassive amounts | -589,151 |
| 8960 4c | Line 4a + 4b (net passive income in NII) |  | 0 |
| 8960 5a | Net gain from disposition of property (1040 line 7) |  | 5,447,800 |
| 8960 5b/5c | Adjustment for gain not subject to NIIT (IRC 1411(c)(4) active business interest) |  | -5,440,000 |
| 8960 5d | Line 5a + 5b + 5c |  | 7,800 |
| 8960 8 | Total investment income | lines 1 + 2 + 4c + 5d | 46,700 |
| 8960 9b | State income tax allocable to investment income | not itemizing — none deducted | 0 |
| 8960 12 | Net investment income | 46,700 − 0 | 46,700 |
| 8960 13 | MAGI (= AGI) |  | 6,263,351 |
| 8960 14 | Threshold | law value | 250,000 |
| 8960 15 | Line 13 − line 14 (not below 0) |  | 6,013,351 |
| 8960 16 | Smaller of line 12 or line 15 |  | 46,700 |
| 8960 17 | NIIT = line 16 × 3.8% → Sch 2 line 12 | 46,700 × 0.038 | 1,775 |

**Total tax, payments, balance**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| 1040 18 | Regular tax + AMT | 1,256,892 + 21,593 | 1,278,485 |
| 1040 19 | Child tax credit |  | 0 |
| 1040 22 | Line 18 − credits |  | 1,278,485 |
| Sch 2 line 4 | Self-employment tax |  | 0 |
| Sch 2 line 11 | Additional Medicare Tax |  | 0 |
| Sch 2 line 12 | Net investment income tax |  | 1,775 |
| 1040 24 | Total tax | 1,278,485 + 0 + 0 + 1,775 | 1,280,260 |
| 1040 25d | Federal income tax withheld | officer W-2 box 2 + Additional Medicare Tax withheld 180 | 48,180 |
| 1040 26 | Estimated tax payments | 3 × 34,000 | 102,000 |
| 1040 37 / 34 | Balance due (positive) or overpayment/refund (negative) | 1,280,260 − 48,180 − 102,000 | 1,130,080 |

**Year-end carryforwards and basis**

| Ref | Line | Arithmetic | Amount |
|---|---|---|---:|
| Y/E | Stock basis — exitsoft (Form 7203), immediately before the sale | 403,817 + 589,151 − 440,000 | 552,968 |
| Y/E | Stock basis after sale | all stock sold 30 Dec 2026 (gain computed with the 380,000 basis given in the sale facts — see note) | 0 |
| Y/E | Charitable carryforward | 30,000 gift is below the 0.5% floor and they do not itemize; no carryforward arises | 0 |
| Y/E | NOL / QBI loss / passive / capital loss carryforwards | none | 0 |
