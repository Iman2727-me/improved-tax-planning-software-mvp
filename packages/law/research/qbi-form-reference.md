# QBI Deduction (IRC §199A) — Form 8995 / 8995-A Line-by-Line Implementation Reference

Research date: 2026-11-23. Everything below was read from the primary sources listed in "Sources" (downloaded on the research date), not from memory.

Conventions used in this file:

- **[FORM]** = taken from the face of the IRS form. **[INSTR]** = taken from the IRS instructions. **[STATUTE]** = Internal Revenue Code text. **[REG]** = Treasury Regulations. **[FAQ]** = IRS web FAQ (not binding authority). **[DRAFT]** = IRS early-release draft, not for filing, subject to change.
- **[INTERPRETATION]** = my reading, not a quote. Treat as a design decision that a CPA should confirm.
- Text inside quotation marks is verbatim from the source. Everything else is paraphrase.
- "TI" = taxable income before the QBI deduction (defined in section 8). "Threshold" and "phase-in range" are the year-specific amounts in the table below.
- Parenthesized form entries are losses (negative numbers).

## Sources

| Source | Revision actually read | URL |
|---|---|---|
| Form 8995 | 2025, "Created 9/12/25" | https://www.irs.gov/pub/irs-pdf/f8995.pdf |
| Instructions for Form 8995 | 2025, dated Jan 26, 2026 | https://www.irs.gov/pub/irs-pdf/i8995.pdf |
| Form 8995-A | 2025, "Created 9/12/25" | https://www.irs.gov/pub/irs-pdf/f8995a.pdf |
| Schedule A (Form 8995-A) | 2025, "Created 12/12/25" | https://www.irs.gov/pub/irs-pdf/f8995aa.pdf |
| Schedule B (Form 8995-A) | Rev. December 2022 (current) | https://www.irs.gov/pub/irs-pdf/f8995ab.pdf |
| Schedule C (Form 8995-A) | Rev. December 2022 (current) | https://www.irs.gov/pub/irs-pdf/f8995ac.pdf |
| Schedule D (Form 8995-A) | Rev. December 2022 (current) | https://www.irs.gov/pub/irs-pdf/f8995ad.pdf |
| Instructions for Form 8995-A | 2025, dated Jan 26, 2026 | https://www.irs.gov/pub/irs-pdf/i8995a.pdf |
| Form 1040 | 2025, "Created 9/5/25" | https://www.irs.gov/pub/irs-prior/f1040--2025.pdf |
| Schedule D (Form 1040) and 1040 instructions | 2025 | https://www.irs.gov/pub/irs-prior/f1040sd--2025.pdf, https://www.irs.gov/pub/irs-prior/i1040gi--2025.pdf |
| DRAFT Form 8995 | 2026, "Created 5/1/26" | https://www.irs.gov/pub/irs-dft/f8995--dft.pdf |
| DRAFT Form 8995-A | 2026, "Created 5/26/26" | https://www.irs.gov/pub/irs-dft/f8995a--dft.pdf |
| DRAFT Schedule A (Form 8995-A) | 2026, "Created 5/27/26" | https://www.irs.gov/pub/irs-dft/f8995aa--dft.pdf |
| DRAFT Instructions for Form 8995 | 2026 (footer Jun 17, 2026; listed as posted 09/10/2026) | https://www.irs.gov/pub/irs-dft/i8995--dft.pdf |
| DRAFT Form 1040, Schedule A (Form 1040) | 2026, "Created 8/19/26" and "Created 5/12/26" | https://www.irs.gov/pub/irs-dft/f1040--dft.pdf, https://www.irs.gov/pub/irs-dft/f1040sa--dft.pdf |
| IRC §199A as amended by P.L. 119-21 | Cornell LII (reflects P.L. 119-21 amendments) | https://www.law.cornell.edu/uscode/text/26/199A |
| P.L. 119-21 §70105 (H.R. 1, 119th Cong., enrolled) | govinfo enrolled bill text | https://www.govinfo.gov/content/pkg/BILLS-119hr1enr/html/BILLS-119hr1enr.htm |
| IRC §469(h) | Cornell LII | https://www.law.cornell.edu/uscode/text/26/469 |
| Treas. Reg. §1.199A-1, -3, -4, -5 | Cornell LII (T.D. 9847, as amended by T.D. 9899) | https://www.law.cornell.edu/cfr/text/26/1.199A-1 (and -3, -4, -5) |
| Rev. Proc. 2019-38 | as published | https://www.irs.gov/pub/irs-drop/rp-19-38.pdf |
| IRS QBI deduction FAQs | page last reviewed 12-May-2026 | https://www.irs.gov/newsroom/tax-cuts-and-jobs-act-provision-11011-section-199a-qualified-business-income-deduction-faqs |

Not found / limits of this research:

- uscode.house.gov returned HTTP 404 to the scripted request, so the statute was read from Cornell LII and cross-checked against the enrolled bill text on govinfo. The two agree on every amendment quoted in section 9.
- The IRS instructions for Forms 8995 and 8995-A contain **no worked numeric examples**. All golden-test examples in section 10 come from the Treasury Regulations.
- The 2025 Instructions for Form 8995-A print only Figure 1 of the QBI Flow Chart; "Figure 2 (continued)" appears only in the Instructions for Form 8995. Both figures are reproduced in section 7.
- The regulations have **not** been updated for P.L. 119-21: Treas. Reg. §1.199A-1(b)(2), (b)(4), (b)(9) still say "$50,000 (or $100,000 in the case of a joint return)". For 2026+ the statute controls.

## Year parameters

| Tax year | Threshold (single/HOH/other) | Threshold (MFS) | Threshold (MFJ) | Phase-in range (non-joint / joint) | Top of range (single / MFS / MFJ) | Source |
|---|---|---|---|---|---|---|
| 2018 (reg examples) | $157,500 | $157,500 | $315,000 | $50,000 / $100,000 | $207,500 / $207,500 / $415,000 | [REG] §1.199A-1(b)(4), (b)(12) |
| 2025 | $197,300 | $197,300 | $394,600 | $50,000 / $100,000 | $247,300 / $247,300 / $494,600 | [FORM] 8995, 8995-A, Sch A (2025) |
| 2026 | $201,750 | $201,775 | $403,500 | $75,000 / $150,000 | $276,750 / $276,775 / $553,500 | [DRAFT] 8995, 8995-A, Sch A (2026) |

Notes:

- The 2025 forms give one non-joint number ("$197,300 ($394,600 if married filing jointly)"). The 2026 drafts add a separate married-filing-separately number ($201,775).
- The phase-in range is a fixed statutory dollar amount and is **not** inflation-indexed. Only the threshold amount is indexed ([STATUTE] §199A(e)(2)(B)).
- Married filing separately uses the non-joint range ($50,000 for 2025; $75,000 for 2026). [STATUTE] §199A(b)(3)(B): "$75,000 ($150,000 in the case of a joint return)".

---

## 1. Form 8995 (2025) — Simplified Computation

### 1.1 Who may use Form 8995 vs. who must use Form 8995-A

[FORM] header: "Use this form if your taxable income, before your qualified business income deduction, is at or below $197,300 ($394,600 if married filing jointly), and you aren't a patron of an agricultural or horticultural cooperative."

[INSTR] Use Form 8995 only if all three are true:

1. The taxpayer has QBI, qualified REIT dividends, or qualified PTP income or loss.
2. 2025 TI is "less than or equal to $394,600 if married filing jointly, and $197,300 for all other returns".
3. The taxpayer is not a patron of a specified agricultural or horticultural cooperative.

Otherwise Form 8995-A is required. Test to implement:

```
use_8995A = (TI > threshold) OR is_coop_patron
```

TI exactly equal to the threshold uses Form 8995. A negative or zero TI uses Form 8995 (the deduction will be zero because line 13 floors at zero).

Consequences of being on Form 8995 (TI at or below threshold):

- No W-2 wage / UBIA limitation applies.
- SSTB income counts in full ([INSTR] "Exception 1 ... your SSTB is treated as a qualified trade or business").
- QBI from all businesses is simply netted in total. There is no per-business apportionment.

### 1.2 Line-by-line

| Line | Label (form) | Arithmetic |
|---|---|---|
| 1i–1v (a) | Trade, business, or aggregation name | Text. If aggregated, enter "Aggregation 1, 2, 3" and attach Schedule B (Form 8995-A) or similar. If relying on Rev. Proc. 2019-38, enter "Enterprise 1, 2, 3". |
| 1i–1v (b) | Taxpayer identification number | EIN, else SSN/ITIN. Blank for an aggregation. |
| 1i–1v (c) | Qualified business income or (loss) | Current-year net QBI per business (see section 7). Do **not** include losses still suspended, and do **not** include previously suspended losses now allowed (those go on line 3). |
| 2 | Total qualified business income or (loss) | Sum of line 1 column (c), all rows (more than five businesses: attach statement, include in total). May be negative. |
| 3 | Qualified business net (loss) carryforward from the prior year | Entered as a negative. = prior-year Form 8995 line 16 or prior-year Schedule C (Form 8995-A) line 6, **plus** the qualified portion of previously suspended losses allowed in the current year (section 7.6). |
| 4 | Total qualified business income | `max(0, line 2 + line 3)` |
| 5 | Qualified business income component | `line 4 × 0.20` |
| 6 | Qualified REIT dividends and PTP income or (loss) | Qualified REIT dividends (Form 1099-DIV box 5) + net qualified PTP income/(loss). May be negative. |
| 7 | Qualified REIT dividends and qualified PTP (loss) carryforward from the prior year | Entered as a negative. = prior-year Form 8995 line 17 or prior-year Form 8995-A line 40, plus the qualified portion of previously suspended PTP losses now allowed. |
| 8 | Total qualified REIT dividends and PTP income | `max(0, line 6 + line 7)` |
| 9 | REIT and PTP component | `line 8 × 0.20` |
| 10 | QBI deduction before the income limitation | `line 5 + line 9` |
| 11 | Taxable income before QBI deduction | See section 8. 2025 Form 1040: line 11a − line 12e − line 13b. |
| 12 | Net capital gain, increased by any qualified dividends | See section 8. |
| 13 | (no label) | `max(0, line 11 − line 12)` |
| 14 | Income limitation | `line 13 × 0.20` |
| 15 | Qualified business income deduction | `min(line 10, line 14)`. Goes to 2025 Form 1040 line 13a. |
| 16 | Total qualified business (loss) carryforward | `min(0, line 2 + line 3)`. Form text: "Combine lines 2 and 3. If greater than zero, enter -0-". Carries to next year's Form 8995 line 3 or Schedule C (Form 8995-A) line 2. |
| 17 | Total qualified REIT dividends and PTP (loss) carryforward | `min(0, line 6 + line 7)`. Carries to next year's Form 8995 line 7 or Form 8995-A line 29. |

Rules that are easy to get wrong:

