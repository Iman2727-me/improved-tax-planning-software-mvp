/**
 * Tax computation: regular tax (Schedule D Tax Worksheet), alternative minimum tax (Form 6251),
 * net investment income tax (Form 8960), Additional Medicare Tax (Form 8959), child tax credit
 * (Schedule 8812), payments, estimated tax safe harbor (Form 2210 Part I) and IRMAA.
 */
import { D, Decimal, ZERO, max, min, pos, sum, taxFromBrackets } from '../decimal.ts';
import type { Graph } from '../graph.ts';
import type { Ctx } from './ctx.ts';
import { isPassive } from './entities.ts';

type Brackets = Array<[number | null, string]>;

export interface SchDWorksheet { tax: Decimal; l10: Decimal; l13: Decimal; l14: Decimal; l21: Decimal }

/**
 * Schedule D Tax Worksheet, transcribed line by line (variable names are the worksheet line numbers).
 * With no 25% or 28% gain it gives the same answer as the Qualified Dividends and Capital Gain Tax Worksheet.
 */
export function scheduleDTaxWorksheet(p: {
  ti: Decimal; qualDiv: Decimal; netCapGain: Decimal; gain28: Decimal; unrecap1250: Decimal;
  zeroMax: Decimal; fifteenMax: Decimal; top24: Decimal; ordinaryTax: (x: Decimal) => Decimal;
}): SchDWorksheet {
  const l1 = pos(p.ti);
  const l6 = p.qualDiv;                       // no Form 4952 election modeled
  const l9 = pos(p.netCapGain);
  const l10 = l6.plus(l9);
  const l11 = p.gain28.plus(p.unrecap1250);
  const l12 = min(l9, l11);
  const l13 = l10.minus(l12);
  const l14 = pos(l1.minus(l13));
  const l16 = min(l1, p.zeroMax);
  const l17 = min(l14, l16);
  const l18 = pos(l1.minus(l10));
  const l19 = min(l1, p.top24);
  const l20 = min(l14, l19);
  const l21 = max(l18, l20);
  const l22 = l16.minus(l17);                 // taxed at 0%
  let l31 = ZERO, l34 = ZERO, l40 = ZERO, l43 = ZERO;
  if (!l1.eq(l16)) {
    const l23 = min(l1, l13);
    const l24 = l22;
    const l25 = pos(l23.minus(l24));
    const l27 = min(l1, p.fifteenMax);
    const l28 = l21.plus(l22);
    const l29 = pos(l27.minus(l28));
    const l30 = min(l25, l29);                // taxed at 15%
    l31 = l30.times('0.15');
    const l32 = l24.plus(l30);
    if (!l1.eq(l32)) {
      const l33 = l23.minus(l32);             // taxed at 20%
      l34 = l33.times('0.20');
      let l39 = ZERO;
      if (p.unrecap1250.gt(0)) {
        const l35 = min(l9, p.unrecap1250);
        const l36 = l10.plus(l21);
        const l38 = pos(l36.minus(l1));
        l39 = pos(l35.minus(l38));            // taxed at 25%
        l40 = l39.times('0.25');
      }
      if (p.gain28.gt(0)) {
        const l41 = l21.plus(l22).plus(l30).plus(l33).plus(l39);
        const l42 = pos(l1.minus(l41));       // taxed at 28%
        l43 = l42.times('0.28');
      }
    }
  }
  const l44 = p.ordinaryTax(l21);
  const l45 = l31.plus(l34).plus(l40).plus(l43).plus(l44);
  const l46 = p.ordinaryTax(l1);
  return { tax: min(l45, l46), l10, l13, l14, l21 };
}

