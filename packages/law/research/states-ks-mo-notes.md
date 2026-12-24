# Kansas & Missouri individual income tax + PTET — computation notes (TY 2025 / 2026)

Researched 2026-11-23 from primary sources only (KDOR 2025 IP-25 booklet, K-120S booklet, K-40ES/K-120ES 2026, SALT FAQ, Notices 25-06 and 26-11, K.S.A. on ksrevisor.gov; Missouri 2025 MO-1040 booklet incl. MO-A/MO-NRI/MO-CR, MO-PTE + instructions, MO-1040ES 2026, DOR FAQs, RSMo on revisor.mo.gov). Values, sources and verbatim quotes are in `states-ks-mo.json`. **Line numbers are 2025 form lines; 2026 returns are not yet published.** `[CPA]` marks ambiguity or uncertainty.

## 1. Kansas — full-year resident (Form K-40, Schedule S, Schedule A)

1. **Line 1** federal AGI (filing status must match federal).
2. **Line 2** net modifications from Schedule S Part A. Additions (A1–A8): non-Kansas muni interest; **A8 partnership/S-corp additions, incl. state income taxes (any state's income tax or PTE tax) deducted in arriving at federal income**. Subtractions (A10–A25): **A10 all Social Security in federal AGI**; A12 U.S. obligation interest; A13 state refund; A14 exempt retirement (federal/military/TSP, railroad, KPERS and listed Kansas public plans — private pensions/IRAs/401(k) stay taxable); A16 529 contributions ($3,000 / $6,000 MFJ per beneficiary); A25 other incl. pass-through subtractions.
3. **Line 3** Kansas AGI (KAGI).
4. **Line 4** larger of standard deduction ($3,605 S / $8,240 MFJ / $4,120 MFS / $6,180 HOH; +$850 S/HOH or +$700 married per age-65/blind condition) or Kansas itemized deductions (Schedule A: medical over 7.5% of federal AGI, real + personal property tax with **no SALT cap**, mortgage interest, charity; no income-tax deduction). May itemize even if not itemizing federally.
5. **Line 5** exemptions: $9,160 ($18,320 MFJ) + $2,320 per dependent + $2,320 HOH + $2,320 per child born in the year / stillbirth / 100%-disabled veteran.
6. **Line 7** taxable income = line 3 − line 4 − line 5 (not below 0).
7. **Line 8** tax: 5.2% to $23,000 ($46,000 MFJ), 5.58% above. Tax Table if ≤ $100,000 ($50 bands, midpoint values), worksheet above (5.58% × TI − $87, or − $175 MFJ).
8. **Line 11** 13% of federal Form 4972 lump-sum tax (residents). **Line 12** total income tax.
9. **Line 13** credit for tax paid to other states (per-state worksheet): lesser of tax actually paid to the other state incl. its localities, or line 12 × (other-state income in KAGI ÷ KAGI). Entity-paid tax of an S corp/partnership counts (K.S.A. 79-32,111(c)).
10. **Line 14** 50% of federal child-care credit; **line 15** other credits; **line 17** EITC 17% of federal (excess refundable on line 22).
11. **Line 18** tax balance. Payments: **19** withholding, **20** estimates, **25 credit for PTE tax paid on K-120S (Form K-9, refundable)**. Line 28 balance due / line 33 overpayment.
12. Estimates: required if balance ≥ $500 and payments < lesser of 90% current / 100% prior-year tax; due Apr 15, Jun 15, Sep 15, Jan 15.

## 2. Kansas — nonresident with Kansas pass-through income and Kansas wages

1. Lines 1–8 exactly as a resident, on **all** income, with full deduction and exemptions.
2. Schedule S **Part B**: left column federal amounts, right column Kansas-source amounts. **B1** wages for services performed in Kansas. **B9** partnership/S-corp income from Kansas: owner % × K-120S line 18 if the business is all-Kansas, or × (line 22 + line 23) if apportioned. Interest, dividends, intangible gains, pensions/IRAs are not Kansas-source.
3. **B13–B18** federal adjustments related to Kansas income; **B20** Part A modifications applicable to Kansas income (the K-120S booklet says pass-through modifications are already in the Kansas amount — do not repeat them on B20).
4. **B21** modified Kansas source income; **B23** = B21 ÷ B22 (KAGI), 4 decimals, max 100.0000.
5. **K-40 line 9** = B23; **line 10** = line 8 × line 9; **line 12** = line 10 (no lump-sum tax). No child-care credit or EITC.
6. Payments: withholding (19), estimates (20), PTE credit (25). `[CPA]` K.S.A. 79-32,109(h)(2)(B) still literally excludes a nonresident's S-corp income absent an "agreement" that no longer exists in 79-32,139; the booklet treats it as Kansas-source — model follows the booklet.

## 3. Missouri — full-year resident (Form MO-1040, Form MO-A)

1. **Line 1** federal AGI (negative → $0). Married filing combined: split between spouses (1Y/1S).
2. **Line 2** additions (MO-A Part 1 line 7): non-Missouri muni interest; **line 2 partnership/S-corp additions incl. owner's share of state income taxes (and PTE taxes) deducted on the federal 1065/1120-S**.
3. **Line 4** subtractions (MO-A Part 1 line 19): U.S. interest; state refund; **line 10 military retirement**; line 11 pass-through subtractions, railroad retirement; line 12 529 ($8,000 / $16,000); **line 17 business income deduction = 20% of positive Missouri-source Schedule C, Schedule E Part II, Schedule F/4835 income**; **line 18 capital gain subtraction = 100% of Form 1040 line 7a if positive (new for 2025)**.
4. **Line 5/6** Missouri AGI; **line 7** each spouse's income percentage (whole %).
5. **Line 8** pension/Social Security exemption (MO-A Part 3): Social Security 100% if age 62+ or SSDI; public pension up to $47,633 (2025) less the SS exemption; private pension/IRA/401(k) up to $6,000 each only if MAGI less taxable SS ≤ $25,000 S/HOH, $32,000 MFC, $16,000 MFS (reduced $ for $ above).
6. **Lines 9–13** federal income tax deduction: federal tax (line 11) × 35% / 25% / 15% / 5% / 0% by total Missouri AGI (≤ $25,000 / ≤ $50,000 / ≤ $100,000 / ≤ $125,000 / above), capped $5,000 ($10,000 combined).
7. **Line 14** standard deduction = federal (2025: $15,750 / $31,500 / $23,625; 2026: $16,100 / $32,200 / $24,150; plus federal age/blind add-ons) or Missouri itemized (MO-A Part 2) — itemize **only if itemized federally**: federal itemized + employee FICA/Medicare/SE tax − state income taxes (KC/STL earnings tax stays in).
8. **Line 15** $1,400 if HOH/qualifying widow(er). Lines 16–24 other deductions. No personal/dependent exemptions.
9. **Line 26** = line 6 − line 25; **line 27** allocate by line-7 percentages; **line 29** taxable income per spouse.
10. **Line 30** tax per spouse from the Tax Rate Chart: 0% on first $1,313 (2026: $1,348), 2%–4.5% steps, **4.7% above $9,191 (2026: $9,436)**; formula, rounded to whole dollars.
11. **Line 31** resident credit (Form MO-CR): lesser of other state's net liability (plus share of a "substantially similar" other-state PTE tax) or line 30 × (other-state Missouri AGI ÷ line 5). **Line 33/36** total tax.
12. Payments/credits: **37** withholding, **38** estimates, **42** MO-TC credits (**SALT Parity credit, code SPA — nonrefundable, carries forward**). Estimates if ≥ $100 expected; safe harbor = lesser of prior-year tax or 90% of current.

## 4. Missouri — nonresident with Missouri pass-through income and Missouri wages

1. Lines 1–30 as a resident on **all** income (incl. 20% BID on Missouri-source business income, capital gain subtraction, federal tax deduction, full standard deduction).
2. **Form MO-NRI Part B**: Missouri-source column — wages for work performed in Missouri (remote work done outside Missouri is not Missouri-source), partnership/S-corp income derived from Missouri sources (entity apportionment), less Missouri-source adjustments (line Q), plus/minus Missouri-source modifications (lines S, T — include the Missouri-source part of the tax addback, BID and capital gain subtraction). Line U = Missouri income.
3. **Part C**: line U ÷ MO-1040 line 5 → whole percent (≤ 100%) → **MO-1040 line 32**.
4. **Line 33** = line 30 × line 32.
5. Payments: **37** Missouri withholding on wages; **39** tax withheld/paid by the partnership or S corp for nonresident owners (MO-2NR/MO-NRP); **42** SALT Parity credit via MO-TC if the entity elected.
6. Filing required if Missouri income > $600. If the entity elected PTE tax and the owner has **no other** Missouri-source income, no Missouri individual return is required (RSMo 143.436.6) — with Missouri wages a return is still required.

## 5. PTET worked description — Kansas-resident owner of an LLC/S corp operating in Missouri

Facts assumed: owner is a full-year Kansas resident; entity's business income is mostly/all Missouri-source; owner may also have Missouri W-2 wages from the entity.

### 5.0 Baseline (no election)
- Federal: K-1 ordinary income flows to Form 1040 unreduced by state tax; owner's state income tax is an itemized deduction subject to the federal SALT cap.
- Missouri: MO-1040 + MO-NRI as in §4; entity withholds for the nonresident owner unless MO-3NR/composite.
- Kansas: K-40 as in §1; line 13 credit = lesser of Missouri individual liability or Kansas tax × (Missouri-source income ÷ KAGI).

### 5.1 Entity elects **Missouri** PTE tax (Form MO-PTE)
1. Entity level: tax = 4.7% × Missouri-source income after Missouri modifications, **after the 20% business income deduction (Schedule PTE-BD)**, after loss carryforwards. No estimates required (optional MO-PTEAP). Election is annual, on a timely MO-PTE, irrevocable; needs a designated Affected Business Entity Representative; an owner may opt out.
2. Federal: the PTE tax is deducted by the entity, so K-1 ordinary income (and federal AGI) is lower by the owner's share. *(Federal rule — not researched here; timing depends on accounting method. DOR says the Missouri liability is not fixed until the election is made and the year has closed.)* `[CPA]`
3. Missouri individual (step changes vs §4): line 1 starts from the **reduced** federal AGI → **MO-A line 2 addback** of the owner's share of the state taxes deducted (restores income) → BID, deductions and tax as before → line 32 percentage → **line 42 credit (MO-TC, SPA) = owner's share of PTE tax paid**. Credit is nonrefundable; excess carries forward. Entity-paid PTE tax replaces nonresident withholding for the electing share `[CPA: interaction of MO-1NR withholding with the election was not confirmed]`.
4. Because the entity pays a flat 4.7% while the owner's own Missouri tax on the same income is usually lower (zero bracket, standard deduction, federal tax deduction, MO-NRI proration, capital-gain subtraction), an **unusable excess credit is common**. Capital gains inside the entity are taxed at 4.7% at entity level (no capital-gain subtraction for a PTE) but are exempt on the individual return → excess credit. `[CPA]`
5. Kansas individual: line 1 = reduced federal AGI → **Schedule S line A8 addback** of the Missouri PTE tax deducted (K.S.A. 79-32,117(b)(ii)) → tax → **line 13 credit**: the owner's share of Missouri PTE tax counts as tax paid to Missouri (79-32,111(c)), plus any residual Missouri individual liability after the PTE credit; still limited to Kansas tax × (Missouri-source income ÷ KAGI). `[CPA: if the entity files no K-120S, nothing computes the Kansas addback for the owner — add it manually; documentation KDOR wants for entity-paid tax is unpublished.]`
6. Net: federal deduction above the line; Missouri cost is the larger of PTE tax paid or individual tax (excess carried forward); Kansas credit generally unchanged or larger (PTE tax paid can exceed the individual liability but the Kansas limit caps it).

### 5.2 Entity elects **Kansas** PTE tax (Form K-120S, boxes N and O)
1. Entity must file K-120S. With box N only, the base is income attributable to Kansas — approximately zero for an all-Missouri business. With **box O**, the entity pays 5.58% on **100% of the Kansas-resident owner's share** (line 30), Kansas- and non-Kansas-source alike; the same choice applies to every resident owner. Estimates are required (K-120ES, 15th of months 4/6/9/12; K-220S penalty). Election is on the return, binding on all owners, irrevocable; no opt-out.
2. Federal: Kansas PTE tax deducted by the entity → lower K-1 income.
3. Kansas individual: line 1 reduced federal AGI → Schedule S A8 addback (via K-120S line 5 / Part II column 8) → tax → line 13 credit for Missouri tax as before → **line 25 refundable credit = K-9 "Kansas Tax @ 5.58%"**. Since the other-state credit already offsets most Kansas tax on Missouri-source income, much of the line-25 credit comes back as a **refund** `[CPA: federal treatment of that refund (tax-benefit rule / who recovers it) not researched]`.
4. Missouri individual (nonresident): the Kansas PTE tax deducted federally must be added back on MO-1120S/MO-1065 line 1a → owner's MO-A line 2; the Missouri-source part enters MO-NRI line S. Missouri gives a nonresident no credit for Kansas PTE tax (the 143.436.9 / MO-CR credit is for Missouri **residents** only).

### 5.3 Both elections
1. Entity pays Missouri PTE (4.7% of Missouri-source income after 20% BID) **and** Kansas PTE (5.58% of the resident's 100% share with box O). Both are deducted federally; each state requires its own addback of **all** state income/PTE taxes deducted (Kansas Schedule S A8; Missouri MO-A line 2).
2. Missouri: as 5.1 (nonrefundable SPA credit, carryforward).
3. Kansas: tax on full KAGI → line 13 credit for Missouri PTE share (+ residual Missouri individual tax), limited by the ratio → line 25 refundable credit for Kansas PTE. Expected result (reasoned, not verified with a worked return): total state cost is about the no-election cost plus any stranded Missouri excess credit; the benefit is the federal deduction. `[CPA: confirm ordering — statute applies the PTE credit "subsequent to the application of all other credits".]`

## 6. Unverified items (verified = false in the JSON)

- `MO.2025/2026.localTaxes.kansasCityRate` — kcmo.gov blocked automated access (HTTP 403); 1% not read from a primary source (St. Louis 1% **is** verified).
- `MO.2026.itemized.socialSecurityTaxCap` — 2026 Form MO-A not yet published.
- `MO.2026.retirementIncome.publicPensionMax` — 2026 indexed cap not yet published (2025 = $47,633).
- `_meta.year2027.moTopRate` — no DOR publication on whether the revenue trigger lowers the 2027 top rate (and PTE rate) to 4.6%.

## 7. Ambiguities a CPA should review

1. **Missouri capital-gain subtraction**: statute and 2025 MO-A line 18 say tax years beginning 1/1/2025; one DOR FAQ answer says 2026 (treated as an FAQ error). Scope is Form 1040 line 7a only; statute refers to individuals taxed under 143.011 (residents) though forms extend it to nonresidents.
2. **Missouri PTE vs. individual base mismatch**: entity taxes capital gains and uses a hypothetical 20% BID; owner still claims own BID/capital-gain subtraction; nonrefundable credit can strand. "No double subtraction" language (MO-A line 17) vs. BID at both levels — DOR instructions imply both apply.
3. **"Substantially similar"** other-state PTE tax (Missouri resident credit): no DOR list; Kansas's Act appears to qualify under the four MO-CR criteria.
4. **Kansas 79-32,111(c)** wording ("income tax paid ... that is included in Kansas adjusted gross income") and absence of a KDOR worksheet line for entity-paid tax; avoid double counting with the Missouri individual liability.
5. **Kansas addback line numbers**: K-120S booklet says Schedule S A7/A23; the 2025 Schedule S lines are A8/A25.
6. **Kansas nonresident S-corp sourcing** (79-32,109(h)(2)(B) vs. booklet).
7. **Kansas tax table**: midpoint method inferred; worksheet constants ($87/$175) are rounded versions of $87.40/$174.80. **Missouri chart** base amounts are pre-rounded ($256 at $9,191; $263 at $9,436).
8. **Missouri dependents**: 143.161's extra $1,000 for a 65+ dependent lacks the "federal exemption not zero" proviso; the 2025 MO-1040 has no line for it (modeled as $0).
9. **2026 Missouri additional standard deduction** ($2,050 / $1,650) is derived from RSMo 143.131 + IRS Rev. Proc. 2025-32, not a DOR publication. Whether the federal "senior deduction" affects Missouri was not researched.
10. **Kansas first-election-year estimates** and whether the K-120S election must be on a timely return are not addressed in the statute/FAQ.
11. **2026 legislation**: Missouri HB 3405 (LR 6234H) to rewrite 143.436 died in the Senate (last action 4/30/2026) — current law stands; watch 2027 session. Kansas made no 2026 change to rates, deductions, exemptions or the SALT Parity Act; no trigger rate cut for 2026 or 2027.
12. Federal consequences of the elections (deduction timing, SALT cap, refunds) are outside this state research.
