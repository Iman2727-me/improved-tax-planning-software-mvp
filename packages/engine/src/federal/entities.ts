/**
 * Entity-level computations: S corporations (Form 1120-S), partnerships (Form 1065),
 * sole proprietorships (Schedule C), rentals (Schedule E page 1) and third-party K-1s.
 *
 * Entity inputs live on the entity; K-1 amounts are computed outputs. Changing officer salary changes
 * W-2 wages, employer payroll tax, K-1 ordinary income, the owner's W-2 and the QBI wage limit.
 */
import { D, Decimal, ZERO, max, min, pos, sum } from '../decimal.ts';
import type { Graph } from '../graph.ts';
import type { Entity, Partnership, Pnl, SCorp } from '../types.ts';
import { PNL_EXPENSE_FIELDS, PNL_LABEL, type Ctx } from './ctx.ts';

const pin = (g: Graph, e: Entity, f: keyof Pnl) => g.in(`entities[${e.id}].pnl.${f}`, `${e.name}: ${PNL_LABEL[f] ?? f}`);

export function defineEntities(g: Graph, c: Ctx): void {
  for (const e of c.entities) {
    if (e.kind === 'externalK1') continue;
    const formName = e.kind === 'scorp' ? '1120-S' : e.kind === 'partnership' ? '1065' : e.kind === 'soleProp' ? 'Schedule C' : 'Schedule E';

    g.def(`ent[${e.id}].grossProfit`, {
      label: `${e.name}: gross profit and other income`, form: formName,
      cite: e.kind === 'scorp' ? 'Form 1120-S lines 1a–6' : e.kind === 'partnership' ? 'Form 1065 lines 1a–8' : e.kind === 'soleProp' ? 'Schedule C lines 1–7' : 'Schedule E line 3',
      formula: 'Gross receipts − returns − cost of goods sold + other income',
    }, (g) => pin(g, e, 'grossReceipts').minus(pin(g, e, 'returns')).minus(pin(g, e, 'cogs')).plus(pin(g, e, 'otherIncome'))
      .plus(sum(Object.keys(e.pnl.farmIncome ?? {}).map((k) => g.in(`entities[${e.id}].pnl.farmIncome.${k}`, `${e.name}: Schedule F ${k}`).times(k === 'costOfResale' ? -1 : 1)))));

    g.def(`ent[${e.id}].depreciation`, {
      label: `${e.name}: depreciation`, form: formName, cite: 'Form 4562; Pub. 946',
      formula: 'Depreciation from the asset register (MACRS and bonus) + depreciation entered directly',
    }, (g) => g.opt(`dep[${e.id}].federal`).plus(pin(g, e, 'depreciation')));

    g.def(`ent[${e.id}].sec179`, {
      label: `${e.name}: sec. 179 expense elected`, form: formName, cite: 'IRC 179; Form 4562 Part I',
      formula: 'Sec. 179 elected on assets + amount entered directly. Passed to owners separately; the dollar and income limits apply on the owner’s return too.',
    }, (g) => g.opt(`dep[${e.id}].sec179`).plus(pin(g, e, 'sec179')));

    g.def(`ent[${e.id}].operatingExpenses`, {
      label: `${e.name}: operating expenses`, form: formName, cite: `${formName} deduction lines`,
      formula: 'Employee wages + payroll taxes + benefits + rent + interest + taxes + insurance + repairs + other deductions (depreciation shown separately)',
    }, (g) => sum(PNL_EXPENSE_FIELDS.filter((f) => f !== 'depreciation').map((f) => pin(g, e, f)))
      .plus(sum(Object.keys(e.pnl.farmExpenses ?? {}).map((k) => g.in(`entities[${e.id}].pnl.farmExpenses.${k}`, `${e.name}: Schedule F ${k}`)))));

    g.def(`ent[${e.id}].ptetDeduction`, {
      label: `${e.name}: state pass-through entity tax deducted`, form: formName, cite: 'IRS Notice 2020-75',
      formula: 'State entity-level income tax paid during the year under a PTET election (deductible by the entity, not subject to the owner’s SALT cap)',
    }, (g) => g.opt(`ptet[${e.id}].paidTotal`));

    g.def(`ent[${e.id}].ubia`, {
      label: `${e.name}: unadjusted basis of qualified property (UBIA)`, form: '8995-A', cite: 'IRC 199A(b)(6); Treas. Reg. 1.199A-2(c)',
      formula: 'Original cost of depreciable property still within its depreciable period (asset register) + amount entered directly',
    }, (g) => g.opt(`dep[${e.id}].ubia`).plus(g.in(`entities[${e.id}].ubia`, `${e.name}: UBIA entered`)));

    if (e.kind === 'scorp') defineSCorp(g, c, e);
    else if (e.kind === 'partnership') definePartnership(g, c, e);
    else {
      // Sole proprietorship and rental: net income before sec. 179.
      g.def(`ent[${e.id}].w2Wages`, {
        label: `${e.name}: W-2 wages paid (for the QBI wage limit)`, form: '8995-A', cite: 'IRC 199A(b)(4); Rev. Proc. 2019-11',
        formula: 'Wages paid to employees',
      }, (g) => pin(g, e, 'wages'));
      g.def(`ent[${e.id}].ordinaryIncome`, {
        label: e.kind === 'soleProp' ? `${e.name}: net profit before sec. 179` : `${e.name}: net rental income`,
        form: formName, cite: e.kind === 'soleProp' ? 'Schedule C line 31' : 'Schedule E line 21',
        formula: 'Gross profit − operating expenses − depreciation',
      }, (g) => g.v(`ent[${e.id}].grossProfit`).minus(g.v(`ent[${e.id}].operatingExpenses`)).minus(g.v(`ent[${e.id}].depreciation`)));
    }
  }
}