- QBI losses and REIT/PTP losses are **separate baskets**. A negative line 6 + 7 does not reduce line 4, and a negative line 2 + 3 does not reduce line 8. See [REG] §1.199A-1(c)(2) and Example 4 in section 10.
- [INSTR] line 4: "If you have a qualified business net loss for the year, you don't qualify for the QBI deduction unless you have qualified REIT dividends or qualified PTP income."
- [INSTR] line 16: the carryforward "will offset QBI in later tax years regardless of whether the trade(s) or business(es) that generated the loss is still in existence."
- The carryforward is a §199A-only attribute. [INSTR]: "This carryforward doesn't affect the deductibility of the loss for purposes of any other provisions of the Code."
- The carryforward amounts on lines 16 and 17 do not depend on the income limitation. A taxpayer whose deduction is limited by line 14 does not get any carryforward of the unused component.

---

## 2. Form 8995-A (2025), Parts I–IV

### 2.1 Required order of completion

[FORM] Part I header: "Complete Schedules A, B, and/or C (Form 8995-A), as applicable, before starting Part I."

[FORM] Schedule A header: "Otherwise, complete Schedule D (Form 8995-A) before beginning Schedule A."

[REG] §1.199A-1(d)(2): the QBI component uses "computational rules, which are to be applied in the order they appear": (i) SSTB exclusion, (ii) aggregation, (iii) netting and carryover, (iv) W-2 wage / UBIA limitation and phase-in.

Implementation order:

1. Determine per-business QBI, W-2 wages, UBIA (section 7).
2. Schedule A: apply the SSTB applicable percentage to QBI, wages, UBIA (section 3).
3. Schedule B: combine aggregated businesses into one column (section 4). SSTBs cannot be aggregated.
4. Schedule C: net losses and the prior-year carryforward across businesses (section 5).
5. Part II (and Part III if in the phase-in range): per-business limitation.
6. Schedule D patron reduction feeds line 14.
7. Part IV: REIT/PTP component and overall income limitation.

### 2.2 Part I — Trade, Business, or Aggregation Information

| Line | Content |
|---|---|
| 1 A/B/C (a) | Trade, business, or aggregation name |
| 1 (b) | Check if specified service (SSTB) |
| 1 (c) | Check if aggregation |
| 1 (d) | Taxpayer identification number (blank for an aggregation) |
| 1 (e) | Check if patron |

Columns A, B, C are per-business (or per-aggregation). Four or more businesses: attach a statement with Parts I, II, III information for the extras; line 16 is completed only on the first page and totals all businesses.

[INSTR] If there is no QBI and only REIT/PTP items, skip Parts I–III and complete Part IV.

### 2.3 Part II — Determine Your Adjusted Qualified Business Income (per-business columns)

| Line | Label (form) | Arithmetic |
|---|---|---|
| 2 | Qualified business income from the trade, business, or aggregation | From Schedule C line 1 column (c) if Schedule C is required; else from Schedule A line 11 (SSTB in phase-in); else from Schedule B line 4 column (c) (aggregation); else the business's QBI. Never negative here once Schedule C has run. |
| 3 | Multiply line 2 by 20% | `line 2 × 0.20`. Form: "If your taxable income is $197,300 or less ($394,600 if married filing jointly), skip lines 4 through 12 and enter the amount from line 3 on line 13". That skip applies to a cooperative patron who is at or below the threshold. |
| 4 | Allocable share of W-2 wages | From Schedule A line 12 (SSTB) or Schedule B line 4 column (d) (aggregation), else the business's W-2 wages. Must be zero if line 2 is zero. |
| 5 | Multiply line 4 by 50% | `line 4 × 0.50` |
| 6 | Multiply line 4 by 25% | `line 4 × 0.25` |
| 7 | Allocable share of UBIA of all qualified property | From Schedule A line 13 (SSTB) or Schedule B line 4 column (e), else the business's UBIA. Must be zero if line 2 is zero. |
| 8 | Multiply line 7 by 2.5% | `line 7 × 0.025` |
| 9 | Add lines 6 and 8 | `line 6 + line 8` |
| 10 | Enter the greater of line 5 or line 9 | `max(line 5, line 9)` |
| 11 | W-2 wage and UBIA of qualified property limitation | `min(line 3, line 10)` |
| 12 | Phased-in reduction | `line 26` for this column, if Part III applies; otherwise blank |
| 13 | QBI deduction before patron reduction | `max(line 11, line 12)` (or `line 3` when TI ≤ threshold, per the line 3 skip) |
| 14 | Patron reduction | Schedule D (Form 8995-A) line 6 for this column, if any |
| 15 | Qualified business income component | `max(0, line 13 − line 14)`. [INSTR]: "If zero or less, enter zero." |
| 16 | Total qualified business income component | Sum of line 15 across **all** businesses (totals column) |

[INSTR] note for lines 4 and 7: "If the QBI on line 2, for the trade, business, or aggregation, is zero, then the amount reported on line 4, for that trade or business, must also be zero." The same sentence is repeated for line 7.

How `max(line 11, line 12)` works in each regime:

| Regime | Line 11 | Line 12 | Line 13 |
|---|---|---|---|
| TI ≤ threshold (patron on 8995-A) | skipped | skipped | line 3 |
| Phase-in range, line 10 ≥ line 3 | line 3 | blank (Part III skipped) | line 3 |
| Phase-in range, line 10 < line 3 | line 10 | line 26, which is ≥ line 10 | line 26 |
| TI > top of range | min(line 3, line 10) | blank | line 11 |

### 2.4 Part III — Phased-in Reduction (lines 17–26)

[FORM] gate: "Complete Part III only if your taxable income is more than $197,300 but not $247,300 ($394,600 and $494,600 if married filing jointly) and line 10 is less than line 3. Otherwise, skip Part III."

The gate is evaluated per business column (line 10 < line 3 for that column).

| Line | Label (form) | Arithmetic | Scope |
|---|---|---|---|
| 17 | Enter the amounts from line 3 | `line 3` | per business |
| 18 | Enter the amounts from line 10 | `line 10` | per business |
| 19 | Subtract line 18 from line 17 | `line 17 − line 18` (the statutory "excess amount") | per business |
| 20 | Taxable income before QBI deduction | TI (section 8) | taxpayer |
| 21 | Threshold | $197,300 ($394,600 MFJ) for 2025 | taxpayer |
| 22 | Subtract line 21 from line 20 | `line 20 − line 21` | taxpayer |
| 23 | Phase-in range | $50,000 ($100,000 MFJ) for 2025 | taxpayer |
| 24 | Phase-in percentage | `line 22 ÷ line 23`, as a percentage | taxpayer |
| 25 | Total phase-in reduction | `line 19 × line 24` | per business |
| 26 | QBI after phase-in reduction | `line 17 − line 25`; carry to line 12 of the same column | per business |

Closed form for a business in the phase-in range with line 10 < line 3:

```
component = 0.20*QBI − (0.20*QBI − max(0.50*W2, 0.25*W2 + 0.025*UBIA)) × (TI − threshold) / range
```

This matches [STATUTE] §199A(b)(3)(B)(ii)–(iii) and [REG] §1.199A-1(b)(9) ("Reduction amount").

Rounding: neither the form nor the instructions say how to round line 24. [INTERPRETATION] carry full precision in the engine and round only displayed dollar amounts.

### 2.5 SSTB handling on Form 8995-A

- TI ≤ threshold: SSTB treated like any other business (but then Form 8995 is used unless the taxpayer is a patron).
- Threshold < TI ≤ top of range: Schedule A reduces the SSTB's QBI, W-2 wages, and UBIA to the applicable percentage first. The reduced amounts then go through Schedule C and Parts II and III like any other business. The wage/UBIA phase-in in Part III applies **in addition to** the Schedule A reduction (Example 6 in section 10).
- TI > top of range: [INSTR] "no QBI, W-2 wages, or UBIA of qualified property from the specified service trade or business are taken into account in figuring your QBI deduction." An SSTB **loss** is likewise ignored above the range.

### 2.6 Part IV — Determine Your Qualified Business Income Deduction (lines 27–40)

| Line | Label (form) | Arithmetic |
|---|---|---|
| 27 | Total QBI component from all qualified trades, businesses, or aggregations | `line 16` |
| 28 | Qualified REIT dividends and PTP income or (loss) | REIT dividends + net qualified PTP income/(loss), including Schedule A line 24 for SSTB PTPs in the phase-in range. Negative allowed. |
| 29 | Qualified REIT dividends and PTP (loss) carryforward from prior years | Negative. Prior-year Form 8995-A line 40 or Form 8995 line 17, plus qualified previously suspended PTP losses now allowed. |
| 30 | Total qualified REIT dividends and PTP income | `max(0, line 28 + line 29)` |
| 31 | REIT and PTP component | `line 30 × 0.20` |
| 32 | QBI deduction before the income limitation | `line 27 + line 31` |
| 33 | Taxable income before QBI deduction | TI (section 8) |
| 34 | Net capital gain, increased by any qualified dividends | Section 8 |
| 35 | (no label) | `max(0, line 33 − line 34)` |
| 36 | Income limitation | `line 35 × 0.20` |
| 37 | QBI deduction before the DPAD under section 199A(g) | `min(line 32, line 36)` |
| 38 | DPAD under section 199A(g) allocated from an agricultural or horticultural cooperative | Amount passed through on Form 1099-PATR, capped: "Don't enter more than line 33 minus line 37" |
| 39 | Total qualified business income deduction | `line 37 + line 38`. Goes to 2025 Form 1040 line 13a. |
| 40 | Total qualified REIT dividends and PTP (loss) carryforward | `min(0, line 28 + line 29)`. Form: "Combine lines 28 and 29. If zero or greater, enter -0-." |

Points to note:

- The W-2 wage / UBIA limitation never applies to the REIT/PTP component. Only the SSTB rule does (PTP income from an SSTB).
- The qualified business net loss carryforward on Form 8995-A is **not** on the main form. It is Schedule C (Form 8995-A) line 6.
- Schedule C is required only when some business has a current-year loss or there is a prior-year carryforward. Otherwise per-business QBI goes straight to line 2.

---

## 3. Schedule A (Form 8995-A) — Specified Service Trades or Businesses (2025)

### 3.1 When it is completed

[FORM]: "Complete Schedule A only if your trade or business is a specified service trade or business (see instructions) and your taxable income is more than $197,300 but not $247,300 ($394,600 and $494,600 if married filing jointly)."

[FORM]: "If your taxable income is more than $247,300 ($494,600 if married filing jointly), your specified service trade or business doesn't qualify for the deduction."

Part I is for SSTBs other than PTPs. Part II is for SSTBs that are PTPs. One column (A, B, C) per SSTB; attach more schedules as needed.

### 3.2 Part I — Other Than Publicly Traded Partnerships

