/**
 * Loss limitations between the K-1 and the 1040, in the order the law applies them:
 *   1. Sec. 179 owner-level limits (Form 4562 Part I)
 *   2. Basis (Form 7203 for S corporations; partner basis worksheet)
 *   3. At-risk (Form 6198)
 *   4. Passive activity (Form 8582), by activity
 * Each layer has its own suspended-loss pool in the attributes ledger. The QBI character of
 * a loss travels with it and is released first-in-first-out (Treas. Reg. 1.199A-3(b)(1)(iv)).
 */
import { D, Decimal, ZERO, max, min, pos, sum } from '../decimal.ts';
import type { Graph } from '../graph.ts';
import type { AttrKind, Entity } from '../types.ts';
import type { Ctx } from './ctx.ts';
import { isActiveRental, isPassive, isQbiEligible } from './entities.ts';

/** FIFO split of an allowed loss between the prior-year pool (used first) and the current-year loss. */
function qbiOfAllowed(allowed: Decimal, prior: Decimal, priorQbi: Decimal, cur: Decimal, curQbi: Decimal): Decimal {
  const priorUsed = min(prior, allowed);
  const curUsed = allowed.minus(priorUsed);
  const a = prior.gt(0) ? priorUsed.times(priorQbi).div(prior) : ZERO;
  const b = cur.gt(0) ? curUsed.times(curQbi).div(cur) : ZERO;
  return a.plus(b);
}