function defineSCorp(g: Graph, c: Ctx, e: SCorp): void {
  const pre = `entities[${e.id}]`;
  for (const o of e.officers) {
    const k = `off[${e.id}:${o.id}]`;
    const person = c.facts.people.find((p) => p.id === o.id);
    const who = person?.name ?? o.id;
    const inp = (f: string, label: string) => g.in(`${pre}.officers[${o.id}].${f}`, `${e.name}: ${who} ${label}`);

    g.def(`${k}.wages`, {
      label: `${who}: officer salary from ${e.name}`, form: '1120-S', cite: 'Form 1120-S line 7; W-2 boxes 3 and 5',
      formula: 'Cash salary set by the corporation (must be reasonable compensation)',
    }, () => inp('wages', 'salary'));

    g.def(`${k}.deferral`, {
      label: `${who}: 401(k) employee deferral allowed`, form: 'W-2', cite: 'IRC 402(g), 414(v)',
      formula: 'Smaller of the deferral requested, the annual limit (plus catch-up at age 50, or the higher catch-up at ages 60–63), and the salary',
    }, (g) => {
      const age = person ? c.age(person) : 0;
      let limit = g.lawv('retirement.deferral401k');
      if (age >= 60 && age <= 63) limit = limit.plus(g.lawv('retirement.catchUp60to63'));
      else if (age >= 50) limit = limit.plus(g.lawv('retirement.catchUp50'));
      return min(inp('deferral', '401(k) deferral requested'), limit, g.v(`${k}.wages`));
    });

    g.def(`${k}.employerRetirement`, {
      label: `${who}: employer retirement contribution allowed`, form: '1120-S', cite: 'IRC 404(a)(3), 415(c), 401(a)(17)',
      formula: 'Smaller of the amount requested, 25% of salary (salary capped at the compensation limit), and the annual additions limit minus the regular deferral',
    }, (g) => {
      const wages = g.v(`${k}.wages`);
      const comp = min(wages, g.lawv('retirement.compCap'));
      const regularDeferral = min(g.v(`${k}.deferral`), g.lawv('retirement.deferral401k'));
      return min(inp('employerRetirement', 'employer retirement contribution requested'), comp.times('0.25'), pos(g.lawv('retirement.limit415c').minus(regularDeferral)));
    });

    g.def(`${k}.healthInsurance`, {
      label: `${who}: health insurance paid by ${e.name}`, form: 'W-2', cite: 'IRS Notice 2008-1',
      formula: 'Premiums paid by the corporation for a more-than-2% shareholder; included in box 1 wages but not in Social Security or Medicare wages',
    }, () => inp('healthInsurance', 'health insurance premiums'));

    g.def(`${k}.box1`, {
      label: `${who}: W-2 box 1 wages from ${e.name}`, form: 'W-2', cite: 'Form W-2 box 1; Notice 2008-1',
      formula: 'Salary − 401(k) deferral + shareholder health insurance',
    }, (g) => g.v(`${k}.wages`).minus(g.v(`${k}.deferral`)).plus(g.v(`${k}.healthInsurance`)));

    g.def(`${k}.ssWages`, {
      label: `${who}: Social Security wages from ${e.name}`, form: 'W-2', cite: 'Form W-2 box 3; IRC 3121(a)(1)',
      formula: 'Salary, up to the Social Security wage base',
    }, (g) => min(g.v(`${k}.wages`), g.lawv('ss.wageBase')));

    g.def(`${k}.employerFica`, {
      label: `${e.name}: employer Social Security and Medicare tax on ${who}`, form: '941', cite: 'IRC 3111(a), (b)', round: 'cent',
      formula: 'Social Security wages × 6.2% + salary × 1.45%',
    }, (g) => g.v(`${k}.ssWages`).times(g.lawv('ss.employerRate')).plus(g.v(`${k}.wages`).times(g.lawv('medicare.employerRate'))));

    g.def(`${k}.employeeFica`, {
      label: `${who}: Social Security and Medicare tax withheld by ${e.name}`, form: 'W-2', cite: 'IRC 3101(a), (b); W-2 boxes 4 and 6', round: 'cent',
      formula: 'Social Security wages × 6.2% + salary × 1.45% + 0.9% of salary over $200,000',
    }, (g) => g.v(`${k}.ssWages`).times(g.lawv('ss.employeeRate'))
      .plus(g.v(`${k}.wages`).times(g.lawv('medicare.employeeRate')))
      .plus(pos(g.v(`${k}.wages`).minus(200000)).times(g.lawv('addlMedicare.rate'))));

    g.def(`${k}.unemploymentTax`, {
      label: `${e.name}: federal and state unemployment tax on ${who}`, form: '940', cite: 'IRC 3301, 3306(b)(1); state rate entered', round: 'cent',
      formula: 'FUTA: first $7,000 of salary × net FUTA rate. SUTA: salary up to the state wage base × the state rate entered.',
    }, (g) => min(g.v(`${k}.wages`), g.lawv('futa.wageBase')).times(g.lawv('futa.rate'))
      .plus(min(g.v(`${k}.wages`), g.in(`${pre}.sutaWageBase`, `${e.name}: state unemployment wage base`)).times(g.in(`${pre}.sutaRate`, `${e.name}: state unemployment rate`))));
  }

  const offs = e.officers.map((o) => `off[${e.id}:${o.id}]`);
  g.def(`ent[${e.id}].officerComp`, {
    label: `${e.name}: compensation of officers`, form: '1120-S', cite: 'Form 1120-S line 7',
    formula: 'Officer salaries + more-than-2% shareholder health insurance',
  }, (g) => sum(offs.map((k) => g.v(`${k}.wages`).plus(g.v(`${k}.healthInsurance`)))));

  g.def(`ent[${e.id}].officerPayrollTax`, {
    label: `${e.name}: employer payroll taxes on officers`, form: '1120-S', cite: 'Form 1120-S line 12',
    formula: 'Employer Social Security and Medicare tax + unemployment tax on officer salaries',
  }, (g) => sum(offs.map((k) => g.v(`${k}.employerFica`).plus(g.v(`${k}.unemploymentTax`)))));

  g.def(`ent[${e.id}].retirement`, {
    label: `${e.name}: retirement plan contributions`, form: '1120-S', cite: 'Form 1120-S line 17',
    formula: 'Employer contributions for officers + defined benefit plan contribution',
  }, (g) => sum(offs.map((k) => g.v(`${k}.employerRetirement`))).plus(g.in(`${pre}.definedBenefit`, `${e.name}: defined benefit plan contribution`)));

  g.def(`ent[${e.id}].totalDeductions`, {
    label: `${e.name}: total deductions`, form: '1120-S', cite: 'Form 1120-S line 21',
    formula: 'Officer compensation + officer payroll taxes + retirement + operating expenses + depreciation + state PTET',
  }, (g) => g.v(`ent[${e.id}].officerComp`).plus(g.v(`ent[${e.id}].officerPayrollTax`)).plus(g.v(`ent[${e.id}].retirement`))
    .plus(g.v(`ent[${e.id}].operatingExpenses`)).plus(g.v(`ent[${e.id}].depreciation`)).plus(g.v(`ent[${e.id}].ptetDeduction`)));

  g.def(`ent[${e.id}].ordinaryIncome`, {
    label: `${e.name}: ordinary business income`, form: '1120-S', cite: 'Form 1120-S line 22; Schedule K line 1',
    formula: 'Gross profit − total deductions',
  }, (g) => g.v(`ent[${e.id}].grossProfit`).minus(g.v(`ent[${e.id}].totalDeductions`)));

  g.def(`ent[${e.id}].w2Wages`, {
    label: `${e.name}: W-2 wages (for the QBI wage limit)`, form: '8995-A', cite: 'IRC 199A(b)(4); Rev. Proc. 2019-11 sec. 5.01 (unmodified box method)',
    formula: 'Smaller of total W-2 box 1 wages and total box 5 (Medicare) wages, officers and employees together',
  }, (g) => {
    const emp = pin(g, e, 'wages');
    const box1 = sum(offs.map((k) => g.v(`${k}.box1`))).plus(emp);
    const box5 = sum(offs.map((k) => g.v(`${k}.wages`))).plus(emp);
    return min(box1, box5);
  });

  g.def(`ent[${e.id}].payrollTaxOnOfficers`, {
    label: `${e.name}: total payroll tax on officer salaries (employer + employee)`, form: '941', cite: 'IRC 3101, 3111, 3301',
    formula: 'Employer share + employee share + unemployment tax. This is the payroll cost that the salary decision trades against income tax.',
  }, (g) => g.v(`ent[${e.id}].officerPayrollTax`).plus(sum(offs.map((k) => g.v(`${k}.employeeFica`)))));

  for (const o of c.hhOwners(e)) {
    g.def(`k1[${e.id}:${o.id}].ordinary`, {
      label: `K-1 from ${e.name}: ordinary business income`, form: 'K-1 (1120-S)', cite: 'Schedule K-1 (Form 1120-S) box 1; IRC 1366(a), 1377(a)',
      formula: 'Ownership percentage × the corporation’s ordinary business income',
    }, (g) => g.v(`ent[${e.id}].ordinaryIncome`).times(g.in(`${pre}.owners[${o.id}].pct`, `${e.name}: ownership share`)));
  }
}