| Line | Label (form) | Arithmetic | Scope |
|---|---|---|---|
| 1a | Trade or business name | text | per SSTB |
| 1b | Taxpayer identification number | text | per SSTB |
| 2 | Qualified business income or (loss) from the trade or business | Unreduced QBI. May be negative. | per SSTB |
| 3 | Allocable share of W-2 wages | Unreduced | per SSTB |
| 4 | Allocable share of UBIA of all qualified property | Unreduced | per SSTB |
| 5 | Taxable income before QBI deduction | TI | taxpayer |
| 6 | Threshold | $197,300 ($394,600 MFJ) | taxpayer |
| 7 | Subtract line 6 from line 5 | `line 5 − line 6` | taxpayer |
| 8 | Phase-in range | $50,000 ($100,000 MFJ) | taxpayer |
| 9 | Divide line 7 by line 8 | `line 7 ÷ line 8` | taxpayer |
| 10 | Applicable percentage | `100% − line 9` | taxpayer |
| 11 | Applicable percentage of QBI or (loss) | `line 2 × line 10` → Schedule C (Form 8995-A) line 1 column (a), **or** Form 8995-A line 2 | per SSTB |
| 12 | Applicable percentage of W-2 wages | `line 3 × line 10` → Form 8995-A line 4 | per SSTB |
| 13 | Applicable percentage of the UBIA of qualified property | `line 4 × line 10` → Form 8995-A line 7 | per SSTB |

Applicable percentage, from [STATUTE] §199A(d)(3)(B): "100 percent reduced (not below zero) by the percentage equal to the ratio of" (TI in excess of the threshold) to the phase-in range amount.

```
applicable_pct = max(0, 1 − (TI − threshold) / range)
```

### 3.3 Part II — Publicly Traded Partnership

| Line | Label (form) | Arithmetic | Scope |
|---|---|---|---|
| 14 | Trade or business name | text | per PTP |
| 15 | Taxpayer identification number | text | per PTP |
| 16 | Qualified PTP income or (loss) | Unreduced, per SSTB PTP | per PTP |
| 17 | Total PTP SSTB income or (loss) | Sum of all line 16 amounts | total |
| 18 | Taxable income before QBI deduction | TI | taxpayer |
| 19 | Threshold | $197,300 ($394,600 MFJ) | taxpayer |
| 20 | Subtract line 19 from line 18 | `line 18 − line 19` | taxpayer |
| 21 | Phase-in range | $50,000 ($100,000 MFJ) | taxpayer |
| 22 | Divide line 20 by line 21 | `line 20 ÷ line 21` | taxpayer |
| 23 | Applicable percentage | `100% − line 22` | taxpayer |
| 24 | Applicable percentage of qualified PTP income or (loss) | `line 17 × line 23` → "Include this amount on Form 8995-A, line 28" | total |

### 3.4 How the reduced amounts carry to Form 8995-A

- Line 11 → Schedule C line 1(a) when any business has a loss or there is a carryforward; otherwise directly to Form 8995-A line 2.
- Line 12 → Form 8995-A line 4. Line 13 → Form 8995-A line 7.
- Line 24 is added to non-SSTB REIT/PTP amounts on Form 8995-A line 28.
- A loss on line 2 is also multiplied by the applicable percentage, so only the reduced SSTB loss enters loss netting. [REG] §1.199A-1(d)(2)(i) applies the applicable percentage "for all purposes ... including the application of the netting and carryover rules".

### 3.5 Suspended SSTB losses are not re-run through Schedule A

[INSTR]: "Any qualified loss or deduction from an SSTB allowed in calculating taxable income isn't included on the Schedule A (Form 8995-A) as the applicable percentage was previously determined and applied in the year the loss or deduction was incurred".

The SSTB status and applicable percentage of a suspended loss are fixed by the taxpayer's TI **in the year the loss was incurred** ([REG] §1.199A-3(b)(1)(iv)(C)(2)). See Example S-2 in section 10.

### 3.6 SSTB de minimis and related rules (what makes a business an SSTB)

[REG] §1.199A-5(c)(1): a business with gross receipts of $25 million or less is not an SSTB "if less than 10 percent of the gross receipts of the trade or business are attributable to the performance of services in a field described in paragraph (b)". Above $25 million the test is 5 percent.

[REG] §1.199A-5(c)(2): if a business provides property or services to an SSTB with 50 percent or more common ownership, "that portion" provided to the commonly owned SSTB "will be treated as a separate SSTB with respect to the related parties."

Discrepancy: the 2025 Instructions for Form 8995-A, "De minimis rule 2", say "less than 5% of the gross receipts are from the performance of services" and omit "in a specified service field". The regulation's wording (services in an SSTB field) is the rule to implement.

The de minimis test is all-or-nothing at the trade-or-business level: at or over the percentage, the entire trade or business is an SSTB ([REG] §1.199A-5(c)(1)(iii) Example 1).

---

## 4. Schedule B (Form 8995-A) — Aggregation of Business Operations (Rev. December 2022)

### 4.1 What the schedule requires

One Schedule B per aggregated group, numbered 1, 2, 3, and so on.

| Line | Content |
|---|---|
| Aggregation No. | Sequential number of the group |
| 1 | Description of the aggregated trade or business and "an explanation of the factors met that allow the aggregation in accordance with Regulations section 1.199A-4". Attach any RPE aggregation statement. |
| 2 | "Has this trade or business aggregation changed from the prior year?" If yes, explain (formation, acquisition, disposition, cessation). |
| 3 (a)–(e) | For each member business: (a) name, (b) TIN, (c) QBI/(loss), (d) W-2 wages, (e) UBIA |
| 4 | Totals of columns (c), (d), (e). "Enter the total amounts on Schedule C (Form 8995-A) or on Form 8995-A, Part II, for the corresponding aggregation, as appropriate." |

### 4.2 Eligibility ([REG] §1.199A-4(b)(1); summarized in the instructions)

All of these must hold:

1. The same person or group owns, directly or by attribution under §§267(b) or 707(b), 50 percent or more of each business.
2. That ownership exists for a majority of the tax year, including the last day.
3. All items are reported on returns with the same tax year.
4. None of the businesses is an SSTB.
5. At least two of three factors: same or customarily-together products/services; shared facilities or significant centralized business elements; operated in coordination with or reliance on each other.

Other rules:

- Aggregation is elective. [REG] §1.199A-4(a): "aggregation by taxpayers is not required."
- Consistency: once chosen, must be reported consistently in later years unless facts change materially. A taxpayer who did not aggregate cannot first aggregate on an amended return ([REG] §1.199A-4(c)(1)).
- An individual "may not subtract from the trades or businesses aggregated by an RPE but may aggregate additional trades or businesses with the RPE's aggregation" ([REG] §1.199A-4(b)(2)(i)).
- Failure to attach the disclosure lets the IRS disaggregate, and the taxpayer may not re-aggregate for the following three tax years ([REG] §1.199A-4(c)(2)(ii)).
- A rental real estate enterprise under Rev. Proc. 2019-38 is one trade or business and may itself be aggregated under §1.199A-4.

### 4.3 How an aggregation is computed on Form 8995-A

[INSTR] note: "You must combine the QBI, W-2 wages, and UBIA of qualified property for all aggregated trades or businesses, for purposes of applying the W-2 wage and UBIA of qualified property limitations."

- The aggregation occupies **one column** on Form 8995-A (name "Aggregation 1", box 1(c) checked, 1(d) blank).
- Line 2 = sum of members' QBI, **including members with losses**. Losses inside the group net dollar-for-dollar before anything else.
- Line 4 = sum of members' W-2 wages, **including the wages of loss members**. Line 7 = sum of members' UBIA.
- If the group's combined QBI is negative, the whole group is one loss business on Schedule C line 1(a), and its combined wages and UBIA drop out.

Ordering: [REG] §1.199A-1(d)(2)(ii) requires combining the group "prior to applying the netting and carryover rules ... and the W-2 wage and UBIA of qualified property limitations". Aggregation is therefore step 3 in section 2.1, after Schedule A and before Schedule C.

Why it matters: a loss member's W-2 wages are lost under Schedule C netting but kept inside an aggregation. Compare Examples 9 and 10 in section 10 ($140,000 vs. $280,000).

Below the threshold aggregation has no computational effect because the wage/UBIA limits do not apply.

---

## 5. Schedule C (Form 8995-A) — Loss Netting and Carryforward (Rev. December 2022)

### 5.1 When it is required

[INSTR]: required "If any of your trades, businesses, or aggregations have a qualified business loss for the current year or you have a qualified business net loss carryforward from prior years". It must be completed before Part I. This applies "even if the loss was unreported or the trade or business that generated the loss is no longer in existence."

### 5.2 Line-by-line

[INSTR] note on order: "first figure line 1, column (a); then skip to lines 2 through 5; and come back to line 1, columns (b) and (c)."

| Line | Label (form) | Arithmetic |
|---|---|---|
| 1 (a) | Qualified business income/(loss), per trade, business, or aggregation | Per-business QBI after Schedule A (SSTB) and Schedule B (aggregation). Positive or negative. |
| 2 | Qualified business net (loss) carryforward from prior years | Negative. = prior-year Schedule C line 6 or prior-year Form 8995 line 16, **plus** the QBI portion of previously suspended losses allowed in the current year. |
| 3 | Total of the trades, businesses, or aggregations losses | Sum of the **negative** amounts in line 1(a) plus line 2. Negative. |
| 4 | Total of the trades, businesses, or aggregations income | Sum of the **positive** amounts in line 1(a). |
| 5 | Losses netted with income of other trades, businesses, or aggregations | `min(abs(line 3), line 4)`, entered as a negative. "Allocate this amount to each of the trades, businesses, or aggregations on line 1, column (b)". |
| 1 (b) | Reduction for loss netting | For each business with positive line 1(a): `− line 5 amount × (that business's line 1(a) ÷ line 4)`. Loss businesses get no allocation. |
| 1 (c) | Adjusted qualified business income | `max(0, column (a) + column (b))`. Carries to Form 8995-A line 2 for that business. |
| 6 | Qualified business net (loss) carryforward | `min(0, line 3 + abs(line 5))`. Form: "Subtract line 5 from line 3. If zero or more, enter -0-". Carries to next year's Schedule C line 2 or Form 8995 line 3. |

### 5.3 Apportionment of negative QBI among positive businesses

[INSTR]: "The qualified business loss must be apportioned among all your trades or businesses with QBI in proportion to their QBI."

[INSTR] line 1(b): "Apportion the amount from line 5 among all your trades or businesses with QBI, but not loss, in proportion to their QBI."

[REG] §1.199A-1(d)(2)(iii)(A): offset is "in proportion to the relative amounts of net QBI in the trades or businesses ... with positive QBI."

```
total_loss  = sum(negative QBI) + prior_year_carryforward        // negative
total_pos   = sum(positive QBI)
netted      = min(abs(total_loss), total_pos)
for each business b with QBI_b > 0:
    adjusted_QBI_b = QBI_b − netted × QBI_b / total_pos
for each business b with QBI_b <= 0:
    adjusted_QBI_b = 0;  W2_b = 0;  UBIA_b = 0
carryforward_next_year = min(0, total_loss + netted)             // negative or zero
```

Current-year losses and the prior-year carryforward are pooled on line 3 and apportioned together. There is no ordering between them.

### 5.4 Prior-year carryforward

- [STATUTE] §199A(c)(2): a net negative amount "shall be treated as a loss from a qualified trade or business in the succeeding taxable year."
- [REG] §1.199A-1(d)(2)(iii)(B): the negative amount "is treated as negative QBI from a separate trade or business in the succeeding taxable years".
- The carryforward has no expiration in the statute, regulation, or instructions. It carries until absorbed.
- It carries on Schedule C line 2 (or Form 8995 line 3) regardless of which form was used in the prior year.
- [INTERPRETATION] The carryforward keeps no SSTB identity. An SSTB loss already reduced by the applicable percentage in the loss year enters the pool as an ordinary carryforward amount and is not reduced again.