export function defineLosses(g: Graph, c: Ctx): void {
  const acts = c.entities;

  // ---- 1. Sec. 179 on the owner's return -----------------------------------------------------
  g.def('s179.requested', {
    label: 'Sec. 179 deduction available (this year + carryover)', form: '4562', cite: 'Form 4562 lines 8 and 10',
    formula: 'Household share of sec. 179 elected by each business + sec. 179 carried over from last year',
  }, (g) => sum(acts.map((e) => g.v(`act[${e.id}].sec179`))).plus(c.attrSum(g, 'sec179')));
  g.def('s179.businessIncomeLimit', {
    label: 'Sec. 179 business income limit', form: '4562', cite: 'Form 4562 line 11; IRC 179(b)(3); Treas. Reg. 1.179-2(c)',
    formula: 'Wages + net income from businesses the taxpayer actively conducts, before the sec. 179 deduction (not below zero)',
  }, (g) => pos(g.v('f1040.wages').plus(sum(acts.filter((e) => !isPassive(c, e) && e.kind !== 'rental').map((e) => g.v(`act[${e.id}].ordinary`).plus(g.v(`act[${e.id}].guaranteed`)))))));
  g.def('s179.allowed', {
    label: 'Sec. 179 deduction allowed', form: '4562', cite: 'Form 4562 line 12',
    formula: 'Smallest of the amount available, the annual dollar limit, and the business income limit',
  }, (g) => min(g.v('s179.requested'), g.lawv('sec179.limit'), g.v('s179.businessIncomeLimit')));
  g.def('s179.carryforward', {
    label: 'Sec. 179 deduction carried to next year', form: '4562', cite: 'Form 4562 line 13',
    formula: 'Amount available − amount allowed',
  }, (g) => g.v('s179.requested').minus(g.v('s179.allowed')));

  for (const e of acts) {
    const a = e.id;
    const eligible = isQbiEligible(e);

    g.def(`act[${a}].sec179Allowed`, {
      label: `${e.name}: sec. 179 deduction allowed`, form: '4562', cite: 'Form 4562 line 12, allocated',
      formula: 'This business’s share of the sec. 179 allowed (its amount available ÷ total available × total allowed)',
    }, (g) => {
      const req = g.v('s179.requested');
      if (req.isZero()) return ZERO;
      return g.v(`act[${a}].sec179`).plus(c.attrSum(g, 'sec179', a)).times(g.v('s179.allowed')).div(req);
    });

    g.def(`act[${a}].net`, {
      label: `${e.name}: net income or loss before loss limits`, form: e.kind === 'soleProp' ? 'Schedule C' : 'Schedule E',
      cite: 'Schedule E Part II columns (i)–(k); Schedule C line 31', formula: 'Share of ordinary income − sec. 179 allowed',
    }, (g) => g.v(`act[${a}].ordinary`).minus(g.v(`act[${a}].sec179Allowed`)));

    g.def(`act[${a}].qbiBase`, {
      label: `${e.name}: qualified business income before loss limits`, form: '8995-A', cite: 'IRC 199A(c); Treas. Reg. 1.199A-3(b)',
      formula: e.kind === 'externalK1' ? 'QBI reported on the K-1 sec. 199A statement − sec. 179 allowed' : eligible ? 'Net income or loss of the business (guaranteed payments and investment items excluded)' : 'Zero: not treated as a qualified trade or business',
    }, (g) => {
      if (!eligible) return ZERO;
      if (e.kind === 'externalK1') return g.in(`entities[${a}].k1.qbi`, `${e.name} K-1 statement: QBI`).minus(g.v(`act[${a}].sec179Allowed`));
      return g.v(`act[${a}].net`);
    });

    // Current-year income and loss parts.
    g.def(`act[${a}].lossCurrent`, { label: `${e.name}: current-year loss`, cite: 'Schedule E / Schedule C', formula: 'Net loss for the year, as a positive number (zero if there is income)' },
      (g) => pos(g.v(`act[${a}].net`).neg()));
    g.def(`act[${a}].lossCurrentQbi`, { label: `${e.name}: QBI part of the current-year loss`, cite: 'Treas. Reg. 1.199A-3(b)(1)(iv)', formula: 'QBI loss for the year, not more than the total loss' },
      (g) => min(pos(g.v(`act[${a}].qbiBase`).neg()), g.v(`act[${a}].lossCurrent`)));

    // ---- 2. Basis ---------------------------------------------------------------------------
    const hasBasis = e.kind !== 'soleProp' && e.kind !== 'rental';
    const stockKind: AttrKind = e.kind === 'scorp' || (e.kind === 'externalK1' && e.entityType === 'scorp') ? 'stockBasis' : 'partnerBasis';
    const basisTracked = hasBasis && (c.attrs(stockKind, a).length > 0 || c.attrs('debtBasis', a).length > 0);
    const basisForm = stockKind === 'stockBasis' ? '7203' : 'Partner basis worksheet';

    if (hasBasis) {
      g.def(`basis[${a}].increases`, {
        label: `${e.name}: basis increases`, form: basisForm, cite: stockKind === 'stockBasis' ? 'Form 7203 lines 2–4; IRC 1367(a)(1)' : 'IRC 705(a)(1), 722, 752(a)',
        formula: 'Contributions + net income + separately stated income (interest, dividends, gains, tax-exempt income)',
      }, (g) => g.v(`act[${a}].contributions`).plus(pos(g.v(`act[${a}].net`)))
        .plus(g.v(`act[${a}].interestIncome`)).plus(g.v(`act[${a}].ordinaryDividends`))
        .plus(pos(g.v(`act[${a}].capGainShort`))).plus(pos(g.v(`act[${a}].capGainLong`))).plus(pos(g.v(`act[${a}].sec1231`)))
        .plus(g.v(`act[${a}].taxExemptIncome`)));
      g.def(`basis[${a}].beforeDistributions`, {
        label: `${e.name}: basis before distributions`, form: basisForm, cite: stockKind === 'stockBasis' ? 'Form 7203 line 5' : 'IRC 705(a)',
        formula: 'Opening basis + increases',
      }, (g) => c.attrSum(g, stockKind, a).plus(g.v(`basis[${a}].increases`)));
      g.def(`basis[${a}].distributionGain`, {
        label: `${e.name}: gain from distributions in excess of basis`, form: 'Schedule D', cite: stockKind === 'stockBasis' ? 'Form 7203 line 7; IRC 1368(b)(2)' : 'IRC 731(a)(1)',
        formula: basisTracked ? 'Distributions − basis before distributions, if positive. Taxed as capital gain.' : 'Zero: basis is not tracked for this activity',
      }, (g) => (basisTracked ? pos(g.v(`act[${a}].distributions`).minus(g.v(`basis[${a}].beforeDistributions`))) : ZERO));
      g.def(`basis[${a}].available`, {
        label: `${e.name}: basis available to absorb losses`, form: basisForm, cite: stockKind === 'stockBasis' ? 'Form 7203 lines 10 and 29; IRC 1366(d)(1)' : 'IRC 704(d)',
        formula: 'Basis before distributions − distributions − nondeductible expenses (not below zero)' + (stockKind === 'stockBasis' ? ' + debt basis' : ''),
      }, (g) => pos(pos(g.v(`basis[${a}].beforeDistributions`).minus(g.v(`act[${a}].distributions`))).minus(g.v(`act[${a}].nondeductible`)))
        .plus(stockKind === 'stockBasis' ? c.attrSum(g, 'debtBasis', a) : ZERO));
    }
    defineLayer(g, c, e, 'basis', 'basisSuspended', {
      what: 'basis', cite: stockKind === 'stockBasis' ? 'Form 7203 Part III; IRC 1366(d)' : 'IRC 704(d)', form: basisForm,
      lossIn: `act[${a}].lossCurrent`, lossInQbi: `act[${a}].lossCurrentQbi`, lossInCurQbi: `act[${a}].lossCurrentQbi`,
      capacity: basisTracked ? (g) => g.v(`basis[${a}].available`) : null,
    });
    if (hasBasis) {
      g.def(`basis[${a}].end`, {
        label: `${e.name}: ${stockKind === 'stockBasis' ? 'stock' : 'partner'} basis at year end`, form: basisForm, cite: stockKind === 'stockBasis' ? 'Form 7203 line 15' : 'IRC 705',
        formula: 'Basis after distributions and nondeductible expenses − losses and deductions allowed (not below zero)',
      }, (g) => {
        if (!basisTracked) return ZERO;
        const afterNd = pos(pos(g.v(`basis[${a}].beforeDistributions`).minus(g.v(`act[${a}].distributions`))).minus(g.v(`act[${a}].nondeductible`)));
        return pos(afterNd.minus(g.v(`basis[${a}].lossAllowed`)).minus(g.v(`act[${a}].charitable`)));
      });
      g.def(`basis[${a}].debtEnd`, {
        label: `${e.name}: debt basis at year end`, form: '7203', cite: 'Form 7203 Part II; IRC 1367(b)(2)',
        formula: 'Opening debt basis − losses allowed in excess of stock basis',
      }, (g) => {
        if (stockKind !== 'stockBasis') return ZERO;
        const afterNd = pos(pos(g.v(`basis[${a}].beforeDistributions`).minus(g.v(`act[${a}].distributions`))).minus(g.v(`act[${a}].nondeductible`)));
        const excess = pos(g.v(`basis[${a}].lossAllowed`).plus(g.v(`act[${a}].charitable`)).minus(afterNd));
        return pos(c.attrSum(g, 'debtBasis', a).minus(excess));
      });
    }

    // ---- 3. At-risk -------------------------------------------------------------------------
    const atRiskTracked = c.attrs('atRisk', a).length > 0;
    g.def(`atRisk[${a}].available`, {
      label: `${e.name}: amount at risk`, form: '6198', cite: 'Form 6198 Part II; IRC 465',
      formula: atRiskTracked ? 'Opening amount at risk + contributions + income − distributions (not below zero)' : 'Not limited: no at-risk amount is recorded for this activity',
    }, (g) => (atRiskTracked ? pos(c.attrSum(g, 'atRisk', a).plus(g.v(`act[${a}].contributions`)).plus(pos(g.v(`act[${a}].net`))).minus(g.v(`act[${a}].distributions`))) : ZERO));
    defineLayer(g, c, e, 'atRisk', 'atRiskSuspended', {
      what: 'at-risk rules', cite: 'Form 6198 line 21; IRC 465(a)', form: '6198',
      lossIn: `basis[${a}].lossAllowed`, lossInQbi: `basis[${a}].lossAllowedQbi`, lossInCurQbi: `basis[${a}].lossAllowedCurQbi`,
      capacity: atRiskTracked ? (g) => g.v(`atRisk[${a}].available`) : null,
    });
    g.def(`atRisk[${a}].end`, {
      label: `${e.name}: amount at risk at year end`, form: '6198', cite: 'Form 6198 line 19b',
      formula: 'Amount at risk − loss allowed',
    }, (g) => (atRiskTracked ? pos(g.v(`atRisk[${a}].available`).minus(g.v(`atRisk[${a}].lossAllowed`))) : ZERO));

    // ---- 4. Passive ----------------------------------------------------------------------------
    const passive = isPassive(c, e);
    defineLayer(g, c, e, 'passive', 'passive', {
      what: 'passive activity rules', cite: 'Form 8582; IRC 469(a), (b)', form: '8582',
      lossIn: `atRisk[${a}].lossAllowed`, lossInQbi: `atRisk[${a}].lossAllowedQbi`, lossInCurQbi: `atRisk[${a}].lossAllowedCurQbi`,
      capacity: passive ? (g) => g.v(`pal[${a}].allowedLoss`) : null,
    });

    // ---- Result ---------------------------------------------------------------------------------
    g.def(`act[${a}].taxable`, {
      label: `${e.name}: income or loss reported on the return`, form: e.kind === 'soleProp' ? 'Schedule C' : 'Schedule E',
      cite: e.kind === 'soleProp' ? 'Schedule 1 line 3' : e.kind === 'rental' ? 'Schedule E line 26' : 'Schedule E line 32',
      formula: 'Net income for the year − losses allowed after the basis, at-risk and passive limits (including released prior-year losses)',
    }, (g) => pos(g.v(`act[${a}].net`)).minus(g.v(`passive[${a}].lossAllowed`)));

    g.def(`act[${a}].qbi`, {
      label: `${e.name}: qualified business income after loss limits`, form: '8995-A', cite: 'Treas. Reg. 1.199A-3(b)(1)(iv); Form 8995-A instructions',
      formula: 'QBI income for the year − the current-year QBI loss actually allowed (after the basis, at-risk and passive limits)',
    }, (g) => pos(g.v(`act[${a}].qbiBase`)).minus(g.v(`passive[${a}].lossAllowedCurQbi`)));

    g.def(`act[${a}].qbiReleased`, {
      label: `${e.name}: prior-year suspended QBI loss released this year`, form: '8995-A', cite: 'Form 8995-A Schedule C line 2 / Form 8995 line 3; Treas. Reg. 1.199A-3(b)(1)(iv)',
      formula: 'QBI part of previously suspended losses allowed this year (oldest first). Reported with the QBI loss carryforward, not as current-year QBI.',
    }, (g) => pos(g.v(`passive[${a}].lossAllowedQbi`).minus(g.v(`passive[${a}].lossAllowedCurQbi`))));
  }

  definePassive(g, c);
}