function definePartnership(g: Graph, c: Ctx, e: Partnership): void {
  const pre = `entities[${e.id}]`;
  g.def(`ent[${e.id}].w2Wages`, {
    label: `${e.name}: W-2 wages (for the QBI wage limit)`, form: '8995-A', cite: 'IRC 199A(b)(4); Rev. Proc. 2019-11',
    formula: 'Wages paid to employees. Guaranteed payments to partners are not W-2 wages.',
  }, (g) => pin(g, e, 'wages'));

  g.def(`ent[${e.id}].guaranteedPayments`, {
    label: `${e.name}: guaranteed payments to partners`, form: '1065', cite: 'Form 1065 line 10; IRC 707(c)',
    formula: 'Guaranteed payments for services + health insurance paid for partners, all partners',
  }, (g) => sum(e.owners.map((o) => g.in(`${pre}.owners[${o.id}].guaranteedPayment`, `${e.name}: guaranteed payment to ${o.name ?? o.id}`)
    .plus(g.in(`${pre}.owners[${o.id}].healthInsurance`, `${e.name}: health insurance for ${o.name ?? o.id}`)))));

  g.def(`ent[${e.id}].totalDeductions`, {
    label: `${e.name}: total deductions`, form: '1065', cite: 'Form 1065 line 22',
    formula: 'Guaranteed payments + operating expenses + depreciation + state PTET',
  }, (g) => g.v(`ent[${e.id}].guaranteedPayments`).plus(g.v(`ent[${e.id}].operatingExpenses`)).plus(g.v(`ent[${e.id}].depreciation`)).plus(g.v(`ent[${e.id}].ptetDeduction`)));

  g.def(`ent[${e.id}].ordinaryIncome`, {
    label: `${e.name}: ordinary business income`, form: '1065', cite: 'Form 1065 line 23; Schedule K line 1',
    formula: 'Gross profit − total deductions',
  }, (g) => g.v(`ent[${e.id}].grossProfit`).minus(g.v(`ent[${e.id}].totalDeductions`)));

  for (const o of c.hhOwners(e)) {
    const k = `k1[${e.id}:${o.id}]`;
    g.def(`${k}.ordinary`, {
      label: `K-1 from ${e.name}: ordinary business income`, form: 'K-1 (1065)', cite: 'Schedule K-1 (Form 1065) box 1; IRC 702(a)(8)',
      formula: 'Profit share × the partnership’s ordinary business income',
    }, (g) => g.v(`ent[${e.id}].ordinaryIncome`).times(g.in(`${pre}.owners[${o.id}].pct`, `${e.name}: profit share`)));
    g.def(`${k}.guaranteed`, {
      label: `K-1 from ${e.name}: guaranteed payments`, form: 'K-1 (1065)', cite: 'Schedule K-1 (Form 1065) box 4',
      formula: 'Guaranteed payment for services + health insurance paid for the partner',
    }, (g) => g.in(`${pre}.owners[${o.id}].guaranteedPayment`, `${e.name}: guaranteed payment`).plus(g.in(`${pre}.owners[${o.id}].healthInsurance`, `${e.name}: partner health insurance`)));
    g.def(`${k}.seEarnings`, {
      label: `K-1 from ${e.name}: self-employment earnings`, form: 'K-1 (1065)', cite: 'Schedule K-1 (Form 1065) box 14 code A; IRC 1402(a), 1402(a)(13)',
      formula: 'General partner or active LLC member: share of ordinary income + guaranteed payments. Limited partner: guaranteed payments for services only.',
    }, (g) => (o.seSubject === false ? g.v(`${k}.guaranteed`) : g.v(`${k}.ordinary`).plus(g.v(`${k}.guaranteed`))));
  }
}