### 5.5 When total QBI is negative

- Line 5 = line 4 (all positive QBI is absorbed). Every business's column (c) is zero. Form 8995-A line 16 is zero.
- Line 6 carries the remainder forward.
- [INSTR] note: "If you have an overall qualified business net loss carryforward for the year, you don't qualify for a QBI deduction in the current year unless you have qualified REIT dividends or qualified PTP income."
- W-2 wages and UBIA of loss businesses are gone for good. [REG] §1.199A-1(d)(2)(iii)(B): they "are not taken into account for purposes of this paragraph (d) and are not carried over to the subsequent year."

### 5.6 W-2 wages and UBIA of loss businesses when total QBI is positive

[INSTR] note to line 1(c): "If the adjusted QBI from the trade or business is zero or less after the reduction for loss netting, then the amount reported for W-2 wages and UBIA of qualified property must be zero for that trade or business".

The positive businesses keep their own full W-2 wages and UBIA. Only their QBI is reduced.

### 5.7 Order relative to the SSTB reduction: Schedule A first, then Schedule C

The instruction text that settles it is on the face of Schedule A, line 11:

> "Multiply line 2 by line 10. Enter this amount on Schedule C (Form 8995-A) or on Form 8995-A, line 2, for the corresponding trade or business, as appropriate"

The regulation agrees. [REG] §1.199A-1(d)(2)(i): only the applicable percentage of SSTB items is taken into account "for all purposes of determining the individual's section 199A deduction, including the application of the netting and carryover rules described in paragraph (d)(2)(iii)".

So: SSTB reduction (Schedule A) → aggregation (Schedule B) → netting (Schedule C) → wage/UBIA limit and phase-in (Parts II and III).

### 5.8 Loss netting on Form 8995 vs. Form 8995-A

On Form 8995 there is no apportionment because no per-business limitation exists. Lines 2–4 net everything in total. The carryforward result is the same number either way.

---

## 6. Schedule D (Form 8995-A) — Special Rules for Patrons of Agricultural or Horticultural Cooperatives (Rev. December 2022)

[FORM]: "Complete Schedule D only if you're a patron of an agricultural or horticultural cooperative." One column per trade, business, or aggregation.

| Line | Label (form) | Arithmetic |
|---|---|---|
| 1a | Trade, business, or aggregation name | text |
| 1b | Taxpayer identification number | text |
| 2 | QBI allocable to qualified payments received from cooperative | Portion of the business's QBI "properly allocable to qualified payments received from the cooperative" (patronage dividends and per-unit retain allocations) |
| 3 | Multiply line 2 by 9% | `line 2 × 0.09` |
| 4 | W-2 wages from trade or business allocable to the qualified payments | [INSTR]: "the portion of W-2 wages from Form 8995-A, line 4, that are allocable to the qualified payments" |
| 5 | Multiply line 4 by 50% | `line 4 × 0.50` |
| 6 | Patron reduction | `min(line 3, line 5)` → Form 8995-A line 14 for the same column |

Statutory basis: [STATUTE] §199A(b)(7) — the per-business amount "shall be reduced by the lesser of" 9 percent of QBI allocable to qualified payments or 50 percent of W-2 wages so allocable.

Consequences:

- A patron must file Form 8995-A at any income level.
- With zero W-2 wages allocable to the qualified payments, line 5 is zero and the patron reduction is zero.
- Form 8995-A line 15 floors at zero after the reduction.
- The separate §199A(g) DPAD passed through by the cooperative is Form 8995-A line 38 and is added after the income limitation, capped at line 33 − line 37.

Silent / unclear points:

- The Schedule A header says to complete Schedule D before Schedule A, but the Schedule D line 4 instruction refers to Form 8995-A line 4, which is computed later. The instructions do not resolve this. [INTERPRETATION] Use the W-2 wages that will appear on Form 8995-A line 4 (after any Schedule A or Schedule B adjustment) and allocate the share attributable to qualified payments.
- The instructions do not say whether line 2 uses QBI before or after Schedule C loss netting. [INTERPRETATION] Use the business's own QBI allocable to qualified payments; flag for CPA review when the patron business is also absorbing netted losses.

---

## 7. Determining Qualified Business Income

### 7.1 General definition

[STATUTE] §199A(c)(1): QBI is "the net amount of qualified items of income, gain, deduction, and loss with respect to any qualified trade or business of the taxpayer."

[STATUTE] §199A(c)(3)(A): qualified items are those "effectively connected with the conduct of a trade or business within the United States" and "included or allowed in determining taxable income for the taxable year."

QBI is computed per trade or business. It is determined at the owner level using items passed through by partnerships (other than PTPs), S corporations, estates, and trusts, plus sole proprietorships. [INSTR]: K-1 and Schedule C amounts "aren't automatically includible in your QBI."

### 7.2 Items that reduce QBI at the owner level (included as deductions)

[INSTR] (both forms): "This includes, but isn't limited to, unreimbursed partnership expenses, business interest expense, deductible part of self-employment tax, self-employment health insurance deduction, and contributions to qualified retirement plans."

| Item | Treatment | Authority |
|---|---|---|
| Deductible part of self-employment tax (§164(f)) | Reduces QBI | [REG] §1.199A-3(b)(1)(vi); [INSTR] |
| Self-employed health insurance deduction (§162(l)) | Reduces QBI | [REG] §1.199A-3(b)(1)(vi); [INSTR] |
| Self-employed SEP, SIMPLE, qualified plan deduction (§404) | Reduces QBI | [REG] §1.199A-3(b)(1)(vi); [INSTR] |
| Unreimbursed partnership expenses | Reduces QBI | [INSTR]; QBI Flow Chart box 2 |
| Business interest expense, including interest to buy the partnership interest or S corporation stock | Reduces QBI | [INSTR]; QBI Flow Chart box 2 |
| Ordinary gain/loss from Form 4797 | Included | [FAQ] A25 |
| §751 ordinary gain or loss on a partnership interest | Included | [REG] §1.199A-3(b)(1)(i) |
| §481 adjustments arising in years ending after 12/31/2017 | Included | [REG] §1.199A-3(b)(1)(iii) |
| Wages paid by the business (including to the owner-employee of an S corporation) | Reduce QBI regardless of the W-2 wage limit | [REG] §1.199A-3(b)(4), (b)(2)(ii)(H) |
| Charitable contributions | Do not reduce QBI | [FAQ] A40 |

Allocation rule for the three self-employed deductions. [REG] §1.199A-3(b)(1)(vi): they are attributable to a trade or business "to the extent that the individual's gross income from the trade or business is taken into account in calculating the allowable deduction, on a proportionate basis to the gross income received from the trade or business."

[INTERPRETATION] With several businesses, allocate each deduction among the businesses whose income supported it, pro rata to each business's gross income. A business with a loss generates no SE tax or SE-income-based deduction and gets no allocation.

### 7.3 S corporation shareholders: health insurance and retirement

- Reasonable compensation is not QBI to the shareholder, and the S corporation's wage deduction reduces entity QBI. [REG] §1.199A-3(b)(2)(ii)(H): "the S corporation's deduction for such reasonable compensation will reduce QBI".
- Health insurance premiums the S corporation pays for a more-than-2% shareholder have already reduced entity-level QBI ([FAQ] Q39 states this as its premise). The IRS FAQ says the shareholder's §162(l) deduction reduces QBI again. [FAQ] A39: "This may result in QBI being reduced at both the entity and the shareholder level."
- [INTERPRETATION] The FAQ is non-binding and says "Generally" and "may". The conservative implementation subtracts the shareholder's SEHI deduction from that S corporation's QBI. Expose this as a configurable position and document it.
- Retirement: the S corporation's employer contribution is an entity-level deduction that already reduces QBI on the K-1. The shareholder's elective deferral comes out of W-2 wages, which are not QBI. An S corporation shareholder has no self-employment income from the S corporation, so there is no separate §404 self-employed deduction and no deductible SE tax to subtract at the shareholder level. [INTERPRETATION] No shareholder-level retirement or SE tax adjustment for S corporation QBI.
- W-2 wages for the limitation include elective deferrals (Form W-2 box 12 codes D, E, F, G, S) under the modified box 1 and tracking wages methods ([INSTR]).

### 7.4 Items that are NOT QBI

[INSTR] list ("QBI doesn't include any of the following"):

- Items not properly includible in income.
- Income not effectively connected with a U.S. trade or business.
- Wage income (except "Statutory Employees" where Form W-2 box 13 is checked).
- Amounts received as reasonable compensation from an S corporation.
- Amounts received as guaranteed payments.
- Amounts received as payments by a partner for services other than in a capacity as a partner (§707(a)).
- Items treated as capital gains or losses under any provision of the Code.
- Dividends and dividend equivalents.
- Interest income not properly allocable to a trade or business.
- Commodities transactions or foreign currency gains or losses.
- Income, loss, or deductions from notional principal contracts.
- Annuities (unless received in connection with the trade or business).
- Qualified REIT dividends and qualified PTP income (they go in the REIT/PTP component instead).
- 2025 and later: qualified tip income deducted under §224. [STATUTE] §199A(c)(4)(D) excludes "any amount with respect to which a deduction is allowable to the taxpayer under section 224(a)". [INSTR] also: do not include in W-2 wages for the limitation "any amounts that were deducted under IRC 224."

Specific items:

- **§1231 gains and losses.** [INSTR]: "a section 1231 gain or loss is only includible in QBI if it isn't capital gain or loss." The character is determined at the individual level, so a K-1 §1231 amount cannot be classified in isolation (QBI Flow Chart box 3). [INTERPRETATION, from the general operation of §1231, which was not re-read for this research] A net §1231 gain is treated as long-term capital gain and is excluded; a net §1231 loss is ordinary and is included; gain recharacterized as ordinary by the §1231(c) five-year lookback is includible. The instructions are silent on how to allocate a net §1231 result back to individual businesses; allocate pro rata and flag.
- **Guaranteed payments.** Not QBI to the recipient partner, for services ([STATUTE] §199A(c)(4)(B)) or for use of capital ([REG] §1.199A-3(b)(1)(ii)). The partnership's deduction reduces QBI for all partners.
- **Reasonable compensation.** The exclusion applies to amounts actually paid as S corporation wages. [REG] §1.199A-3(b)(2)(ii)(H) refers to "Reasonable compensation received by a shareholder from an S corporation". The regulation does not impute reasonable compensation to sole proprietors or partners.
- **Interest income.** [REG] §1.199A-3(b)(2)(ii)(C): "interest income attributable to an investment of working capital, reserves, or similar accounts is not properly allocable to a trade or business."
- **Net operating losses.** [REG] §1.199A-3(b)(1)(v): an NOL deduction is generally not taken into account in QBI, but an excess business loss under §461(l) "is treated as a net operating loss carryover to the following taxable year and is taken into account for purposes of computing QBI in the subsequent taxable year in which it is deducted."
- **Employees.** Services as an employee are never a qualified trade or business. A former employee who keeps doing substantially the same work as a contractor is presumed to be an employee for three years ([INSTR]).

