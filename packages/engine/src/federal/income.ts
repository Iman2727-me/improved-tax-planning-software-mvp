/**
 * Form 1040 income and adjustments: wages, interest, dividends, retirement income, capital gains
 * (Schedule D), business sales (Form 6252), self-employment tax (Schedule SE), self-employed
 * retirement and health insurance, Social Security taxability, and adjusted gross income.
 */
import { D, Decimal, ZERO, max, min, pos, sum } from '../decimal.ts';
import type { Graph } from '../graph.ts';
import type { Person } from '../types.ts';
import type { Ctx } from './ctx.ts';

/** Reached age 70½ by the end of the year (qualified charitable distributions). */
function reached70Half(p: Person, year: number): boolean {
  const [y, m] = p.dob.split('-').map(Number) as [number, number, number];
  const age = year - y;
  return age > 70 || (age === 70 && m <= 6);
}

export function defineIncome(g: Graph, c: Ctx): void {
  const f = c.facts;
  const w2s = f.w2s ?? [];
  const officersOf = (pid: string) => c.scorps.flatMap((e) => e.officers.filter((o) => o.id === pid).map((o) => ({ e, o })));
  const allOfficers = c.scorps.flatMap((e) => e.officers.map((o) => ({ e, o })));

  // ---- Wages ------------------------------------------------------------------------------------
  g.def('f1040.wages', {
    label: 'Wages, salaries, tips', form: '1040', cite: 'Form 1040 line 1a (2025)',
    formula: 'W-2 box 1 from outside employers + W-2 box 1 from S corporations the household owns',
  }, (g) => sum(w2s.map((w) => g.in(`w2s[${w.id}].wages`, `W-2 wages: ${w.employer}`))).plus(sum(allOfficers.map(({ e, o }) => g.v(`off[${e.id}:${o.id}].box1`)))));

  // ---- Interest and dividends -------------------------------------------------------------------
  g.def('f1040.taxExemptInterest', { label: 'Tax-exempt interest', form: '1040', cite: 'Form 1040 line 2a', formula: 'Municipal bond interest + tax-exempt income passed through on K-1s' },
    (g) => sum((f.interest ?? []).map((i) => g.in(`interest[${i.id}].taxExempt`, `Tax-exempt interest: ${i.payer}`))).plus(sum(c.entities.map((e) => g.v(`act[${e.id}].taxExemptIncome`)))));
  g.def('f1040.taxableInterest', { label: 'Taxable interest', form: '1040', cite: 'Form 1040 line 2b; Schedule B line 4', formula: 'Form 1099-INT interest + K-1 interest + interest received on installment sale notes' },
    (g) => sum((f.interest ?? []).map((i) => g.in(`interest[${i.id}].amount`, `Interest: ${i.payer}`)))
      .plus(sum(c.entities.map((e) => g.v(`act[${e.id}].interestIncome`))))
      .plus(sum((f.sales ?? []).map((s) => g.v(`sale[${s.id}].interestIncome`)))));
  g.def('f1040.qualifiedDividends', { label: 'Qualified dividends', form: '1040', cite: 'Form 1040 line 3a', formula: 'Form 1099-DIV box 1b + K-1 qualified dividends' },
    (g) => sum((f.dividends ?? []).map((d) => g.in(`dividends[${d.id}].qualified`, `Qualified dividends: ${d.payer}`))).plus(sum(c.entities.map((e) => g.v(`act[${e.id}].qualifiedDividends`)))));
  g.def('f1040.ordinaryDividends', { label: 'Ordinary dividends', form: '1040', cite: 'Form 1040 line 3b; Schedule B line 6', formula: 'Form 1099-DIV box 1a + K-1 ordinary dividends' },
    (g) => sum((f.dividends ?? []).map((d) => g.in(`dividends[${d.id}].ordinary`, `Ordinary dividends: ${d.payer}`))).plus(sum(c.entities.map((e) => g.v(`act[${e.id}].ordinaryDividends`)))));

  // ---- IRAs, RMDs, Roth conversions, QCDs -------------------------------------------------------
  const ret = f.retirement ?? {};
  for (const p of c.filers) {
    const accts = (ret.accounts ?? []).filter((a) => a.personId === p.id && a.kind === 'traditionalIra');
    const dists = (ret.distributions ?? []).filter((d) => d.personId === p.id && d.kind === 'ira');
    const convs = (ret.conversions ?? []).filter((x) => x.personId === p.id);
    const k = `ira[${p.id}]`;
    g.def(`${k}.balanceStart`, { label: `${p.name}: traditional IRA balance, prior December 31`, form: '5498', cite: 'Pub. 590-B', formula: 'Sum of traditional IRA balances at the end of last year' },
      (g) => sum(accts.map((a) => g.in(`retirement.accounts[${a.id}].balanceStart`, `${p.name}: IRA balance at prior year end`))));
    g.def(`${k}.rmd`, {
      label: `${p.name}: required minimum distribution`, form: '5329', cite: 'IRC 401(a)(9); Pub. 590-B Appendix B Table III (Uniform Lifetime)',
      formula: 'Prior year-end balance ÷ the Uniform Lifetime Table factor for the age reached this year. Zero before the required beginning age (73; 75 if born 1960 or later).',
    }, (g) => {
      const age = c.age(p);
      const birthYear = Number(p.dob.slice(0, 4));
      const start = birthYear >= 1960 ? g.lawv('rmd.startAgeBorn1960Plus') : g.lawv('rmd.startAge');
      if (start.gt(age)) return ZERO;
      const table = g.lawTable<Record<string, string>>('rmd.uniformLifetimeTable');
      const factor = table[String(Math.min(age, 120))];
      if (!factor) return ZERO;
      return g.v(`${k}.balanceStart`).div(factor);
    });
    g.def(`${k}.distributions`, {
      label: `${p.name}: traditional IRA distributions`, form: '1099-R', cite: 'Form 1040 line 4a',
      formula: ret.autoRmd ? 'Larger of the distributions planned and the required minimum distribution' : 'Distributions taken (Form 1099-R box 1)',
    }, (g) => {
      const planned = sum(dists.map((d) => g.in(`retirement.distributions[${d.id}].gross`, `${p.name}: IRA distribution`)));
      return ret.autoRmd ? max(planned, g.v(`${k}.rmd`)) : planned;
    });
    g.def(`${k}.conversions`, { label: `${p.name}: Roth conversions`, form: '8606', cite: 'Form 8606 line 8; IRC 408A(d)(3)', formula: 'Amounts moved from a traditional IRA to a Roth IRA this year' },
      (g) => sum(convs.map((x) => g.in(`retirement.conversions[${x.id}].amount`, `${p.name}: Roth conversion`))));
    g.def(`${k}.qcd`, {
      label: `${p.name}: qualified charitable distributions`, form: '1040', cite: 'IRC 408(d)(8); Form 1040 line 4 instructions',
      formula: 'IRA money sent directly to charity, age 70½ or older: smaller of the amount given, the annual limit, and the distributions. Excluded from income and counts toward the RMD.',
    }, (g) => {
      if (!reached70Half(p, c.year)) return ZERO;
      const asked = sum(dists.map((d) => g.in(`retirement.distributions[${d.id}].qcd`, `${p.name}: gift to charity from IRA`)));
      return min(asked, g.lawv('qcdLimit'), g.v(`${k}.distributions`));
    });
    g.def(`${k}.basisRecovered`, {
      label: `${p.name}: nontaxable return of IRA basis`, form: '8606', cite: 'Form 8606 lines 6–13 (pro-rata rule)',
      formula: 'After-tax basis × (distributions + conversions) ÷ (year-end value + distributions + conversions)',
    }, (g) => {
      const basis = sum(accts.map((a) => g.in(`retirement.accounts[${a.id}].basis`, `${p.name}: IRA after-tax basis`)));
      if (basis.isZero()) return ZERO;
      const out = g.v(`${k}.distributions`).minus(g.v(`${k}.qcd`)).plus(g.v(`${k}.conversions`));
      const hasEnd = accts.some((a) => a.balanceEnd !== undefined);
      const denom = hasEnd
        ? sum(accts.map((a) => g.in(`retirement.accounts[${a.id}].balanceEnd`, `${p.name}: IRA balance at year end`))).plus(out)
        : max(g.v(`${k}.balanceStart`), out);
      if (denom.lte(0)) return ZERO;
      return min(basis, basis.times(out).div(denom));
    });
    g.def(`${k}.taxable`, { label: `${p.name}: taxable IRA distributions`, form: '1040', cite: 'Form 1040 line 4b', formula: 'Distributions − qualified charitable distributions + Roth conversions − return of basis' },
      (g) => pos(g.v(`${k}.distributions`).minus(g.v(`${k}.qcd`)).plus(g.v(`${k}.conversions`)).minus(g.v(`${k}.basisRecovered`))));
    g.def(`${k}.rmdShortfall`, { label: `${p.name}: required distribution not yet taken`, form: '5329', cite: 'IRC 4974', formula: 'Required minimum distribution − distributions taken (a shortfall is subject to an excise tax, not computed here)' },
      (g) => pos(g.v(`${k}.rmd`).minus(g.v(`${k}.distributions`))));
  }
  g.def('f1040.iraGross', { label: 'IRA distributions', form: '1040', cite: 'Form 1040 line 4a', formula: 'All traditional IRA distributions and Roth conversions' },
    (g) => sum(c.filers.map((p) => g.v(`ira[${p.id}].distributions`).plus(g.v(`ira[${p.id}].conversions`)))));
  g.def('f1040.iraTaxable', { label: 'IRA distributions, taxable amount', form: '1040', cite: 'Form 1040 line 4b', formula: 'Sum of each person’s taxable IRA amount' },
    (g) => sum(c.filers.map((p) => g.v(`ira[${p.id}].taxable`))));
  const pensions = (ret.distributions ?? []).filter((d) => d.kind === 'pension');
  g.def('f1040.pensionsTaxable', { label: 'Pensions and annuities, taxable amount', form: '1040', cite: 'Form 1040 line 5b', formula: 'Form 1099-R box 2a for pensions (box 1 when no taxable amount is given)' },
    (g) => sum(pensions.map((d) => (d.taxable !== undefined ? g.in(`retirement.distributions[${d.id}].taxable`, 'Pension: taxable amount') : g.in(`retirement.distributions[${d.id}].gross`, 'Pension: gross distribution')))));

  // ---- Business or property sales (Form 6252) ----------------------------------------------------
  for (const s of f.sales ?? []) {
    const k = `sale[${s.id}]`;
    const pre = `sales[${s.id}]`;
    const n = c.year - s.saleYear; // 0 in the year of sale
    const term = Math.max(1, s.noteYears ?? 1);
    const price = (g: Graph) => g.in(`${pre}.sellingPrice`, `${s.description}: selling price`);
    const down = (g: Graph) => g.in(`${pre}.downPayment`, `${s.description}: cash received in the year of sale`);
    g.def(`${k}.totalGain`, { label: `${s.description}: total gain on sale`, form: '6252', cite: 'Form 6252 lines 5–14 (lump sum: Form 8949 / Schedule D)', formula: 'Selling price − basis − selling expenses' },
      (g) => price(g).minus(g.in(`${pre}.basis`, `${s.description}: adjusted basis`)).minus(g.in(`${pre}.sellingExpenses`, `${s.description}: selling expenses`)));
    g.def(`${k}.recapture`, { label: `${s.description}: depreciation recapture taxed as ordinary income`, form: '4797', cite: 'Form 6252 line 12; IRC 453(i), 1245', formula: 'All recapture is taxed in the year of sale, even on the installment method' },
      (g) => (n === 0 ? g.in(`${pre}.recapture`, `${s.description}: depreciation recapture`) : ZERO));
    g.def(`${k}.grossProfitPct`, { label: `${s.description}: gross profit percentage`, form: '6252', unit: 'rate', cite: 'Form 6252 line 19', formula: '(Total gain − recapture) ÷ selling price' },
      (g) => { const p = price(g); return p.isZero() ? ZERO : pos(g.v(`${k}.totalGain`).minus(g.in(`${pre}.recapture`, `${s.description}: depreciation recapture`))).div(p); });
    g.def(`${k}.payments`, { label: `${s.description}: principal received this year`, form: '6252', cite: 'Form 6252 line 21', formula: s.method === 'lump' ? 'Entire price in the year of sale' : 'Year of sale: cash down payment. Later years: the note balance ÷ number of years.' },
      (g) => {
        if (s.method === 'lump') return n === 0 ? price(g) : ZERO;
        if (n === 0) return down(g);
        if (n >= 1 && n <= term) return price(g).minus(down(g)).div(term);
        return ZERO;
      });
    g.def(`${k}.gainRecognized`, { label: `${s.description}: capital gain taxed this year`, form: '6252', cite: 'Form 6252 line 24; IRC 453(c)', formula: 'Principal received × gross profit percentage' },
      (g) => (n < 0 ? ZERO : g.v(`${k}.payments`).times(g.v(`${k}.grossProfitPct`))));
    g.def(`${k}.interestIncome`, { label: `${s.description}: interest received on the note`, form: 'Schedule B', cite: 'IRC 483, 1274', formula: 'Note balance at the start of the year × the note’s interest rate' },
      (g) => {
        if (s.method === 'lump' || n < 1 || n > term) return ZERO;
        const principal = price(g).minus(down(g));
        const bal = principal.times(D(term - (n - 1)).div(term));
        return bal.times(g.in(`${pre}.noteRate`, `${s.description}: note interest rate`));
      });
    g.def(`${k}.deferredGain`, { label: `${s.description}: gain still to be taxed in later years`, form: '6252', cite: 'Form 6252', formula: 'Total capital gain − gain taxed through this year' },
      (g) => {
        if (s.method === 'lump' || n < 0) return ZERO;
        const principal = price(g).minus(down(g));
        const paid = down(g).plus(principal.times(Math.min(Math.max(n, 0), term)).div(term));
        return pos(pos(g.v(`${k}.totalGain`).minus(g.in(`${pre}.recapture`, `${s.description}: depreciation recapture`))).minus(paid.times(g.v(`${k}.grossProfitPct`))));
      });
  }

  // ---- Capital gains (Schedule D) ----------------------------------------------------------------
  const txns = f.capitalTxns ?? [];
  const gainOf = (g: Graph, id: string, d: string) => g.in(`capitalTxns[${id}].proceeds`, `${d}: proceeds`).minus(g.in(`capitalTxns[${id}].basis`, `${d}: cost basis`));
  g.def('f4797.net1231', { label: 'Net sec. 1231 gain or loss', form: '4797', cite: 'Form 4797 Part I line 7', formula: 'Sum of K-1 sec. 1231 amounts. A net gain is long-term capital gain; a net loss is an ordinary loss.' },
    (g) => sum(c.entities.map((e) => g.v(`act[${e.id}].sec1231`))));
  g.def('schD.shortTerm', { label: 'Net short-term capital gain or loss', form: 'Schedule D', cite: 'Schedule D line 7', formula: 'Short-term sales + K-1 short-term gains − short-term loss carried over' },
    (g) => sum(txns.filter((t) => t.term === 'short').map((t) => gainOf(g, t.id, t.description)))
      .plus(sum(c.entities.map((e) => g.v(`act[${e.id}].capGainShort`)))).minus(c.attrSum(g, 'capLossShort')));
  g.def('schD.longTerm', { label: 'Net long-term capital gain or loss', form: 'Schedule D', cite: 'Schedule D line 15', formula: 'Long-term sales + capital gain distributions + K-1 long-term gains + net sec. 1231 gain + business sale gain + gain from distributions over basis − long-term loss carried over' },
    (g) => sum(txns.filter((t) => t.term === 'long').map((t) => gainOf(g, t.id, t.description)))
      .plus(sum((f.dividends ?? []).map((d) => g.in(`dividends[${d.id}].capGainDist`, `Capital gain distributions: ${d.payer}`))))
      .plus(sum(c.entities.map((e) => g.v(`act[${e.id}].capGainLong`))))
      .plus(pos(g.v('f4797.net1231')))
      .plus(sum((f.sales ?? []).map((s) => g.v(`sale[${s.id}].gainRecognized`))))
      .plus(sum(c.entities.filter((e) => e.kind !== 'soleProp' && e.kind !== 'rental').map((e) => g.v(`basis[${e.id}].distributionGain`))))
      .minus(c.attrSum(g, 'capLossLong')));
  g.def('schD.net', { label: 'Net capital gain or loss', form: 'Schedule D', cite: 'Schedule D line 16', formula: 'Short-term + long-term' },
    (g) => g.v('schD.shortTerm').plus(g.v('schD.longTerm')));
  g.def('f1040.capitalGain', { label: 'Capital gain or loss', form: '1040', cite: 'Form 1040 line 7; Schedule D line 21; IRC 1211(b)', formula: 'Net gain in full; a net loss is limited to $3,000 ($1,500 married filing separately)' },
    (g) => { const n = g.v('schD.net'); return n.gte(0) ? n : min(n.neg(), g.lawv(`capitalLossLimit.${c.fs === 'mfs' ? 'mfs' : 'other'}`)).neg(); });
  g.def('schD.netCapitalGain', { label: 'Net capital gain (long-term gain not offset by short-term loss)', form: 'Schedule D', cite: 'Schedule D lines 15 and 16; IRC 1222(11)', formula: 'Smaller of the net long-term gain and the overall net gain, if both are gains; otherwise zero' },
    (g) => { const lt = g.v('schD.longTerm'); const net = g.v('schD.net'); return lt.gt(0) && net.gt(0) ? min(lt, net) : ZERO; });
  g.def('schD.gain28', { label: '28% rate gain (collectibles)', form: 'Schedule D', cite: 'Schedule D line 18', formula: 'Collectibles gain entered on sales' },
    (g) => sum(txns.map((t) => g.in(`capitalTxns[${t.id}].gain28`, `${t.description}: 28% rate gain`))));
  g.def('schD.unrecaptured1250', { label: 'Unrecaptured sec. 1250 gain', form: 'Schedule D', cite: 'Schedule D line 19', formula: 'Real estate depreciation taxed at a maximum 25% rate (sales and, for business sales, the year of sale)' },
    (g) => sum(txns.map((t) => g.in(`capitalTxns[${t.id}].unrecaptured1250`, `${t.description}: unrecaptured sec. 1250 gain`)))
      .plus(sum((f.sales ?? []).filter((s) => s.saleYear === c.year).map((s) => min(g.in(`sales[${s.id}].unrecaptured1250`, `${s.description}: unrecaptured sec. 1250 gain`), g.v(`sale[${s.id}].gainRecognized`))))));

  // ---- Self-employment tax (Schedule SE), per person ---------------------------------------------
  for (const p of c.filers) {
    const k = `se[${p.id}]`;
    const mySoleProps = c.soleProps.filter((e) => e.ownerId === p.id);
    const myPartnerships = c.partnerships.filter((e) => c.hhOwners(e).some((o) => o.id === p.id));
    const myExternals = c.externals.filter((e) => e.ownerId === p.id);
    g.def(`${k}.netProfit`, {
      label: `${p.name}: net profit from self-employment`, form: 'Schedule SE', cite: 'Schedule SE line 2; IRC 1402(a)',
      formula: 'Schedule C net profit + partnership self-employment earnings (K-1 box 14) − sec. 179 allowed on those earnings',
    }, (g) => sum(mySoleProps.map((e) => g.v(`act[${e.id}].net`)))
      .plus(sum(myPartnerships.map((e) => {
        const hh = g.v(`act[${e.id}].pct`);
        const mine = g.in(`entities[${e.id}].owners[${p.id}].pct`, `${e.name}: profit share`);
        const s179 = hh.isZero() ? ZERO : g.v(`act[${e.id}].sec179Allowed`).times(mine).div(hh);
        return g.v(`k1[${e.id}:${p.id}].seEarnings`).minus(s179);
      })))
      .plus(sum(myExternals.map((e) => g.in(`entities[${e.id}].k1.seEarnings`, `${e.name} K-1: self-employment earnings`)))));
    g.def(`${k}.netEarnings`, {
      label: `${p.name}: net earnings from self-employment`, form: 'Schedule SE', cite: 'Schedule SE lines 4a–6',
      formula: 'Net profit × 92.35%. If less than $400, no self-employment tax is due.',
    }, (g) => { const ne = pos(g.v(`${k}.netProfit`)).times(g.lawv('se.netEarningsFactor')); return ne.lt(400) ? ZERO : ne; });
    g.def(`${k}.w2SsWages`, {
      label: `${p.name}: Social Security wages from W-2s`, form: 'Schedule SE', cite: 'Schedule SE line 8a',
      formula: 'W-2 box 3 from all employers, including the household’s own S corporations',
    }, (g) => sum(w2s.filter((w) => w.personId === p.id).map((w) => (w.ssWages !== undefined ? g.in(`w2s[${w.id}].ssWages`, `W-2 Social Security wages: ${w.employer}`) : min(g.in(`w2s[${w.id}].wages`, `W-2 wages: ${w.employer}`), g.lawv('ss.wageBase')))))
      .plus(sum(officersOf(p.id).map(({ e, o }) => g.v(`off[${e.id}:${o.id}].ssWages`)))));
    g.def(`${k}.medicareWages`, {
      label: `${p.name}: Medicare wages from W-2s`, form: '8959', cite: 'Form 8959 line 1; W-2 box 5',
      formula: 'W-2 box 5 from all employers',
    }, (g) => sum(w2s.filter((w) => w.personId === p.id).map((w) => (w.medicareWages !== undefined ? g.in(`w2s[${w.id}].medicareWages`, `W-2 Medicare wages: ${w.employer}`) : g.in(`w2s[${w.id}].wages`, `W-2 wages: ${w.employer}`))))
      .plus(sum(officersOf(p.id).map(({ e, o }) => g.v(`off[${e.id}:${o.id}].wages`)))));
    g.def(`${k}.tax`, {
      label: `${p.name}: self-employment tax`, form: 'Schedule SE', cite: 'Schedule SE lines 7–12; IRC 1401',
      formula: '12.4% of net earnings up to the Social Security wage base (reduced by W-2 Social Security wages) + 2.9% of all net earnings',
    }, (g) => {
      const ne = g.v(`${k}.netEarnings`);
      const room = pos(g.lawv('ss.wageBase').minus(g.v(`${k}.w2SsWages`)));
      return min(ne, room).times(g.lawv('se.ssRate')).plus(ne.times(g.lawv('se.medicareRate')));
    });
    g.def(`${k}.deduction`, { label: `${p.name}: deductible part of self-employment tax`, form: 'Schedule SE', cite: 'Schedule SE line 13; IRC 164(f)', formula: 'Self-employment tax × 50%' },
      (g) => g.v(`${k}.tax`).times('0.5'));
  }
  g.def('sch2.seTax', { label: 'Self-employment tax', form: 'Schedule 2', cite: 'Schedule 2 line 4', formula: 'Sum of each person’s Schedule SE tax' },
    (g) => sum(c.filers.map((p) => g.v(`se[${p.id}].tax`))));
  g.def('sch1.halfSeTax', { label: 'Deductible part of self-employment tax', form: 'Schedule 1', cite: 'Schedule 1 line 15', formula: 'Sum of each person’s deduction' },
    (g) => sum(c.filers.map((p) => g.v(`se[${p.id}].deduction`))));

  // Half of SE tax attributable to each self-employment business (reduces that business's QBI).
  const seSources = [...c.soleProps.map((e) => ({ e, pid: e.ownerId })), ...c.partnerships.flatMap((e) => c.hhOwners(e).map((o) => ({ e, pid: o.id })))];
  const seIncomeOf = (g: Graph, e: (typeof seSources)[number]['e'], pid: string) =>
    pos(e.kind === 'soleProp' ? g.v(`act[${e.id}].net`) : g.v(`k1[${e.id}:${pid}].seEarnings`));
  for (const e of [...c.soleProps, ...c.partnerships]) {
    g.def(`ent[${e.id}].halfSeTax`, {
      label: `${e.name}: share of the self-employment tax deduction`, form: '8995-A', cite: 'Treas. Reg. 1.199A-3(b)(1)(vi)',
      formula: 'Each owner’s deduction × this business’s self-employment income ÷ that owner’s total self-employment income',
    }, (g) => sum(seSources.filter((s) => s.e.id === e.id).map(({ pid }) => {
      const total = sum(seSources.filter((s) => s.pid === pid).map((s) => seIncomeOf(g, s.e, pid)));
      return total.isZero() ? ZERO : g.v(`se[${pid}].deduction`).times(seIncomeOf(g, e, pid)).div(total);
    })));
  }

  // ---- Self-employed retirement plans (sole proprietors) -----------------------------------------
  for (const e of c.soleProps) {
    const pre = `entities[${e.id}].retirement`;
    const owner = c.facts.people.find((p) => p.id === e.ownerId);
    const plan = e.retirement?.plan ?? 'none';
    g.def(`ret[${e.id}].netEarnings`, { label: `${e.name}: earnings available for retirement contributions`, form: 'Pub. 560', cite: 'Pub. 560, Deduction Worksheet for Self-Employed', formula: 'Net profit − deductible half of self-employment tax' },
      (g) => pos(g.v(`act[${e.id}].net`).minus(g.v(`ent[${e.id}].halfSeTax`))));
    g.def(`ret[${e.id}].deferral`, { label: `${e.name}: solo 401(k) employee deferral allowed`, form: 'Schedule 1', cite: 'IRC 402(g), 414(v)', formula: 'Smaller of the amount requested, the deferral limit (plus catch-up), and earnings' },
      (g) => {
        if (plan !== 'solo401k') return ZERO;
        const age = owner ? c.age(owner) : 0;
        let limit = g.lawv('retirement.deferral401k');
        if (age >= 60 && age <= 63) limit = limit.plus(g.lawv('retirement.catchUp60to63'));
        else if (age >= 50) limit = limit.plus(g.lawv('retirement.catchUp50'));
        return min(g.in(`${pre}.employeeDeferral`, `${e.name}: 401(k) deferral requested`), limit, g.v(`ret[${e.id}].netEarnings`));
      });
    g.def(`ret[${e.id}].employerMax`, { label: `${e.name}: maximum employer (profit-sharing or SEP) contribution`, form: 'Pub. 560', cite: 'IRC 404(a)(8), 415(c); Pub. 560 rate table', formula: '20% of (net profit − half of self-employment tax), not more than the annual additions limit minus the regular deferral' },
      (g) => {
        if (plan !== 'sep' && plan !== 'solo401k') return ZERO;
        const regular = min(g.v(`ret[${e.id}].deferral`), g.lawv('retirement.deferral401k'));
        return min(g.v(`ret[${e.id}].netEarnings`).times('0.2'), pos(g.lawv('retirement.limit415c').minus(regular)));
      });
    g.def(`ret[${e.id}].deduction`, { label: `${e.name}: self-employed retirement deduction`, form: 'Schedule 1', cite: 'Schedule 1 line 16', formula: 'Deferral allowed + smaller of the employer contribution requested and the maximum + defined benefit contribution' },
      (g) => g.v(`ret[${e.id}].deferral`)
        .plus(min(g.in(`${pre}.employerContribution`, `${e.name}: employer contribution requested`), g.v(`ret[${e.id}].employerMax`)))
        .plus(plan === 'definedBenefit' ? g.in(`${pre}.definedBenefit`, `${e.name}: defined benefit contribution`) : ZERO));
  }
  g.def('sch1.seRetirement', { label: 'Self-employed SEP, SIMPLE and qualified plans', form: 'Schedule 1', cite: 'Schedule 1 line 16', formula: 'Sum over sole proprietorships' },
    (g) => sum(c.soleProps.map((e) => g.v(`ret[${e.id}].deduction`))));

  // ---- Self-employed health insurance (Form 7206) ------------------------------------------------
  const sehiNodes: string[] = [];
  for (const e of c.soleProps) {
    const id = `sehi[${e.id}].deduction`; sehiNodes.push(id);
    g.def(id, { label: `${e.name}: self-employed health insurance deduction`, form: '7206', cite: 'Form 7206; IRC 162(l)', formula: 'Smaller of premiums paid and (net profit − half of SE tax − retirement deduction)' },
      (g) => min(g.in(`entities[${e.id}].healthInsurance`, `${e.name}: health insurance premiums`), pos(g.v(`act[${e.id}].net`).minus(g.v(`ent[${e.id}].halfSeTax`)).minus(g.v(`ret[${e.id}].deduction`)))));
  }
  for (const { e, o } of allOfficers) {
    const id = `sehi[${e.id}:${o.id}].deduction`; sehiNodes.push(id);
    g.def(id, { label: `${e.name}: health insurance deduction for the shareholder-employee`, form: '7206', cite: 'Form 7206 line 11; Notice 2008-1', formula: 'Smaller of the premiums included in box 1 and Medicare wages from the corporation' },
      (g) => min(g.v(`off[${e.id}:${o.id}].healthInsurance`), g.v(`off[${e.id}:${o.id}].wages`)));
  }
  for (const e of c.partnerships) for (const o of c.hhOwners(e)) {
    const id = `sehi[${e.id}:${o.id}].deduction`; sehiNodes.push(id);
    g.def(id, { label: `${e.name}: partner health insurance deduction`, form: '7206', cite: 'Form 7206; Rev. Rul. 91-26', formula: 'Smaller of premiums paid by the partnership and self-employment earnings from it' },
      (g) => min(g.in(`entities[${e.id}].owners[${o.id}].healthInsurance`, `${e.name}: partner health insurance`), pos(g.v(`k1[${e.id}:${o.id}].seEarnings`))));
  }
  g.def('sch1.seHealth', { label: 'Self-employed health insurance deduction', form: 'Schedule 1', cite: 'Schedule 1 line 17', formula: 'Sum over businesses' },
    (g) => sum(sehiNodes.map((id) => g.v(id))));

  g.def('sch1.hsa', { label: 'Health savings account deduction', form: 'Schedule 1', cite: 'Schedule 1 line 13', formula: 'As entered' }, (g) => g.in('adjustments.hsa', 'HSA deduction'));
  g.def('sch1.iraDeduction', { label: 'IRA deduction', form: 'Schedule 1', cite: 'Schedule 1 line 20', formula: 'As entered (income phase-outs are not computed)' }, (g) => g.in('adjustments.iraDeduction', 'IRA deduction'));
  g.def('sch1.otherAdjustments', { label: 'Other adjustments to income', form: 'Schedule 1', cite: 'Schedule 1 lines 11–25, other', formula: 'As entered' },
    (g) => g.in('adjustments.other', 'Other adjustments').plus(g.in('adjustments.studentLoanInterest', 'Student loan interest')));

  // ---- Schedule 1 additional income --------------------------------------------------------------
  g.def('sch1.schC', { label: 'Business income or loss', form: 'Schedule 1', cite: 'Schedule 1 line 3; Schedule C line 31', formula: 'Net profit of sole proprietorships after sec. 179' },
    (g) => sum(c.soleProps.map((e) => g.v(`act[${e.id}].taxable`))));
  g.def('sch1.otherGains', { label: 'Other gains or losses', form: 'Schedule 1', cite: 'Schedule 1 line 4; Form 4797', formula: 'Net sec. 1231 loss (ordinary) + depreciation recapture on business sales' },
    (g) => min(g.v('f4797.net1231'), 0).plus(sum((f.sales ?? []).map((s) => g.v(`sale[${s.id}].recapture`)))));
  g.def('sch1.schE', { label: 'Rental real estate, partnerships, S corporations', form: 'Schedule 1', cite: 'Schedule 1 line 5; Schedule E line 41', formula: 'Income or loss allowed from each rental and K-1 + guaranteed payments' },
    (g) => sum(c.entities.filter((e) => e.kind !== 'soleProp').map((e) => g.v(`act[${e.id}].taxable`).plus(g.v(`act[${e.id}].guaranteed`)))));
  g.def('sch1.otherIncomeBeforeEbl', { label: 'Other income, net of the NOL deduction, before the excess business loss', form: 'Schedule 1', cite: 'Schedule 1 lines 8a–8z', formula: 'Other income entered − net operating loss deduction' },
    (g) => sum((f.otherIncome ?? []).map((o) => g.in(`otherIncome[${o.id}].amount`, `Other income: ${o.description}`))).minus(g.v('nol.deduction')));
  g.def('sch1.otherIncome', { label: 'Other income', form: 'Schedule 1', cite: 'Schedule 1 lines 8a–9, including line 8p (Form 461)', formula: 'Other income − NOL deduction + excess business loss disallowed this year' },
    (g) => g.v('sch1.otherIncomeBeforeEbl').plus(g.v('ebl.disallowed')));
  g.def('sch1.additionalIncome', { label: 'Additional income', form: 'Schedule 1', cite: 'Schedule 1 line 10; Form 1040 line 8', formula: 'Business income + other gains + Schedule E + other income' },
    (g) => g.v('sch1.schC').plus(g.v('sch1.otherGains')).plus(g.v('sch1.schE')).plus(g.v('sch1.otherIncome')));

  // ---- Social Security benefits ------------------------------------------------------------------
  const ssItems = f.socialSecurity ?? [];
  g.def('f1040.ssGross', { label: 'Social Security benefits', form: '1040', cite: 'Form 1040 line 6a; Form SSA-1099 box 5', formula: 'Net benefits for the year' },
    (g) => sum(ssItems.map((s) => g.in(`socialSecurity[${s.id}].benefits`, 'Social Security benefits (SSA-1099 box 5)'))));
  g.def('ss.incomeBeforeBenefits', { label: 'Income other than Social Security', form: '1040 worksheet', cite: 'Social Security Benefits Worksheet line 3', formula: 'Wages + taxable interest + dividends + taxable IRA and pension income + capital gain + additional income' },
    (g) => g.v('f1040.wages').plus(g.v('f1040.taxableInterest')).plus(g.v('f1040.ordinaryDividends')).plus(g.v('f1040.iraTaxable'))
      .plus(g.v('f1040.pensionsTaxable')).plus(g.v('f1040.capitalGain')).plus(g.v('sch1.additionalIncome')));
  g.def('f1040.adjustments', { label: 'Adjustments to income', form: '1040', cite: 'Form 1040 line 10; Schedule 1 line 26', formula: 'Half of SE tax + self-employed retirement + self-employed health insurance + HSA + IRA deduction + other' },
    (g) => g.v('sch1.halfSeTax').plus(g.v('sch1.seRetirement')).plus(g.v('sch1.seHealth')).plus(g.v('sch1.hsa')).plus(g.v('sch1.iraDeduction')).plus(g.v('sch1.otherAdjustments')));
  g.def('ss.provisionalIncome', { label: 'Provisional income', form: '1040 worksheet', cite: 'Social Security Benefits Worksheet line 7; IRC 86(b)', formula: 'Half of benefits + other income + tax-exempt interest − adjustments to income' },
    (g) => g.v('f1040.ssGross').times('0.5').plus(g.v('ss.incomeBeforeBenefits')).plus(g.v('f1040.taxExemptInterest')).minus(g.v('f1040.adjustments')));
  g.def('f1040.ssTaxable', {
    label: 'Social Security benefits, taxable amount', form: '1040', cite: 'Form 1040 line 6b; Social Security Benefits Worksheet lines 8–18; IRC 86',
    formula: 'Up to 50% of benefits once provisional income passes the first base amount, and up to 85% past the second',
  }, (g) => {
    const ben = g.v('f1040.ssGross');
    if (ben.lte(0)) return ZERO;
    const joint = c.fs === 'mfj';
    const mfs = c.fs === 'mfs';
    const base1 = mfs ? g.lawv('ssTaxability.mfsLivedTogether') : g.lawv(joint ? 'ssTaxability.base1Mfj' : 'ssTaxability.base1Single');
    const base2 = mfs ? g.lawv('ssTaxability.mfsLivedTogether') : g.lawv(joint ? 'ssTaxability.base2Mfj' : 'ssTaxability.base2Single');
    const l9 = g.v('ss.provisionalIncome').minus(base1);
    if (l9.lte(0)) return ZERO;
    const l10 = base2.minus(base1);
    const l11 = pos(l9.minus(l10));
    const l12 = min(l9, l10);
    const l14 = min(ben.times('0.5'), l12.times('0.5'));
    const l16 = l11.times('0.85').plus(l14);
    return min(l16, ben.times('0.85'));
  });

  // ---- Totals -------------------------------------------------------------------------------------
  g.def('f1040.totalIncome', { label: 'Total income', form: '1040', cite: 'Form 1040 line 9', formula: 'Income other than Social Security + taxable Social Security' },
    (g) => g.v('ss.incomeBeforeBenefits').plus(g.v('f1040.ssTaxable')));
  g.def('f1040.agi', { label: 'Adjusted gross income (AGI)', form: '1040', cite: 'Form 1040 line 11', formula: 'Total income − adjustments to income' },
    (g) => g.v('f1040.totalIncome').minus(g.v('f1040.adjustments')));
}
export type { Decimal };