interface LayerSpec {
  what: string; cite: string; form: string;
  lossIn: string; lossInQbi: string;
  /** QBI part of the incoming loss that arose this year (not released from an earlier layer's pool). */
  lossInCurQbi: string;
  /** null = this limit does not apply to the activity. */
  capacity: ((g: Graph) => Decimal) | null;
}

function defineLayer(g: Graph, c: Ctx, e: Entity, name: string, pool: AttrKind, spec: LayerSpec): void {
  const a = e.id;
  const k = `${name}[${a}]`;
  g.def(`${k}.prior`, { label: `${e.name}: loss suspended by ${spec.what} in earlier years`, form: spec.form, cite: spec.cite, formula: 'Opening balance from the attributes ledger' },
    (g) => c.attrSum(g, pool, a));
  g.def(`${k}.priorQbi`, { label: `${e.name}: QBI part of that suspended loss`, form: spec.form, cite: 'Treas. Reg. 1.199A-3(b)(1)(iv)', formula: 'Opening balance from the attributes ledger (losses from before 2018 are not QBI)' },
    (g) => min(c.attrSum(g, pool, a, 'qbi'), g.v(`${k}.prior`)));
  g.def(`${k}.lossAllowed`, {
    label: `${e.name}: loss allowed after ${spec.what}`, form: spec.form, cite: spec.cite,
    formula: spec.capacity ? 'Smaller of (loss reaching this limit + prior suspended loss) and the amount the limit allows' : 'Loss reaching this limit + prior suspended loss (this limit does not restrict the activity)',
  }, (g) => {
    const total = g.v(spec.lossIn).plus(g.v(`${k}.prior`));
    return spec.capacity ? min(total, pos(spec.capacity(g))) : total;
  });
  g.def(`${k}.lossAllowedQbi`, { label: `${e.name}: QBI part of the loss allowed after ${spec.what}`, form: '8995-A', cite: 'Treas. Reg. 1.199A-3(b)(1)(iv) (first-in, first-out)', formula: 'Prior-year suspended losses are used first; each keeps its own QBI share' },
    (g) => qbiOfAllowed(g.v(`${k}.lossAllowed`), g.v(`${k}.prior`), g.v(`${k}.priorQbi`), g.v(spec.lossIn), g.v(spec.lossInQbi)));
  g.def(`${k}.lossAllowedCurQbi`, { label: `${e.name}: current-year QBI loss allowed after ${spec.what}`, form: '8995-A', cite: 'Form 8995-A Schedule C line 1 vs. line 2', formula: 'The part of the allowed QBI loss that arose this year. Released prior-year losses are reported on the carryforward line instead.' },
    (g) => {
      const allowed = g.v(`${k}.lossAllowed`);
      const cur = g.v(spec.lossIn);
      const curUsed = allowed.minus(min(g.v(`${k}.prior`), allowed));
      return cur.gt(0) ? curUsed.times(g.v(spec.lossInCurQbi)).div(cur) : ZERO;
    });
  g.def(`${k}.suspended`, { label: `${e.name}: loss suspended by ${spec.what}, carried forward`, form: spec.form, cite: spec.cite, formula: 'Loss reaching this limit + prior suspended loss − loss allowed' },
    (g) => g.v(spec.lossIn).plus(g.v(`${k}.prior`)).minus(g.v(`${k}.lossAllowed`)));
  g.def(`${k}.suspendedQbi`, { label: `${e.name}: QBI part of the loss carried forward`, form: '8995-A', cite: 'Treas. Reg. 1.199A-3(b)(1)(iv)', formula: 'QBI in the losses reaching this limit − QBI in the losses allowed' },
    (g) => pos(g.v(spec.lossInQbi).plus(g.v(`${k}.priorQbi`)).minus(g.v(`${k}.lossAllowedQbi`))));
}