### 7.5 QBI Flow Chart (Instructions for Form 8995, Figures 1 and 2)

Apply to each item of income, gain, deduction, or loss:

1. Effectively connected with a U.S. trade or business? No → not QBI.
2. From a trade or business (including deductible SE tax, self-employed health insurance, qualified retirement plan contributions, unreimbursed partnership expenses, interest to acquire the partnership or S corporation interest)? No → not QBI.
3. If from a pass-through entity and character cannot be determined at the entity level (§1231 gains/losses, involuntary conversions, interest on debt-financed distributions), did the taxpayer determine it to be ordinary? No → not QBI.
4. Included in figuring taxable income this year? No → not QBI now. Chart text: items limited by basis, at-risk, passive loss, or excess business loss rules "aren't included in QBI until the year included in taxable income."
5. Capital gain/(loss) or dividend/dividend equivalent? Yes → not QBI.
6. Interest income other than interest allocable to a trade or business? Yes → not QBI.
7. Annuity not received in connection with the trade or business? Yes → not QBI.
8. Commodities transaction, foreign currency gain/(loss) under §954(c)(1)(C) or (D), or notional principal contract under §954(c)(1)(F)? Yes → not QBI.
9. Qualified PTP income/(loss)? Yes → not QBI, but include in the REIT/PTP component.
10. W-2 wage income (other than statutory employee)? Yes → not QBI.
11. Reasonable compensation from an S corporation, a guaranteed payment, a §707(a) payment for services, or an amount deductible as a qualified tip under §224(a)? Yes → not QBI.
12. Related to an SSTB? No → QBI.
13. TI at or below the threshold? Yes → QBI.
14. TI above the threshold and within the phase-in range? Yes → partially includible (use Form 8995-A and Schedule A). No → not QBI.

### 7.6 Previously disallowed (suspended) losses

Rules:

- Losses suspended by other Code provisions are not in QBI until allowed. [INSTR] names "sections 163(j), 179, 461(l), 465, 469, 704(d), and 1366(d)".
- **FIFO.** [REG] §1.199A-3(b)(1)(iv)(A): the losses "are used ... in order from the oldest to the most recent on a first-in, first-out (FIFO) basis and are treated as losses from a separate trade or business."
- **Pre-2018 losses excluded.** Same paragraph: losses "disallowed, suspended, limited, or carried over from taxable years ending before January 1, 2018 ... are not taken into account in a subsequent taxable year for purposes of computing QBI."
- **Where they go on the forms.** [INSTR]: the qualified portion allowed "is treated as a qualified net loss carryforward from a separate trade or business". It is entered on Form 8995 line 3 or Schedule C (Form 8995-A) line 2, not on line 1. For PTPs: Form 8995 line 7 or Form 8995-A line 29.
- **Partial allowance in the year incurred.** [REG] §1.199A-3(b)(1)(iv)(B): QBI portion of the allowed loss = allowed loss × (QBI portion of total loss ÷ total loss).
- **Attributes fixed in the loss year.** [REG] §1.199A-3(b)(1)(iv)(C): whether the loss is attributable to a trade or business, and for an SSTB the applicable percentage, "is determined in the year the loss is incurred."
- Status sticks. [INSTR]: "Losses and deductions retain their status as either qualified or non-qualified from year to year while suspended."

QBI Loss Tracking Worksheet (in both sets of instructions, "Keep for Your Records"; one copy per suspending Code section):