// ---------------------------------------------------------------------------------------------
// Household share of each activity (the K-1 view from the 1040 side)
// ---------------------------------------------------------------------------------------------

export const SHARE_ITEMS = ['interestIncome', 'ordinaryDividends', 'qualifiedDividends', 'capGainShort', 'capGainLong', 'sec1231', 'charitable', 'taxExemptIncome', 'nondeductible'] as const;
const EXT_MAP: Record<string, string> = { interestIncome: 'interest', ordinaryDividends: 'ordinaryDividends', qualifiedDividends: 'qualifiedDividends', capGainShort: 'capGainShort', capGainLong: 'capGainLong', sec1231: 'sec1231', charitable: 'charitable' };

export function defineActivityShares(g: Graph, c: Ctx): void {
  for (const e of c.entities) {
    const a = e.id;
    const pctNode = `act[${a}].pct`;
    g.def(pctNode, {
      label: `${e.name}: household ownership share`, unit: 'rate', cite: 'Schedule K-1 Part II', formula: 'Sum of the ownership shares held by people in this household',
    }, (g) => {
      if (e.kind === 'scorp' || e.kind === 'partnership') return sum(c.hhOwners(e).map((o) => g.in(`entities[${a}].owners[${o.id}].pct`, `${e.name}: ownership share`)));
      if (e.kind === 'rental') return e.ownerPct === undefined ? D(1) : g.in(`entities[${a}].ownerPct`, `${e.name}: ownership share`);
      return D(1);
    });

    g.def(`act[${a}].ordinary`, {
      label: `${e.name}: household share of ordinary income before sec. 179`, form: e.kind === 'soleProp' ? 'Schedule C' : 'Schedule E',
      cite: e.kind === 'soleProp' ? 'Schedule C line 31' : e.kind === 'rental' ? 'Schedule E line 21' : 'Schedule K-1 box 1',
      formula: e.kind === 'externalK1' ? 'K-1 box 1 ordinary income + box 2 rental real estate income, as reported by the entity' : 'Sum of the household’s K-1 shares (or ownership share × net income)',
    }, (g) => {
      if (e.kind === 'externalK1') return g.in(`entities[${a}].k1.ordinary`, `${e.name} K-1: ordinary income`).plus(g.in(`entities[${a}].k1.rentalRealEstate`, `${e.name} K-1: rental real estate income`));
      if (e.kind === 'scorp' || e.kind === 'partnership') return sum(c.hhOwners(e).map((o) => g.v(`k1[${a}:${o.id}].ordinary`)));
      return g.v(`ent[${a}].ordinaryIncome`).times(g.v(pctNode));
    });

    g.def(`act[${a}].guaranteed`, {
      label: `${e.name}: guaranteed payments to the household`, form: 'Schedule E', cite: 'Schedule K-1 (Form 1065) box 4; Schedule E line 28',
      formula: 'Guaranteed payments received by household partners. Taxed as ordinary income; not QBI (IRC 199A(c)(4)).',
    }, (g) => {
      if (e.kind === 'partnership') return sum(c.hhOwners(e).map((o) => g.v(`k1[${a}:${o.id}].guaranteed`)));
      if (e.kind === 'externalK1') return g.in(`entities[${a}].k1.guaranteedPayments`, `${e.name} K-1: guaranteed payments`);
      return ZERO;
    });

    g.def(`act[${a}].sec179`, {
      label: `${e.name}: household share of sec. 179 expense`, form: '4562', cite: 'Schedule K-1 (1120-S) box 11 / (1065) box 12; Form 4562 Part I',
      formula: 'Ownership share × sec. 179 elected by the entity',
    }, (g) => {
      if (e.kind === 'externalK1') return g.in(`entities[${a}].k1.sec179`, `${e.name} K-1: sec. 179 deduction`);
      return g.v(`ent[${a}].sec179`).times(g.v(pctNode));
    });

    g.def(`act[${a}].w2Wages`, {
      label: `${e.name}: household share of W-2 wages`, form: '8995-A', cite: 'Sec. 199A statement; Treas. Reg. 1.199A-2(a)(3)',
      formula: 'Ownership share × the entity’s W-2 wages',
    }, (g) => (e.kind === 'externalK1' ? g.in(`entities[${a}].k1.w2Wages`, `${e.name} K-1 statement: W-2 wages`) : g.v(`ent[${a}].w2Wages`).times(g.v(pctNode))));

    g.def(`act[${a}].ubia`, {
      label: `${e.name}: household share of UBIA`, form: '8995-A', cite: 'Sec. 199A statement; Treas. Reg. 1.199A-2(a)(3)',
      formula: 'Ownership share × the entity’s unadjusted basis of qualified property',
    }, (g) => (e.kind === 'externalK1' ? g.in(`entities[${a}].k1.ubia`, `${e.name} K-1 statement: UBIA`) : g.v(`ent[${a}].ubia`).times(g.v(pctNode))));

    for (const item of SHARE_ITEMS) {
      g.def(`act[${a}].${item}`, {
        label: `${e.name}: household share of ${String(PNL_LABEL[item]).toLowerCase()}`, form: 'Schedule K-1', cite: 'Schedule K-1 separately stated items; IRC 702(a), 1366(a)(1)',
        formula: 'Ownership share × the entity’s separately stated amount',
      }, (g) => {
        if (e.kind === 'externalK1') return EXT_MAP[item] ? g.in(`entities[${a}].k1.${EXT_MAP[item]}`, `${e.name} K-1: ${PNL_LABEL[item]}`) : ZERO;
        return pin(g, e, item).times(g.v(pctNode));
      });
    }

    g.def(`act[${a}].distributions`, {
      label: `${e.name}: distributions to the household`, form: e.kind === 'scorp' ? '7203' : 'Schedule K-1', cite: 'Schedule K-1 (1120-S) box 16 code D / (1065) box 19',
      formula: 'Cash and property distributed to household owners during the year',
    }, (g) => {
      if (e.kind === 'scorp' || e.kind === 'partnership') return sum(c.hhOwners(e).map((o) => g.in(`entities[${a}].owners[${o.id}].distributions`, `${e.name}: distributions`)));
      if (e.kind === 'externalK1') return g.in(`entities[${a}].k1.distributions`, `${e.name} K-1: distributions`);
      return ZERO;
    });
    g.def(`act[${a}].contributions`, {
      label: `${e.name}: capital contributed by the household`, form: e.kind === 'scorp' ? '7203' : 'Schedule K-1', cite: 'Form 7203 line 2; partner basis worksheet',
      formula: 'Cash and property contributed during the year (plus any increase in a partner’s share of liabilities)',
    }, (g) => {
      if (e.kind === 'scorp' || e.kind === 'partnership') {
        return sum(c.hhOwners(e).map((o) => g.in(`entities[${a}].owners[${o.id}].contributions`, `${e.name}: contributions`)
          .plus(e.kind === 'partnership' ? g.in(`entities[${a}].owners[${o.id}].liabilityChange`, `${e.name}: change in share of liabilities`) : ZERO)));
      }
      return ZERO;
    });
  }
}

/** Is the household's interest in this activity passive under IRC 469? */
export function isPassive(c: Ctx, e: Entity): boolean {
  if (e.disposedThisYear) return false; // a full taxable disposition releases the losses (IRC 469(g))
  if (e.kind === 'rental') return !e.realEstateProfessional;
  if (e.kind === 'externalK1') return e.passive === true;
  if (e.kind === 'soleProp') return false;
  return !c.hhOwners(e).some((o) => o.materialParticipation !== false);
}
/** Rental real estate with active participation: eligible for the $25,000 special allowance (IRC 469(i)). */
export function isActiveRental(e: Entity): boolean {
  return e.kind === 'rental' && !e.realEstateProfessional && e.activeParticipation !== false;
}
export function isQbiEligible(e: Entity): boolean {
  if (e.qbiEligible !== undefined) return e.qbiEligible;
  return e.kind !== 'rental';
}
export { max };