function definePassive(g: Graph, c: Ctx): void {
  const passives = c.entities.filter((e) => isPassive(c, e));
  const income = (g: Graph, e: Entity) => pos(g.v(`act[${e.id}].net`));
  const loss = (g: Graph, e: Entity) => g.v(`atRisk[${e.id}].lossAllowed`).plus(g.v(`passive[${e.id}].prior`));
  const netOf = (g: Graph, e: Entity) => income(g, e).minus(loss(g, e));

  g.def('pal.reActiveNet', {
    label: 'Rental real estate with active participation: net income or loss', form: '8582', cite: 'Form 8582 Part I line 1d',
    formula: 'Income − current-year losses − prior-year unallowed losses of those rentals',
  }, (g) => sum(passives.filter(isActiveRental).map((e) => netOf(g, e))));
  g.def('pal.otherNet', {
    label: 'All other passive activities: net income or loss', form: '8582', cite: 'Form 8582 Part I line 2d',
    formula: 'Income − current-year losses − prior-year unallowed losses of the other passive activities',
  }, (g) => sum(passives.filter((e) => !isActiveRental(e)).map((e) => netOf(g, e))));
  g.def('pal.total', {
    label: 'Total passive income or loss', form: '8582', cite: 'Form 8582 Part I line 3', formula: 'Line 1d + line 2d. If zero or more, all passive losses are allowed.',
  }, (g) => g.v('pal.reActiveNet').plus(g.v('pal.otherNet')));
  g.def('pal.magi', {
    label: 'Modified adjusted gross income for the rental loss allowance', form: '8582', cite: 'Form 8582 line 6 and instructions',
    formula: 'AGI figured without passive losses, taxable Social Security, the IRA deduction, and the deduction for half of self-employment tax',
  }, (g) => g.v('f1040.wages').plus(g.v('f1040.taxableInterest')).plus(g.v('f1040.ordinaryDividends')).plus(g.v('f1040.iraTaxable'))
    .plus(g.v('f1040.pensionsTaxable')).plus(g.v('f1040.capitalGain')).plus(g.v('sch1.otherGains')).plus(g.v('sch1.otherIncomeBeforeEbl'))
    .plus(sum(c.entities.filter((e) => !isPassive(c, e)).map((e) => g.v(`act[${e.id}].taxable`))))
    .plus(sum(c.entities.map((e) => g.v(`act[${e.id}].guaranteed`))))
    .minus(g.v('sch1.seRetirement')).minus(g.v('sch1.seHealth')).minus(g.v('sch1.hsa')).minus(g.v('sch1.otherAdjustments')));
  g.def('pal.specialAllowance', {
    label: 'Special allowance for rental real estate losses', form: '8582', cite: 'Form 8582 Part II lines 4–9; IRC 469(i)',
    formula: 'Smaller of the rental loss and the allowance. The allowance is $25,000, reduced by 50% of modified AGI over $100,000 (gone at $150,000); zero for married filing separately who lived together.',
  }, (g) => {
    const total = g.v('pal.total');
    const re = g.v('pal.reActiveNet');
    if (total.gte(0) || re.gte(0)) return ZERO;
    const line4 = min(re.neg(), total.neg());
    if (c.fs === 'mfs') return ZERO;
    const line7 = pos(g.lawv('passive.phaseoutEnd').minus(g.v('pal.magi')));
    const line8 = min(line7.times('0.5'), g.lawv('passive.specialAllowance'));
    return min(line4, line8);
  });
  g.def('pal.totalLossAllowed', {
    label: 'Total passive losses allowed this year', form: '8582', cite: 'Form 8582 Part III line 11',
    formula: 'If total passive income or loss is zero or more: all losses. Otherwise: passive income + special allowance.',
  }, (g) => {
    const allLoss = sum(passives.map((e) => loss(g, e)));
    if (g.v('pal.total').gte(0)) return allLoss;
    return min(allLoss, sum(passives.map((e) => income(g, e))).plus(g.v('pal.specialAllowance')));
  });
  g.def('pal.unallowed', {
    label: 'Total passive losses not allowed this year', form: '8582', cite: 'Form 8582 Worksheet 5 (Part VII)', formula: 'All passive losses − losses allowed',
  }, (g) => sum(passives.map((e) => loss(g, e))).minus(g.v('pal.totalLossAllowed')));

  for (const e of passives) {
    const a = e.id;
    g.def(`pal[${a}].allowance`, {
      label: `${e.name}: share of the rental special allowance`, form: '8582', cite: 'Form 8582 Worksheet 4 (Part VI)',
      formula: 'Special allowance × this rental’s net loss ÷ total net loss of rentals with active participation',
    }, (g) => {
      if (!isActiveRental(e)) return ZERO;
      const mine = pos(netOf(g, e).neg());
      const all = sum(passives.filter(isActiveRental).map((x) => pos(netOf(g, x).neg())));
      return all.isZero() ? ZERO : g.v('pal.specialAllowance').times(mine).div(all);
    });
    g.def(`pal[${a}].unallowed`, {
      label: `${e.name}: passive loss not allowed this year`, form: '8582', cite: 'Form 8582 Worksheet 5 (Part VII)',
      formula: 'Total unallowed loss × this activity’s net loss after its allowance ÷ the same for all activities with a net loss',
    }, (g) => {
      const base = (x: Entity) => pos(pos(netOf(g, x).neg()).minus(g.v(`pal[${x.id}].allowance`)));
      const all = sum(passives.map(base));
      return all.isZero() ? ZERO : g.v('pal.unallowed').times(base(e)).div(all);
    });
    g.def(`pal[${a}].allowedLoss`, {
      label: `${e.name}: passive loss allowed this year`, form: '8582', cite: 'Form 8582 Worksheet 6 (Part VIII)',
      formula: 'Current-year loss + prior-year unallowed loss − loss not allowed',
    }, (g) => pos(loss(g, e).minus(g.v(`pal[${a}].unallowed`))));
  }
}
export { max, D };