| Column | Meaning |
|---|---|
| A | Total suspended losses in the year of disallowance, by year row (1a pre-2018, 1b 2018, 1c 2019, and so on) |
| B | QBI fixed percentage for that year row = column I ÷ column A |
| C | Prior-year suspended losses allowed, entered in the row for the year allowed |
| D | Losses allowed under this Code section but then limited by another Code section (they move to that other section's worksheet) |
| E / I | Suspended losses allocable to Non-QBI / to QBI |
| F / J | Allowed losses allocated to Non-QBI / to QBI |
| G(i)… / K(i)… | Utilization by year |
| H / L | Remaining suspended losses, Non-QBI / QBI |
| Row 4 | "Total prior year suspended losses allowed that must be included in QBI" |

Worksheet algorithm:

```
layers = [pre-2018 (qbi_pct = 0), 2018, 2019, ...]   // oldest first, each with remaining amount and fixed qbi_pct
allowed = suspended loss released this year under this Code section
for layer in layers (oldest first):
    used = min(allowed, layer.remaining)
    qbi_loss_this_year     += used × layer.qbi_pct
    non_qbi_loss_this_year += used × (1 − layer.qbi_pct)
    layer.remaining −= used
    allowed −= used
// qbi_loss_this_year → Form 8995 line 3 / Schedule C (Form 8995-A) line 2
```

[INSTR]: "All prior year suspended losses allowed allocated to pre-2018 years are Non-QBI." Pre-2018 layers must be exhausted first, so they shelter later QBI layers from being used.

A loss released under one section and then caught by another (for example released from basis limitation, then suspended as passive) is not yet QBI. It moves to the second section's worksheet with its QBI/Non-QBI split preserved (column D and row 3).

### 7.7 W-2 wages and UBIA (inputs to the limitation)

- W-2 wages: three methods in the instructions (unmodified box method = smaller of total box 1 or total box 5; modified box 1 method; tracking wages method). Only wages "properly allocable to QBI" count. Wages on a Form W-2 filed more than 60 days late do not count.
- UBIA: basis on the placed-in-service date of tangible depreciable property held at year-end, used in producing QBI during the year, whose depreciable period has not ended. The depreciable period ends on the later of 10 years after placed in service or the last day of the last full year of the §168(c) recovery period. Bonus depreciation does not shorten it.
- UBIA factor: 2.5 percent, used only in the alternative limit `25% × W-2 wages + 2.5% × UBIA` ([STATUTE] §199A(b)(2)(B)(ii); Form 8995-A lines 6–9).
- Property acquired within 60 days of year-end and disposed of within 120 days without at least 45 days of use is generally not qualified property ([INSTR]).

### 7.8 Rental real estate — Rev. Proc. 2019-38 safe harbor (key requirements)

A "rental real estate enterprise" is treated as a single trade or business for §199A if all of these are met for the year (Rev. Proc. 2019-38, section 3.03):

1. Separate books and records for each enterprise.
2. Hours: for enterprises in existence less than four years, "250 or more hours of rental services are performed ... per year". For older enterprises, 250 hours in any three of the five consecutive tax years ending with the current year.
3. Contemporaneous records (hours, description, dates, who performed the services). Not required for tax years beginning before January 1, 2020.
4. A statement attached to a timely filed original return each year the safe harbor is relied on, describing the properties, acquisitions and dispositions, and representing that the requirements are met.

Further points:

- The interest must be held directly or through a disregarded entity.
- An enterprise is either one property or all similar properties. Residential and commercial cannot be combined in the same enterprise. Mixed-use property may be a single enterprise or split.
- Rental services include advertising, negotiating leases, collecting rent, daily operation and maintenance, management, and supervising employees and contractors. They may be performed by owners, employees, agents, or contractors.
- Excluded from rental services: arranging financing, procuring property, reviewing financial statements, capital improvements, and travel time.
- Excluded property: property used as a residence under §280A(d); property under a triple net lease; property rented to a commonly controlled trade or business; and the entire interest if any portion is treated as an SSTB under §1.199A-5(c)(2).
- The determination is annual. Failing the safe harbor does not prevent the rental from qualifying as a §162 trade or business on the facts.
- Self-rental to a commonly controlled trade or business is a trade or business for §199A by regulation ([REG] §1.199A-1(b)(14)), independent of the safe harbor.

---

## 8. The two income-limitation inputs

### 8.1 Taxable income before the QBI deduction (2025)

Used on Form 8995 line 11; Form 8995-A lines 20 and 33; Schedule A lines 5 and 18; and for the threshold test.

[INSTR] (both forms, 2025): "Form 1040 or 1040-SR filers: Form 1040 or 1040-SR, line 11a, minus lines 12e and 13b."

2025 Form 1040 lines involved (read from the 2025 form):

| Line | Label |
|---|---|
| 11a | "Subtract line 10 from line 9. This is your adjusted gross income" |
| 12e | "Standard deduction or itemized deductions (from Schedule A)" |
| 13a | "Qualified business income deduction from Form 8995 or Form 8995-A" |
| 13b | "Additional deductions from Schedule 1-A, line 38" |
| 14 | "Add lines 12e, 13a, and 13b" |
| 15 | "Subtract line 14 from line 11b. If zero or less, enter -0-. This is your taxable income" |

```
TI_before_QBI (2025) = line 11a − line 12e − line 13b
```

How the 2025 Schedule 1-A deductions enter: Schedule 1-A line 38 (no tax on tips, no tax on overtime, car loan interest, enhanced senior deduction) flows to Form 1040 line 13b and is **subtracted** in arriving at TI before QBI. These deductions therefore lower both the threshold test and the 20 percent income limitation.

Other filers (2025 instructions): Form 1040-NR "line 11a, minus lines 12, 13b, and 13c"; Form 1041 "line 17, minus lines 18, 19, and 21"; Form 990-T "Part I, line 7, minus line 8".

Implementation notes:

- The formula can produce a negative number. Form 8995 line 13 and Form 8995-A line 35 floor the difference at zero. For the threshold test a negative TI is simply below the threshold.
- [STATUTE] §199A(e)(1) for 2025 read: taxable income "computed ... without regard to any deduction allowable under this section." The 2026 change is in section 9.5.
- The QBI deduction is a below-the-line deduction available to itemizers and non-itemizers. It does not reduce AGI, net earnings from self-employment, or net investment income ([REG] §1.199A-1(e)(3)).

### 8.2 Net capital gain, increased by qualified dividends (2025)

Used on Form 8995 line 12 and Form 8995-A line 34.

[STATUTE] §199A(a)(2)(B): "the net capital gain (as defined in section 1(h))".

[REG] §1.199A-1(b)(3): "Net capital gain means net capital gain as defined in section 1222(11) plus any qualified dividend income (as defined in section 1(h)(11)(B)) for the taxable year."

[INSTR] Form 8995 line 12 / Form 8995-A line 34, Form 1040 filers: qualified dividends on line 3a, plus net capital gain, where:

- "If you're not required to file Schedule D (Form 1040), your net capital gain is the amount reported on Form 1040, 1040-SR, or 1040-NR, line 7a."
- "If you file Schedule D (Form 1040), your net capital gain is the smaller of Schedule D (Form 1040), line 15 or 16, unless line 15 or 16 is zero or less, in which case nothing is added to your qualified dividends."

```
if schedule_D_filed:
    ncg = min(SchD_line15, SchD_line16) if (SchD_line15 > 0 and SchD_line16 > 0) else 0
else:
    ncg = Form1040_line7a            // capital gain distributions reported directly
line_12_or_34 = Form1040_line3a + ncg
```

Schedule D (Form 1040) 2025: line 15 is "Net long-term capital gain or (loss)"; line 16 is "Combine lines 7 and 15" (net short-term plus net long-term).

This is the same quantity as line 4 of the 2025 Qualified Dividends and Capital Gain Tax Worksheet (line 2 = Form 1040 line 3a; line 3 = smaller of Schedule D line 15 or 16, or line 7a if no Schedule D; line 4 = line 2 + line 3). The worksheet's own line 1 is taxable income **after** the QBI deduction, so do not reuse worksheet line 5.

Points to note:

- Qualified dividends are subtracted even when there is a net capital **loss**. The loss does not offset the qualified dividends.
- Unrecaptured §1250 gain and 28% rate gain are part of Schedule D line 15 and therefore part of net capital gain here.
- Net short-term capital gain is not net capital gain. It stays in the base for the 20 percent limitation.
- Silent / possible difference: under §1(h)(2) and §1(h)(11)(D)(i), net capital gain and qualified dividend income are reduced by amounts the taxpayer elects to treat as investment income on Form 4952. The Form 8995 and 8995-A instructions do not mention Form 4952 and point straight to line 3a and Schedule D lines 15/16. [INTERPRETATION] Follow the instructions by default, and flag returns with a Form 4952 line 4g election for review.

---

## 9. 2026 changes (P.L. 119-21, "One Big Beautiful Bill Act", §70105 and §70111)

### 9.1 Do 2026 draft forms exist? Yes, partly.

Read from the IRS draft listing (https://www.irs.gov/draft-tax-forms, filtered to "8995") and the draft PDFs themselves:

| Product | Draft status as of 2026-11-23 |
|---|---|
| Form 8995 | 2026 draft exists ("Created 5/1/26", listed 05/29/2026) |
| Form 8995-A | 2026 draft exists ("Created 5/26/26", listed 05/29/2026) |
| Schedule A (Form 8995-A) | 2026 draft exists ("Created 5/27/26", listed 05/29/2026) |
| Instructions for Form 8995 | 2026 draft exists (listed 09/10/2026) |
| Instructions for Form 8995-A | **No 2026 draft.** The file at the draft URL is still the 2025 instructions dated Jan 26, 2026. |
| Schedules B, C, D (Form 8995-A) | Only the 2022 drafts of the Rev. December 2022 versions. No change. |

All drafts carry the IRS caution "DRAFT—NOT FOR FILING". Line numbers and instruction text may change.

### 9.2 Lines that changed in the 2026 drafts [DRAFT]

Form 8995 (2026 draft):

| 2026 line | Text | 2025 equivalent |
|---|---|---|
| Header | "at or below $201,750 ($201,775 if married filing separately; $403,500 if married filing jointly)" | $197,300 / $394,600 |
| 1–14 | Unchanged | 1–14 |
| 15 | "Qualified business income deduction before the minimum deduction for active qualified business income. Enter the smaller of line 10 or line 14" | old line 15, relabeled |
| 16 | "Minimum deduction for active qualified business income (see instructions)" | new |
| 17 | "Qualified business income deduction. Enter the greater of line 15 or line 16." | new (final deduction) |
| 18 | Total qualified business (loss) carryforward (combine lines 2 and 3) | old line 16 |
| 19 | Total qualified REIT dividends and PTP (loss) carryforward (combine lines 6 and 7) | old line 17 |
| 20 | Checkbox: filing by an Electing Small Business Trust | new |

Form 8995-A (2026 draft):

| 2026 line | Text | 2025 equivalent |
|---|---|---|
| Header, line 3, Part III gate, line 21 | $201,750 ($201,775 MFS; $403,500 MFJ); range top $276,750 ($276,775 MFS; $553,500 MFJ) | 2025 amounts |
| 23 | "Phase-in range. Enter $75,000 ($150,000 if married filing jointly)" | $50,000 ($100,000) |
| 2–22, 24–38 | Otherwise unchanged | same |
| 39 | "Qualified business income deduction before the minimum deduction for active qualified business income. Add lines 37 and 38" | old line 39, relabeled |
| 40 | "Minimum deduction for active qualified business income (see instructions)" | new |
| 41 | "Total qualified business income deduction. Enter the greater of line 39 or line 40." | new (final deduction) |
| 42 | Total qualified REIT dividends and PTP (loss) carryforward | old line 40 |
| 43 | Checkbox: filing by an ESBT | new |

Schedule A (Form 8995-A) (2026 draft): thresholds updated; lines 8 and 21 read "Phase-in range. Enter $75,000 ($150,000 if married filing jointly)". No structural change.

Form 1040 (2026 draft): line 12f is new ("Charitable contribution deduction for non-itemizers"); line 13a is now "Additional deductions from Schedule 1-A, line 44"; line 13b is now "Qualified business income deduction from Form 8995 or Form 8995-A"; line 14 is "Add lines 12e, 12f, 13a, and 13b". The QBI deduction and Schedule 1-A lines swapped positions relative to 2025.

### 9.3 Statutory text — phase-in rule as amended (verbatim quotes)

Amending language, P.L. 119-21 §70105(a)(1) [STATUTE, quote]:

> "Subparagraph (B) of section 199A(b)(3) is amended by striking `$50,000 ($100,000 in the case of a joint return)' each place it appears and inserting `$75,000 ($150,000 in the case of a joint return)'."

§70105(a)(2) makes the identical substitution in §199A(d)(3).

Resulting §199A(b)(3)(B)(i)(I) [STATUTE, quote]:

> "the taxable income of a taxpayer for any taxable year exceeds the threshold amount, but does not exceed the sum of the threshold amount plus $75,000 ($150,000 in the case of a joint return), and"

Resulting §199A(b)(3)(B)(ii) [STATUTE, quote]:

> "The amount determined under this subparagraph is the amount which bears the same ratio to the excess amount as— (I) the amount by which the taxpayer's taxable income for the taxable year exceeds the threshold amount, bears to (II) $75,000 ($150,000 in the case of a joint return)."

Resulting §199A(d)(3)(A), opening words [STATUTE, quote]:

> "If, for any taxable year, the taxable income of any taxpayer is less than the sum of the threshold amount plus $75,000 ($150,000 in the case of a joint return), then—"

Effective date, §70105(c) [STATUTE, quote]: "The amendments made by this section shall apply to taxable years beginning after December 31, 2025."

The mechanics are unchanged. Only the denominator and the top of the range change. The former sunset (old §199A(i): "This section shall not apply to taxable years beginning after December 31, 2025.") was replaced by the new subsection (i), so the deduction is permanent.

### 9.4 Statutory text — new §199A(i) (verbatim)

[STATUTE, quote] §199A(i), as enacted by P.L. 119-21 §70105(b)(1):

> "(i) Minimum Deduction for Active Qualified Business Income.—
> (1) In general.—In the case of an applicable taxpayer for any taxable year, the deduction allowed under subsection (a) for the taxable year shall be equal to the greater of—
> (A) the amount of such deduction determined without regard to this subsection, or
> (B) $400.
> (2) Applicable taxpayer.—For purposes of this subsection—
> (A) In general.—The term `applicable taxpayer' means, with respect to any taxable year, a taxpayer whose aggregate qualified business income with respect to all active qualified trades or businesses of the taxpayer for such taxable year is at least $1,000.
> (B) Active qualified trade or business.—The term `active qualified trade or business' means, with respect to any taxpayer for any taxable year, any qualified trade or business of the taxpayer in which the taxpayer materially participates (within the meaning of section 469(h)).
> (3) Inflation adjustment.—In the case of any taxable year beginning after 2026, the $400 amount in paragraph (1)(B) and the $1,000 amount in paragraph (2)(A) shall each be increased by an amount equal to—
> (A) such dollar amount, multiplied by
> (B) the cost-of-living adjustment determined under section 1(f)(3) for the calendar year in which the taxable year begins, determined by substituting `calendar year 2025' for `calendar year 2016' in subparagraph (A)(ii) thereof.
> If any increase under this paragraph is not a multiple of $5, such increase shall be rounded to the nearest multiple of $5."

Conforming amendment, §70105(b)(2) [STATUTE, quote]: "Section 199A(a) is amended by inserting `except as provided in subsection (i),' before `there'."

Resulting §199A(a), opening words [STATUTE, quote]: "In the case of a taxpayer other than a corporation, except as provided in subsection (i), there shall be allowed as a deduction for any taxable year an amount equal to the lesser of—"

§469(h)(1) [STATUTE, quote]: "A taxpayer shall be treated as materially participating in an activity only if the taxpayer is involved in the operations of the activity on a basis which is— (A) regular, (B) continuous, and (C) substantial."

§469(h)(2) [STATUTE, quote]: "Except as provided in regulations, no interest in a limited partnership as a limited partner shall be treated as an interest with respect to which a taxpayer materially participates."

§469(h)(5) [STATUTE, quote]: "In determining whether a taxpayer materially participates, the participation of the spouse of the taxpayer shall be taken into account."

### 9.5 Related 2026 change — taxable income computed without regard to §68

[STATUTE, quote] §199A(e)(1) as amended by P.L. 119-21 §70111(b)(1): "Except as otherwise provided in subsection (g)(2)(B), taxable income shall be computed without regard to section 68 and without regard to any deduction allowable under this section."

Effect: for tax years beginning after December 31, 2025, TI for all §199A purposes (threshold test, phase-in, 20 percent limitation) ignores the new §68 limitation on itemized deductions.

[DRAFT] 2026 Instructions for Form 8995, line 11:

- "Form 1040 or 1040-SR filers who file Schedule A: Form 1040 or 1040-SR, line 11a, minus the amounts on Schedule A (Form 1040) lines 4,7,10,15,16, and 17z, and Form 1040 or 1040-SR, line 13a."
- "Form 1040 or 1040-SR filers who do not file Schedule A: Form 1040 or 1040-SR, line 11a, minus lines 12e, 12f, and 13a."

So for 2026 itemizers the engine must subtract the **unlimited** itemized deductions (Schedule A lines 4 + 7 + 10 + 15 + 16 + 17z), not Form 1040 line 12e, which on the 2026 draft Schedule A line 18 may be reduced by the §68 worksheet.

Draft inconsistency to watch: the same draft instructions tell filers to enter the Form 8995 result on "Form 1040 ... line 13a", but the later 2026 draft Form 1040 (8/19/26) puts the QBI deduction on line 13b and Schedule 1-A on line 13a. The line 11 formula above is consistent with the newer Form 1040 numbering (13a = Schedule 1-A). Expect the final instructions to fix the destination line.

### 9.6 How the $400 minimum works

What the statute says (not interpretation):

- It applies only to an "applicable taxpayer": aggregate QBI from all active qualified trades or businesses of at least $1,000 for the year.
- For such a taxpayer the §199A(a) deduction "shall be equal to the greater of" the deduction determined without subsection (i), or $400.
- "Active" means the taxpayer materially participates within the meaning of §469(h).
- It applies to tax years beginning after December 31, 2025.

What the draft forms and draft instructions say [DRAFT]:

- Form 8995: line 17 = greater of line 15 (the deduction after the income limitation) or line 16 (minimum).
- Form 8995-A: line 41 = greater of line 39 (after the income limitation and after adding the §199A(g) DPAD) or line 40 (minimum).
- Draft Instructions for Form 8995, What's New: "There is a minimum qualified business income deduction of $400 for taxpayers whose aggregate qualified business income for such taxable year is at least $1,000 with respect to all qualified trades or businesses in which the taxpayer materially participates, within the meaning of section 469(h)."
- Draft line 17 instruction: "If the smaller of line 10 or 14 is less than $400, enter $400 if the aggregate qualified business income from lines 1i through 1v, column (c) with respect to all qualified trades or businesses in which you materially participated for the taxable year, within the meaning of section 469(h), is at least $1,000."
- Draft line 16 instruction: "Passive activity income does not qualify for the minimum deduction. For purposes of determining whether income is active qualified business income, apply rules similar to the rules under section 469."
- Draft general instructions: "Material participation under section 469 isn't required to qualify for the QBI deduction, unless a taxpayer is taking the minimum deduction for active qualified business income."

My reading [INTERPRETATION] — each item should be confirmed by a CPA and rechecked against final 2026 instructions:

1. **It is a floor on the total deduction, not an add-on.** The result is `max(regular_deduction, 400)`. A taxpayer whose regular deduction is $400 or more gets nothing extra. The regular deduction being compared includes the REIT/PTP component.
2. **The taxable-income cap does not limit the minimum.** The 20 percent of (TI − net capital gain) cap lives in §199A(a)(2), and §199A(a) now applies "except as provided in subsection (i)". The draft forms take the greater of the minimum and the already-income-limited amount. So an applicable taxpayer with, say, $5,000 of active QBI and a line 14 income limitation of $0 still gets $400.
3. **It cannot push taxable income below zero in a useful way.** Form 1040 line 15 floors taxable income at zero, and the QBI deduction is not part of an NOL computation ([INSTR]: "the QBI deduction can't create or increase the net operating loss"). The draft line 16 instruction says the minimum is "subject to the applicable limitations" without naming them. Until final instructions say otherwise, implement the $400 as allowed in full and let the taxable-income floor absorb any excess.
4. **The $1,000 test uses QBI, not gross receipts or net profit.** QBI is after the deductible SE tax, self-employed health insurance, and self-employed retirement deductions (section 7.2). A Schedule C with $1,050 of net profit can fall below $1,000 of QBI.
5. **"Aggregate" means the net sum across all active qualified businesses.** Losses from active businesses reduce the aggregate. Income from businesses without material participation is excluded from the sum, and so are its losses.
6. **Prior-year QBI loss carryforward.** The draft line 17 instruction measures the $1,000 using line 1 column (c) amounts, which are current-year per-business QBI before the line 3 carryforward. On that reading a taxpayer whose line 4 is zero because of a large carryforward can still be an applicable taxpayer and get $400. The statute does not address this directly ("qualified business income with respect to all active qualified trades or businesses ... for such taxable year"). Follow the draft, and flag it.
7. **SSTBs.** The term used is "qualified trade or business". An SSTB is a qualified trade or business only by virtue of §199A(d)(3), that is, when TI is below the top of the phase-in range. Above the range, SSTB income does not count toward the $1,000. Inside the range, [INTERPRETATION] only the applicable percentage of SSTB QBI counts, because §199A(d)(3)(A)(ii) limits the QBI taken into account "for purposes of applying this section". No guidance confirms this.
8. **Material participation.** The statute cross-references §469(h) only. The seven tests in Temp. Reg. §1.469-5T (for example, more than 500 hours) are the regulations under §469(h) and are the natural standard. That regulation was not fetched for this research; confirm the test list before implementing. Spouse participation counts (§469(h)(5)). A limited partner generally does not materially participate (§469(h)(2)).
9. **Rental real estate is an open question.** Under §469(c)(2) a rental activity is passive regardless of material participation, except for real estate professionals. The statute's test is material participation under §469(h), which a hands-on landlord could meet. The draft instruction's sentence "Passive activity income does not qualify for the minimum deduction" reads more narrowly than the statute. Make this a configurable flag, default to the draft instruction's narrower reading (rental income of a non-real-estate-professional does not count), and revisit when final instructions or regulations issue.
10. **One minimum per return.** The statute gives a single $400 per "taxpayer" with no doubling for joint returns, unlike the phase-in amounts. On a joint return, combine both spouses' active QBI for the $1,000 test.
11. **Carryforwards are unaffected.** Receiving the $400 minimum does not consume or change the QBI loss carryforward (draft Form 8995 line 18 is still lines 2 + 3) or the REIT/PTP loss carryforward.
12. **Cooperative patrons / DPAD.** The draft Form 8995-A compares the minimum with line 39, which includes the §199A(g) DPAD. Follow the form.
13. **Trusts and estates.** They are non-corporate taxpayers and can be applicable taxpayers in principle. How a trust materially participates is unsettled law. Flag rather than automate.

Suggested 2026 logic:

```
regular = min(QBI_component + REIT_PTP_component, 0.20 × max(0, TI − net_cap_gain))   // 8995 line 15
          (+ DPAD on 8995-A, line 39)
active_qbi = sum(current-year QBI of qualified trades/businesses with material participation)
applicable = active_qbi >= 1000        // 2026 amount
deduction  = max(regular, 400) if applicable else regular
```

### 9.7 What is indexed

| Amount | Indexed? | Detail |
|---|---|---|
| Threshold amount | Yes | Base $157,500, base year 2017, rounded under §1(f)(7) ([STATUTE] §199A(e)(2)(B)). 2026 drafts: $201,750 / $201,775 MFS / $403,500 MFJ. |
| Phase-in range ($75,000 / $150,000) | **No** | Fixed dollar amounts in §199A(b)(3)(B) and (d)(3). |
| $400 minimum deduction | Yes, for tax years beginning after 2026 | Base year 2025; the increase is rounded to the nearest multiple of $5. 2026 value is exactly $400. |
| $1,000 active QBI floor | Yes, for tax years beginning after 2026 | Same rule. 2026 value is exactly $1,000. |
| 20%, 50%, 25%, 2.5%, 9% rates | No | Statutory percentages. |
| SSTB de minimis $25 million | No | Regulation amount. |

### 9.8 Whether any IRS draft shows the mechanics

- The 2026 draft Forms 8995 and 8995-A show the mechanics as a "greater of" comparison after the income limitation (section 9.2).
- The 2026 draft Instructions for Form 8995 give the $1,000 test and the material participation requirement but no worksheet, no example, and no detail on SSTBs, rentals, or carryforwards.
- No 2026 draft Instructions for Form 8995-A exist yet, so there is no IRS text for line 40 of Form 8995-A.
- The Treasury Regulations do not yet address §199A(i) or the $75,000 / $150,000 range.

---

## 10. Worked numeric examples (golden tests)

All regulation examples use 2018 parameters: threshold $157,500 (single) / $315,000 (joint); phase-in range $50,000 / $100,000. Keep the regulation's numbers as-is and run the engine with 2018 parameters. Shared assumptions from [REG] §1.199A-1(d)(4): businesses are §162 trades or businesses, not SSTBs unless stated, U.S.-connected, with no capital gains or losses, and "Total taxable income does not include the section 199A deduction."

### G-1. Below threshold, income limitation binds — [REG] §1.199A-1(c)(3)(i), Example 1

Inputs: single, 2018. Sole proprietorship QBI $100,000. No capital gains. TI $81,000.

Form 8995 mapping: line 2 = 100,000; line 5 = 20,000; line 10 = 20,000; line 11 = 81,000; line 12 = 0; line 14 = 16,200.

**Expected deduction: $16,200.**

### G-2. Below threshold with net capital gain — [REG] §1.199A-1(c)(3)(ii), Example 2

Inputs: same as G-1 except net capital gain $7,000 and TI $74,000.

Line 13 = 74,000 − 7,000 = 67,000; line 14 = 13,400; line 10 = 20,000.

**Expected deduction: $13,400.**

### G-3. Below threshold with REIT/PTP income — [REG] §1.199A-1(c)(3)(iv), Example 4

Inputs: joint, 2018. S corporation QBI $100,000 (after $150,000 wages paid to the shareholder, which are not QBI). Qualified REIT dividends $1,000 and qualified PTP income $500. TI $271,500 (below $315,000).

Line 5 = 20,000; line 9 = 300; line 10 = 20,300; line 14 = 54,300.

**Expected deduction: $20,300.**

### G-4. Above the range, W-2 wage limit binds — [REG] §1.199A-1(d)(4)(iii), Example 3

Inputs: single, 2018. 30% partner. Share of QBI $900,000; share of W-2 wages $300,000; share of UBIA $30,000. TI $880,000.

Form 8995-A mapping: line 3 = 180,000; line 5 = 150,000; line 6 = 75,000; line 8 = 750; line 9 = 75,750; line 10 = 150,000; line 11 = 150,000; line 36 = 176,000.

**Expected deduction: $150,000.**

### G-5. UBIA-only limit — [REG] §1.199A-1(d)(4)(ii), Example 2

Inputs: single, 2020 in the example (far above the range in any year). QBI $4,000,000; W-2 wages $0; UBIA $10,000,000. TI $3,980,000.

Line 3 = 800,000; line 5 = 0; line 8 = 250,000; line 10 = 250,000; line 11 = 250,000; line 36 = 796,000.

**Expected deduction: $250,000.**

### G-6. Above the range, income limit binds, PTP loss carried forward — [REG] §1.199A-1(d)(4)(iv), Example 4

Inputs: single, 2018. S corporation share: QBI $3,000,000; W-2 wages $1,000,000; UBIA $100,000. Qualified PTP loss ($10,000). TI $1,880,000.

Line 3 = 600,000; line 5 = 500,000; line 9 = 250,000 + 2,500 = 252,500; line 10 = 500,000; line 11 = 500,000. Line 28 = (10,000); line 30 = 0; line 31 = 0; line 32 = 500,000; line 36 = 376,000.

**Expected deduction: $376,000. REIT/PTP loss carryforward (line 40): ($10,000).**

Regulation text: "F does not net the ($10,000) loss from the PTP against QBI."

### G-7. Wage-limit phase-in — [REG] §1.199A-1(d)(4)(v), Example 5 (required: wage-limit phase-in example)

Inputs: joint, 2018. S corporation share: QBI $300,000; W-2 wages $40,000; no qualified property. TI $375,000. Threshold $315,000; range $100,000; top $415,000.

Form 8995-A mapping:

| Line | Value |
|---|---|
| 2 | 300,000 |
| 3 | 60,000 |
| 4 | 40,000 |
| 5 | 20,000 |
| 6 | 10,000 |
| 7, 8 | 0 |
| 9 | 10,000 |
| 10 | 20,000 |
| 11 | 20,000 |
| 17 | 60,000 |
| 18 | 20,000 |
| 19 | 40,000 (excess amount) |
| 20 | 375,000 |
| 21 | 315,000 |
| 22 | 60,000 |
| 23 | 100,000 |
| 24 | 60% |
| 25 | 24,000 (reduction amount) |
| 26 → 12 | 36,000 |
| 13, 15, 16, 27 | 36,000 |
| 36 | 75,000 |
| 37 | 36,000 |

**Expected deduction: $36,000.**

Regulation text: "the QBI component of B and C's section 199A deduction is equal to $36,000".

### G-8. SSTB within the phase-in range — [REG] §1.199A-1(d)(4)(vi), Example 6 (required: SSTB phase-in example)

Inputs: same as G-7, except the S corporation is an SSTB.

Schedule A (Form 8995-A) mapping:

| Line | Value |
|---|---|
| 2 | 300,000 |
| 3 | 40,000 |
| 5 | 375,000 |
| 6 | 315,000 |
| 7 | 60,000 |
| 8 | 100,000 |
| 9 | 60% |
| 10 | 40% (applicable percentage) |
| 11 | 120,000 |
| 12 | 16,000 |

Form 8995-A mapping:

| Line | Value |
|---|---|
| 2 | 120,000 |
| 3 | 24,000 |
| 4 | 16,000 |
| 5, 10 | 8,000 |
| 11 | 8,000 |
| 19 | 16,000 |
| 24 | 60% |
| 25 | 9,600 |
| 26 → 12 | 14,400 |
| 37 | 14,400 (line 36 = 75,000) |

**Expected deduction: $14,400.**

This example confirms the double reduction: Schedule A first, then the Part III phase-in on the reduced numbers.

### G-9. Multiple businesses, no aggregation — [REG] §1.199A-1(d)(4)(vii), Example 7

Inputs: single, 2018. No qualified property. Business X: QBI $1,000,000, wages $500,000. Business Y: QBI $1,000,000, wages $0. Business Z: QBI $2,000, wages $500,000. TI $2,722,000.

Per business: X = min(200,000; 250,000) = 200,000. Y = min(200,000; 0) = 0. Z = min(400; 250,000) = 400. Line 16 = 200,400. Line 36 = 544,400.

**Expected deduction: $200,400.**

### G-10. Aggregation — [REG] §1.199A-1(d)(4)(viii), Example 8 (required: aggregation example)

Inputs: same as G-9, except X, Y, Z are aggregated under §1.199A-4.

One column: QBI 2,002,000; wages 1,000,000. Line 3 = 400,400; line 5 = 500,000; line 11 = 400,400. Line 36 = 544,400.

**Expected deduction: $400,400.**

### G-11. Loss netting, no aggregation — [REG] §1.199A-1(d)(4)(ix), Example 9 (required: loss-netting example)

Inputs: single, 2018. X: QBI $1,000,000, wages $500,000. Y: QBI $1,000,000, wages $0. Z: QBI ($600,000), wages $500,000. TI $2,120,000.

Schedule C (Form 8995-A) mapping:

| Line | Value |
|---|---|
| 1(a) | X 1,000,000; Y 1,000,000; Z (600,000) |
| 2 | 0 |
| 3 | (600,000) |
| 4 | 2,000,000 |
| 5 | (600,000) |
| 1(b) | X (300,000); Y (300,000) |
| 1(c) | X 700,000; Y 700,000; Z 0 |
| 6 | 0 |

Form 8995-A: X: line 3 = 140,000; line 5 = 250,000; line 11 = 140,000. Y: line 3 = 140,000; line 10 = 0; line 11 = 0. Z: QBI 0, wages treated as 0. Line 16 = 140,000. Line 36 = 424,000.

**Expected deduction: $140,000. QBI loss carryforward: $0.**

Regulation text: "There is no carryover of any loss into the following taxable year for purposes of section 199A."

### G-12. Loss netting with aggregation — [REG] §1.199A-1(d)(4)(x), Example 10

Inputs: same as G-11, except X, Y, Z are aggregated.

One column: QBI 1,400,000; wages 1,000,000 (Z's wages are kept inside the aggregation). Line 3 = 280,000; line 5 = 500,000; line 11 = 280,000. Line 36 = 424,000.

**Expected deduction: $280,000.** Compare G-11 ($140,000).

### G-13. Negative total QBI, carryforward, then netting in the next year — [REG] §1.199A-1(d)(4)(xi), Example 11

Year 1 (2018). X: QBI $1,000,000, wages $500,000. Y: QBI $1,000,000, wages $0. Z: QBI ($2,150,000), wages $500,000.

Schedule C: line 3 = (2,150,000); line 4 = 2,000,000; line 5 = (2,000,000); line 6 = (150,000).

**Expected 2018: deduction $0; QBI loss carryforward ($150,000).** Regulation text: "None of the W-2 wages carry forward."

Year 2 (2019). X: QBI $200,000, wages $100,000. Y: QBI $150,000, wages $0. Z: QBI ($120,000), wages $500. TI $960,000.

Schedule C: line 1(a) = X 200,000; Y 150,000; Z (120,000). Line 2 = (150,000). Line 3 = (270,000). Line 4 = 350,000. Line 5 = (270,000). Line 6 = 0.

The regulation rounds the apportionment percentages to two decimals (57.14% and 42.86%):

| | Regulation's numbers | Exact arithmetic |
|---|---|---|
| X share of Z loss | 68,568 | 68,571.43 |
| X share of carryforward | 85,710 | 85,714.29 |
| X adjusted QBI | 45,722 | 45,714.29 |
| Y share of Z loss | 51,432 | 51,428.57 |
| Y share of carryforward | 64,290 | 64,285.71 |
| Y adjusted QBI | 34,278 | 34,285.71 |
| X: 20% of QBI | 9,144 | 9,142.86 |
| X: 50% of wages | 50,000 | 50,000 |
| Y: 20% of QBI | 6,856 | 6,857.14 |
| Y: 50% of wages | 0 | 0 |

Line 16 = 9,144 + 0. Line 36 = 192,000.

**Expected 2019 (regulation): deduction $9,144; carryforward $0.**

Test note: exact proportional allocation gives $9,142.86 (about $9,143). The $1 to $2 difference is purely the regulation's rounding of the percentages. Either assert within a small tolerance (for example ±$2) or add a test mode that rounds allocation percentages to four decimal places. Do not change the engine's exact arithmetic to match.

### G-14. Aggregated group with carryforward — [REG] §1.199A-1(d)(4)(xii), Example 12

Year 1 (2018): aggregated QBI = ($150,000). **Deduction $0; carryforward ($150,000).**

Year 2 (2019): aggregated QBI $230,000; aggregated wages $100,500. TI $960,000.

Schedule C: line 1(a) = 230,000; line 2 = (150,000); line 5 = (150,000); line 1(c) = 80,000; line 6 = 0. Form 8995-A: line 3 = 16,000; line 5 = 50,250; line 11 = 16,000; line 36 = 192,000.

**Expected 2019 deduction: $16,000.** Compare G-13 ($9,144).

### S-1. Partially allowed loss — [REG] §1.199A-3(b)(1)(iv)(D)(1), Example 1

Inputs: single, 2018. Allocable partnership loss $100,000, of which $80,000 is negative QBI. $60,000 allowed under §465.

QBI share of the loss = 80%. Negative QBI included in 2018 = 80% × 60,000 = **($48,000)**. Suspended negative QBI tracked for later years = **($32,000)**, treated as from a separate trade or business when allowed.

### S-2. Suspended SSTB loss in the phase-in range — [REG] §1.199A-3(b)(1)(iv)(D)(2), Example 2

Inputs: single, 2018. TI $177,500 (threshold $157,500, range $50,000). SSTB loss $100,000, all negative QBI, entirely suspended under §465.

Applicable percentage = 100% − (20,000 ÷ 50,000) = 60%. Negative QBI in 2018 = $0. Suspended **qualified** loss to track = 60% × 100,000 = **($60,000)**.

Regulation text: the $60,000 applies "regardless of the amount of taxable income and how rules under § 1.199A-5 apply in the year the loss is taken into account".

### Summary table of golden tests

| ID | Source | Filing status | TI | Expected deduction | Expected carryforward |
|---|---|---|---|---|---|
| G-1 | §1.199A-1(c)(3)(i) Ex. 1 | Single | 81,000 | 16,200 | 0 |
| G-2 | §1.199A-1(c)(3)(ii) Ex. 2 | Single | 74,000 | 13,400 | 0 |
| G-3 | §1.199A-1(c)(3)(iv) Ex. 4 | Joint | 271,500 | 20,300 | 0 |
| G-4 | §1.199A-1(d)(4)(iii) Ex. 3 | Single | 880,000 | 150,000 | 0 |
| G-5 | §1.199A-1(d)(4)(ii) Ex. 2 | Single | 3,980,000 | 250,000 | 0 |
| G-6 | §1.199A-1(d)(4)(iv) Ex. 4 | Single | 1,880,000 | 376,000 | REIT/PTP (10,000) |
| G-7 | §1.199A-1(d)(4)(v) Ex. 5 | Joint | 375,000 | 36,000 | 0 |
| G-8 | §1.199A-1(d)(4)(vi) Ex. 6 | Joint | 375,000 | 14,400 | 0 |
| G-9 | §1.199A-1(d)(4)(vii) Ex. 7 | Single | 2,722,000 | 200,400 | 0 |
| G-10 | §1.199A-1(d)(4)(viii) Ex. 8 | Single | 2,722,000 | 400,400 | 0 |
| G-11 | §1.199A-1(d)(4)(ix) Ex. 9 | Single | 2,120,000 | 140,000 | 0 |
| G-12 | §1.199A-1(d)(4)(x) Ex. 10 | Single | 2,120,000 | 280,000 | 0 |
| G-13 yr 1 | §1.199A-1(d)(4)(xi) Ex. 11 | Single | not stated | 0 | QBI (150,000) |
| G-13 yr 2 | §1.199A-1(d)(4)(xi) Ex. 11 | Single | 960,000 | 9,144 (exact: 9,142.86) | 0 |
| G-14 yr 2 | §1.199A-1(d)(4)(xii) Ex. 12 | Single | 960,000 | 16,000 | 0 |

No official example exists yet for the 2026 minimum deduction or the $75,000 / $150,000 range. Any 2026 test cases will be self-constructed from the statute and should be labeled as such.

---

## Appendix — where the instructions and regulations differ or are silent

| Topic | Status |
|---|---|
| Rounding of line 24 (phase-in percentage), Schedule A line 9, and loss apportionment shares | Silent. Regulation Example 11 rounds shares to two decimals; forms do not require it. |
| SSTB de minimis for businesses over $25 million | Instructions omit "in a specified service field"; regulation §1.199A-5(c)(1)(ii) controls. |
| Net capital gain and Form 4952 election | Instructions silent; statute references §1(h), which reduces net capital gain for the election. |
| Schedule D (8995-A) line 2 and line 4 before/after netting and Schedule A | Silent; form ordering is circular. |
| Allocating a net §1231 result among businesses | Silent. |
| S corporation shareholder SEHI double reduction | Only the non-binding FAQ A39 ("may result in QBI being reduced at both the entity and the shareholder level"). |
| Phase-in range in the regulations | Regulations still say $50,000 / $100,000; statute says $75,000 / $150,000 for years beginning after 2025. |
| §199A(i) minimum deduction details (SSTB, rental, carryforward, joint return, trusts) | Statute brief; draft 8995 instructions partial; no 8995-A draft instructions; no regulations. |
| QBI Flow Chart Figure 2 | Missing from the 2025 Form 8995-A instructions; present in the Form 8995 instructions. |
| 2026 destination line for the deduction on Form 1040 | Draft 8995 instructions say line 13a; newer draft Form 1040 uses line 13b. |