/** Form 6251 Part III (lines 12–40), transcribed line by line. `reg` is the regular-tax Schedule D Tax Worksheet. */
export function form6251PartIII(p: {
  amtBase: Decimal; reg: SchDWorksheet; unrecap1250: Decimal; zeroMax: Decimal; fifteenMax: Decimal; amtRates: (x: Decimal) => Decimal;
}): Decimal {
  const l12 = p.amtBase;
  const l13 = p.reg.l13;
  const l14 = p.unrecap1250;
  const l15 = min(l13.plus(l14), p.reg.l10);
  const l16 = min(l12, l15);
  const l17 = l12.minus(l16);
  const l18 = p.amtRates(l17);
  const l20 = p.reg.l14;
  const l21 = pos(p.zeroMax.minus(l20));
  const l22 = min(l12, l13);
  const l23 = min(l21, l22);                  // taxed at 0%
  const l24 = l22.minus(l23);
  const l27 = p.reg.l21;
  const l28 = l21.plus(l27);
  const l29 = pos(p.fifteenMax.minus(l28));
  const l30 = min(l24, l29);                  // taxed at 15%
  const l31 = l30.times('0.15');
  const l32 = l23.plus(l30);
  let l34 = ZERO, l37 = ZERO;
  if (!l32.eq(l12)) {
    const l33 = l22.minus(l32);               // taxed at 20%
    l34 = l33.times('0.20');
    if (l14.gt(0)) {
      const l35 = l17.plus(l32).plus(l33);
      const l36 = pos(l12.minus(l35));        // taxed at 25%
      l37 = l36.times('0.25');
    }
  }
  const l38 = l18.plus(l31).plus(l34).plus(l37);
  const l39 = p.amtRates(l12);
  return min(l38, l39);
}

/** Upper limit of the 24% bracket (Schedule D Tax Worksheet line 19). */
function top24(brackets: Brackets): Decimal {
  const row = brackets.find(([, rate]) => D(rate).eq('0.24'));
  return D(row?.[0] ?? 0);
}

export function defineTax(g: Graph, c: Ctx): void {
  const f = c.facts;
  const brackets = (g: Graph) => g.lawTable<Brackets>(`brackets.${c.fs}`);

  const regWorksheet = (g: Graph) => scheduleDTaxWorksheet({
    ti: g.v('f1040.taxableIncome'), qualDiv: g.v('f1040.qualifiedDividends'), netCapGain: g.v('schD.netCapitalGain'),
    gain28: g.v('schD.gain28'), unrecap1250: g.v('schD.unrecaptured1250'),
    zeroMax: g.lawv(`capGains.zeroRateMax.${c.fs}`), fifteenMax: g.lawv(`capGains.fifteenRateMax.${c.fs}`),
    top24: top24(brackets(g)), ordinaryTax: (x) => taxFromBrackets(x, brackets(g)),
  });

  // ---- Regular tax ------------------------------------------------------------------------------
  g.def('tax.ordinaryRates', { label: 'Tax on taxable income at ordinary rates', form: '1040', cite: 'Tax Computation Worksheet; IRC 1(j)', formula: 'Taxable income run through the rate schedule for the filing status' },
    (g) => taxFromBrackets(g.v('f1040.taxableIncome'), brackets(g)));
  g.def('f1040.tax', {
    label: 'Income tax', form: '1040', cite: 'Form 1040 line 16; Qualified Dividends and Capital Gain Tax Worksheet; Schedule D Tax Worksheet',
    formula: 'Ordinary income at ordinary rates; qualified dividends and long-term gains at 0%, 15% and 20%; unrecaptured sec. 1250 gain at up to 25%; collectibles at up to 28%. Never more than tax at ordinary rates.',
  }, (g) => regWorksheet(g).tax);

  // ---- Alternative minimum tax (Form 6251) --------------------------------------------------------
  const amtKey = c.fs === 'mfj' ? 'mfj' : c.fs === 'mfs' ? 'mfs' : 'single';
  g.def('amt.amti', {
    label: 'Alternative minimum taxable income', form: '6251', cite: 'Form 6251 lines 1–4',
    formula: 'Taxable income + senior deduction + state and local taxes deducted (or the standard deduction) + private activity bond interest + incentive stock option spread + depreciation and other adjustments',
  }, (g) => {
    // Line 1b: AGI − (Form 1040 line 14 less the senior deduction, which is not allowed for AMT). May be negative.
    const line1 = g.v('f1040.agi').minus(g.v('f1040.deductions').minus(g.v('sch1A.senior')));
    const line2a = g.v('ded.itemizing').gt(0) ? g.v('schA.salt') : g.v('std.total');
    return line1.plus(line2a).plus(g.in('amt.privateActivityBondInterest', 'Private activity bond interest'))
      .plus(g.in('amt.isoSpread', 'Incentive stock option spread')).plus(g.in('amt.depreciationAdjustment', 'AMT depreciation adjustment'))
      .plus(g.opt('dep.amtAdjustment')).plus(g.in('amt.other', 'Other AMT adjustments'));
  });
  g.def('amt.exemption', {
    label: 'AMT exemption', form: '6251', cite: 'Form 6251 line 5; IRC 55(d)',
    formula: 'Exemption for the filing status − phase-out rate × AMTI over the phase-out threshold (not below zero)',
  }, (g) => pos(g.lawv(`amt.exemption.${amtKey}`).minus(pos(g.v('amt.amti').minus(g.lawv(`amt.phaseoutStart.${amtKey}`))).times(g.lawv('amt.phaseoutRate')))));
  g.def('amt.base', { label: 'AMT base', form: '6251', cite: 'Form 6251 line 6', formula: 'AMTI − exemption (not below zero)' },
    (g) => pos(g.v('amt.amti').minus(g.v('amt.exemption'))));
  g.def('amt.tentative', {
    label: 'Tentative minimum tax', form: '6251', cite: 'Form 6251 lines 7–9 and Part III; IRC 55(b)',
    formula: '26% of the AMT base up to the breakpoint and 28% above it, with qualified dividends and long-term gains taxed at their regular 0/15/20/25% rates − AMT foreign tax credit',
  }, (g) => {
    const brk = g.lawv(`amt.rate28Threshold.${c.fs === 'mfs' ? 'mfs' : 'other'}`);
    const amtRates = (x: Decimal) => min(x, brk).times('0.26').plus(pos(x.minus(brk)).times('0.28'));
    const hasPref = g.v('f1040.qualifiedDividends').plus(g.v('schD.netCapitalGain')).gt(0);
    const t = hasPref
      ? form6251PartIII({ amtBase: g.v('amt.base'), reg: regWorksheet(g), unrecap1250: min(g.v('schD.netCapitalGain'), g.v('schD.unrecaptured1250')),
        zeroMax: g.lawv(`capGains.zeroRateMax.${c.fs}`), fifteenMax: g.lawv(`capGains.fifteenRateMax.${c.fs}`), amtRates })
      : amtRates(g.v('amt.base'));
    return pos(t.minus(g.in('credits.foreignTax', 'Foreign tax credit')));
  });
  g.def('amt.tax', { label: 'Alternative minimum tax', form: '6251', cite: 'Form 6251 line 11; Schedule 2 line 2', formula: 'Tentative minimum tax − regular tax after the foreign tax credit (not below zero)' },
    (g) => pos(g.v('amt.tentative').minus(pos(g.v('f1040.tax').minus(g.in('credits.foreignTax', 'Foreign tax credit'))))));

  // ---- Additional Medicare Tax (Form 8959) --------------------------------------------------------
  g.def('f8959.tax', {
    label: 'Additional Medicare Tax', form: '8959', cite: 'Form 8959 lines 1–18; IRC 3101(b)(2), 1401(b)(2)',
    formula: '0.9% of Medicare wages over the threshold + 0.9% of self-employment earnings over the threshold remaining after wages',
  }, (g) => {
    const thr = g.lawv(`addlMedicare.threshold.${c.fs}`);
    const wages = sum(c.filers.map((p) => g.v(`se[${p.id}].medicareWages`)));
    const se = sum(c.filers.map((p) => g.v(`se[${p.id}].netEarnings`)));
    const rate = g.lawv('addlMedicare.rate');
    return pos(wages.minus(thr)).times(rate).plus(pos(se.minus(pos(thr.minus(wages)))).times(rate));
  });
  g.def('f8959.withheld', {
    label: 'Additional Medicare Tax withheld by employers', form: '8959', cite: 'Form 8959 line 24; IRC 3102(f)',
    formula: 'Each employer withholds 0.9% on wages it pays over $200,000, whatever the filing status',
  }, (g) => sum((f.w2s ?? []).map((w) => pos((w.medicareWages !== undefined ? g.in(`w2s[${w.id}].medicareWages`, `W-2 Medicare wages: ${w.employer}`) : g.in(`w2s[${w.id}].wages`, `W-2 wages: ${w.employer}`)).minus(200000))))
    .plus(sum(c.scorps.flatMap((e) => e.officers.map((o) => pos(g.v(`off[${e.id}:${o.id}].wages`).minus(200000)))))).times(g.lawv('addlMedicare.rate')));

  // ---- Net investment income tax (Form 8960) ------------------------------------------------------
  g.def('niit.exemptGains', {
    label: 'Capital gains excluded from net investment income', form: '8960', cite: 'Form 8960 line 5b–5c; IRC 1411(c)(4)',
    formula: 'Gains from selling an interest in a business the owner actively runs (flagged on the sale)',
  }, (g) => sum((f.capitalTxns ?? []).filter((t) => t.niitExempt).map((t) => pos(g.in(`capitalTxns[${t.id}].proceeds`, `${t.description}: proceeds`).minus(g.in(`capitalTxns[${t.id}].basis`, `${t.description}: cost basis`)))))
    .plus(sum((f.sales ?? []).filter((s) => s.niitExempt).map((s) => g.v(`sale[${s.id}].gainRecognized`))))
    .plus(sum(c.entities.filter((e) => !isPassive(c, e) && e.kind !== 'rental').map((e) => pos(g.v(`act[${e.id}].capGainLong`)).plus(pos(g.v(`act[${e.id}].capGainShort`))).plus(pos(g.v(`act[${e.id}].sec1231`)))))));
  g.def('niit.gains', { label: 'Net gains included in investment income', form: '8960', cite: 'Form 8960 line 5d', formula: 'Capital gain on the return − excluded business gains (a net loss is limited to the capital loss deduction)' },
    (g) => { const cg = g.v('f1040.capitalGain'); return cg.gte(0) ? pos(cg.minus(g.v('niit.exemptGains'))) : cg; });
  g.def('niit.passiveIncome', { label: 'Passive rental and business income', form: '8960', cite: 'Form 8960 lines 4a–4c', formula: 'Net income or loss allowed from passive activities (rentals and businesses without material participation)' },
    (g) => sum(c.entities.filter((e) => isPassive(c, e)).map((e) => g.v(`act[${e.id}].taxable`))));
  g.def('niit.grossInvestmentIncome', { label: 'Total investment income', form: '8960', cite: 'Form 8960 line 8', formula: 'Taxable interest + ordinary dividends + passive income + net gains' },
    (g) => g.v('f1040.taxableInterest').plus(g.v('f1040.ordinaryDividends')).plus(g.v('niit.passiveIncome')).plus(g.v('niit.gains')));
  g.def('niit.deductions', {
    label: 'Deductions allocable to investment income', form: '8960', cite: 'Form 8960 lines 9a–11; Treas. Reg. 1.1411-4(f)',
    formula: 'Investment interest + state income tax deducted on Schedule A × investment income ÷ AGI (itemizers only)',
  }, (g) => {
    if (g.v('ded.itemizing').lte(0)) return ZERO;
    const agi = g.v('f1040.agi');
    const gross = pos(g.v('niit.grossInvestmentIncome'));
    const before = g.v('schA.saltBeforeCap');
    const stateShare = before.isZero() ? ZERO : g.v('schA.salt').times(g.v('schA.stateIncomeTax')).div(before);
    const alloc = agi.lte(0) ? ZERO : stateShare.times(min(gross, agi)).div(agi);
    return g.in('itemized.investmentInterest', 'Investment interest').plus(alloc);
  });
  g.def('niit.netInvestmentIncome', { label: 'Net investment income', form: '8960', cite: 'Form 8960 line 12', formula: 'Total investment income − allocable deductions (not below zero)' },
    (g) => pos(g.v('niit.grossInvestmentIncome').minus(g.v('niit.deductions'))));
  g.def('niit.tax', { label: 'Net investment income tax', form: '8960', cite: 'Form 8960 lines 13–17; IRC 1411(a)(1)', formula: '3.8% × the smaller of net investment income and modified AGI over the threshold' },
    (g) => min(g.v('niit.netInvestmentIncome'), pos(g.v('f1040.agi').minus(g.lawv(`niit.threshold.${c.fs}`)))).times(g.lawv('niit.rate')));

  // ---- Child tax credit (Schedule 8812) -----------------------------------------------------------
  const kids = c.dependents.filter((p) => c.age(p) < 17 && p.hasSsn !== false);
  const others = c.dependents.filter((p) => !(c.age(p) < 17 && p.hasSsn !== false));
  g.def('ctc.beforePhaseout', { label: 'Child tax credit and credit for other dependents, before phase-out', form: 'Schedule 8812', cite: 'Schedule 8812 lines 4–8; IRC 24(a), (h)', formula: `Children under 17 with a Social Security number (${kids.length}) × the per-child amount + other dependents (${others.length}) × $500` },
    (g) => g.lawv('ctc.perChild').times(kids.length).plus(g.lawv('ctc.otherDependent').times(others.length)));
  g.def('ctc.afterPhaseout', { label: 'Credit after the income phase-out', form: 'Schedule 8812', cite: 'Schedule 8812 lines 9–12; IRC 24(b)', formula: 'Credit − $50 for each $1,000 (or part of $1,000) of AGI over the threshold' },
    (g) => {
      const over = pos(g.v('f1040.agi').minus(g.lawv(c.fs === 'mfj' ? 'ctc.phaseoutStartMfj' : 'ctc.phaseoutStartOther')));
      const steps = over.div(1000).toDecimalPlaces(0, Decimal.ROUND_CEIL);
      return pos(g.v('ctc.beforePhaseout').minus(steps.times(g.lawv('ctc.phaseoutPer1000'))));
    });
  g.def('ctc.nonrefundable', { label: 'Child tax credit and credit for other dependents', form: '1040', cite: 'Form 1040 line 19; Schedule 8812 line 14; Credit Limit Worksheet A', formula: 'Smaller of the credit after phase-out and income tax (regular + AMT) after the foreign tax credit' },
    (g) => min(g.v('ctc.afterPhaseout'), pos(g.v('f1040.tax').plus(g.v('amt.tax')).minus(g.in('credits.foreignTax', 'Foreign tax credit')))));
  g.def('ctc.earnedIncome', { label: 'Earned income', form: 'Schedule 8812', cite: 'Schedule 8812 line 18a; Earned Income Worksheet', formula: 'Wages + net self-employment earnings − deductible half of self-employment tax' },
    (g) => g.v('f1040.wages').plus(sum(c.filers.map((p) => pos(g.v(`se[${p.id}].netProfit`))))).minus(g.v('sch1.halfSeTax')));
  g.def('ctc.refundable', { label: 'Additional child tax credit (refundable)', form: '1040', cite: 'Form 1040 line 28; Schedule 8812 lines 16–27; IRC 24(d)', formula: 'Smallest of: the credit not used against tax, the refundable maximum per child, and 15% of earned income over $2,500' },
    (g) => {
      const kidsPart = min(g.v('ctc.afterPhaseout'), g.lawv('ctc.perChild').times(kids.length));
      const unused = pos(g.v('ctc.afterPhaseout').minus(g.v('ctc.nonrefundable')));
      return min(unused, kidsPart, g.lawv('ctc.refundableMax').times(kids.length), pos(g.v('ctc.earnedIncome').minus(g.lawv('ctc.earnedIncomeFloor'))).times(g.lawv('ctc.refundableRate')));
    });

  // ---- Minimum tax credit (Form 8801, outline) -----------------------------------------------------
  g.def('credits.amtCredit', { label: 'Credit for prior-year minimum tax', form: '8801', cite: 'Form 8801 lines 21–25; IRC 53(c)', formula: 'Smaller of the credit carried in and regular tax (after other credits) over tentative minimum tax' },
    (g) => min(c.attrSum(g, 'amtCredit'), pos(g.v('f1040.tax').minus(g.in('credits.foreignTax', 'Foreign tax credit')).minus(g.v('ctc.nonrefundable')).minus(g.v('amt.tentative')))));

  // ---- Totals -------------------------------------------------------------------------------------
  g.def('f1040.nonrefundableCredits', { label: 'Nonrefundable credits', form: '1040', cite: 'Form 1040 lines 19–21; Schedule 3 Part I', formula: 'Child tax credit + foreign tax credit + minimum tax credit + other credits entered' },
    (g) => g.v('ctc.nonrefundable').plus(min(g.in('credits.foreignTax', 'Foreign tax credit'), g.v('f1040.tax'))).plus(g.v('credits.amtCredit')).plus(g.in('credits.otherNonrefundable', 'Other nonrefundable credits')));
  g.def('f1040.taxAfterCredits', { label: 'Income tax after credits', form: '1040', cite: 'Form 1040 line 22', formula: 'Regular tax + AMT − nonrefundable credits (not below zero)' },
    (g) => pos(g.v('f1040.tax').plus(g.v('amt.tax')).minus(g.v('f1040.nonrefundableCredits'))));
  g.def('f1040.otherTaxes', { label: 'Other taxes', form: '1040', cite: 'Form 1040 line 23; Schedule 2 line 21', formula: 'Self-employment tax + Additional Medicare Tax + net investment income tax' },
    (g) => g.v('sch2.seTax').plus(g.v('f8959.tax')).plus(g.v('niit.tax')));
  g.def('f1040.totalTax', { label: 'Total federal tax', form: '1040', cite: 'Form 1040 line 24', formula: 'Income tax after credits + other taxes' },
    (g) => g.v('f1040.taxAfterCredits').plus(g.v('f1040.otherTaxes')));

  // ---- Payments -----------------------------------------------------------------------------------
  g.def('f1040.withholding', { label: 'Federal income tax withheld', form: '1040', cite: 'Form 1040 line 25d', formula: 'Withholding on W-2s (including officer W-2s), retirement distributions and Social Security + Additional Medicare Tax withheld' },
    (g) => sum((f.w2s ?? []).map((w) => g.in(`w2s[${w.id}].fedWithholding`, `Federal withholding: ${w.employer}`)))
      .plus(sum(c.scorps.flatMap((e) => e.officers.map((o) => g.in(`entities[${e.id}].officers[${o.id}].fedWithholding`, `${e.name}: federal withholding on officer salary`)))))
      .plus(sum((f.retirement?.distributions ?? []).map((d) => g.in(`retirement.distributions[${d.id}].fedWithholding`, 'Federal withholding on retirement distribution'))))
      .plus(sum((f.socialSecurity ?? []).map((s) => g.in(`socialSecurity[${s.id}].fedWithholding`, 'Federal withholding on Social Security'))))
      .plus(g.v('f8959.withheld')));
  g.def('f1040.estimatedPayments', { label: 'Estimated tax payments', form: '1040', cite: 'Form 1040 line 26', formula: 'Four quarterly estimates + prior-year overpayment applied + extension payment' },
    (g) => sum((f.payments?.fedEstimates ?? []).map((_, i) => g.in(`payments.fedEstimates.${i}`, `Federal estimated payment Q${i + 1}`)))
      .plus(g.in('payments.priorYearOverpaymentApplied', 'Prior-year overpayment applied')).plus(g.in('payments.extensionPayment', 'Extension payment')));
  g.def('f1040.excessSocialSecurity', { label: 'Excess Social Security tax withheld', form: 'Schedule 3', cite: 'Schedule 3 line 11; IRC 6413(c)', formula: 'For each person with two or more employers: 6.2% × Social Security wages over the wage base' },
    (g) => sum(c.filers.map((p) => {
      const employers = (f.w2s ?? []).filter((w) => w.personId === p.id).length + c.scorps.filter((e) => e.officers.some((o) => o.id === p.id)).length;
      return employers < 2 ? ZERO : pos(g.v(`se[${p.id}].w2SsWages`).minus(g.lawv('ss.wageBase'))).times(g.lawv('ss.employeeRate'));
    })));
  g.def('f1040.totalPayments', { label: 'Total payments', form: '1040', cite: 'Form 1040 line 33', formula: 'Withholding + estimated payments + refundable child tax credit + excess Social Security + other refundable credits' },
    (g) => g.v('f1040.withholding').plus(g.v('f1040.estimatedPayments')).plus(g.v('ctc.refundable')).plus(g.v('f1040.excessSocialSecurity')).plus(g.in('credits.otherRefundable', 'Other refundable credits')));
  g.def('f1040.balanceDue', { label: 'Balance due (refund if negative)', form: '1040', cite: 'Form 1040 lines 34 and 37', formula: 'Total tax − total payments' },
    (g) => g.v('f1040.totalTax').minus(g.v('f1040.totalPayments')));

  // ---- Estimated tax safe harbor (Form 2210 Part I) -----------------------------------------------
  g.def('est.currentYearSafeHarbor', { label: 'Safe harbor: 90% of this year’s tax', form: '2210', cite: 'Form 2210 line 5; IRC 6654(d)(1)(B)(i)', formula: 'Total tax × 90%' },
    (g) => g.v('f1040.totalTax').times(g.lawv('estSafeHarbor.currentYearPct')));
  g.def('est.priorYearSafeHarbor', { label: 'Safe harbor: based on last year’s tax', form: '2210', cite: 'Form 2210 line 8; IRC 6654(d)(1)(B)(ii), (C)', formula: '100% of last year’s tax, or 110% when last year’s AGI was over $150,000 ($75,000 married filing separately)' },
    (g) => {
      const high = g.in('priorYear.agi', 'Prior-year AGI').gt(g.lawv(c.fs === 'mfs' ? 'estSafeHarbor.highIncomeAgiMfs' : 'estSafeHarbor.highIncomeAgi'));
      return g.in('priorYear.totalTax', 'Prior-year total tax').times(g.lawv(high ? 'estSafeHarbor.priorYearPctHighIncome' : 'estSafeHarbor.priorYearPct'));
    });
  g.def('est.requiredAnnualPayment', { label: 'Required annual payment to avoid a penalty', form: '2210', cite: 'Form 2210 line 9', formula: 'Smaller of the two safe harbors (the current-year one alone when last year’s tax is not on file)' },
    (g) => (f.priorYear?.totalTax === undefined ? g.v('est.currentYearSafeHarbor') : min(g.v('est.currentYearSafeHarbor'), g.v('est.priorYearSafeHarbor'))));
  g.def('est.shortfall', { label: 'Estimated payments still needed to reach the safe harbor', form: '2210', cite: 'Form 2210 Part I', formula: 'Required annual payment − withholding − estimates already scheduled (no penalty when the balance due is under $1,000)' },
    (g) => (g.v('f1040.balanceDue').lt(1000) ? ZERO : pos(g.v('est.requiredAnnualPayment').minus(g.v('f1040.withholding')).minus(g.v('f1040.estimatedPayments')))));

  // ---- IRMAA (Medicare premium surcharge two years later) -----------------------------------------
  interface Tier { magiOver: number; magiUpTo: number | null; partBMonthly: number | string; partDSurchargeMonthly: number | string; magiUpToInclusive?: boolean }
  g.def('irmaa.magi', { label: 'Modified AGI for Medicare premiums', form: 'SSA', cite: '42 U.S.C. 1395r(i)(4); 20 CFR 418.1010', formula: 'AGI + tax-exempt interest' },
    (g) => g.v('f1040.agi').plus(g.v('f1040.taxExemptInterest')));
  g.def('irmaa.enrollees', { label: 'People on Medicare two years from now', unit: 'count', form: 'SSA', cite: '20 CFR 418.1135 (two-year lookback)', formula: 'Taxpayer and spouse who will be 65 or older, or are already enrolled' },
    () => D(c.filers.filter((p) => p.onMedicare === true || (p.onMedicare !== false && c.age(p) + 2 >= 65)).length));
  g.def('irmaa.monthlyPerPerson', {
    label: 'Medicare income-related surcharge, per person per month', form: 'SSA', round: 'cent', cite: 'CMS annual notice of Part B premiums and IRMAA; IRC n/a (Social Security Act 1839(i))',
    formula: 'Part B premium for the income tier − the standard premium + the Part D surcharge for the tier. This year’s income sets the premium two years later.',
  }, (g) => {
    const tiers = g.lawTable<Record<string, Tier[]>>('irmaaLookahead.tiers')[c.fs === 'mfj' ? 'mfj' : c.fs === 'mfs' ? 'mfsLivedTogether' : 'single'] ?? [];
    if (!tiers.length) return ZERO;
    const magi = g.v('irmaa.magi');
    const tier = tiers.find((t) => t.magiUpTo === null || (t.magiUpToInclusive === false ? magi.lt(t.magiUpTo) : magi.lte(t.magiUpTo))) ?? tiers[tiers.length - 1]!;
    return D(tier.partBMonthly).minus(D(tiers[0]!.partBMonthly)).plus(D(tier.partDSurchargeMonthly));
  });
  g.def('irmaa.annual', { label: 'Medicare surcharge (IRMAA) caused by this year’s income', form: 'SSA', cite: 'CMS annual notice; 20 CFR 418.1135', formula: 'Monthly surcharge × 12 × number of people on Medicare. Paid two years later; shown so the cost is visible when income is planned.' },
    (g) => g.v('irmaa.monthlyPerPerson').times(12).times(g.v('irmaa.enrollees')));

  // ---- Planning totals ----------------------------------------------------------------------------
  g.def('plan.entityPayrollTax', { label: 'Payroll tax paid through owned S corporations', form: 'Plan', cite: 'Forms 941 and 940', formula: 'Employer and employee Social Security and Medicare tax plus unemployment tax on officer salaries' },
    (g) => sum(c.scorps.map((e) => g.v(`ent[${e.id}].payrollTaxOnOfficers`))));
  g.def('plan.entityLevelTax', { label: 'State entity-level tax (PTET) paid by owned businesses', form: 'Plan', cite: 'State PTET statutes', formula: 'Household share of PTET paid by each electing entity' },
    (g) => sum(c.entities.filter((e) => e.kind === 'scorp' || e.kind === 'partnership').map((e) => g.opt(`ptet[${e.id}].paidTotal`).times(g.v(`act[${e.id}].pct`)))));
  g.def('plan.stateTax', { label: 'State income tax', form: 'Plan', cite: 'State returns', formula: 'Sum of each state’s individual income tax after credits' },
    (g) => g.opt('state.totalTax'));
  g.def('plan.totalTax', {
    label: 'Total tax cost of the plan', form: 'Plan', cite: 'Sum of Form 1040 line 24, payroll tax on officer salaries, state tax and PTET',
    formula: 'Federal total tax + payroll tax on officer salaries + state income tax + state entity-level tax. This is the number the salary and PTET decisions try to minimize.',
  }, (g) => g.v('f1040.totalTax').plus(g.v('plan.entityPayrollTax')).plus(g.v('plan.stateTax')).plus(g.v('plan.entityLevelTax')));
}
export { max };
