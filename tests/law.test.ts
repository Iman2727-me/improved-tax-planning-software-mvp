/** Every tax law value must be traceable to a source, and the engine must refuse one that is not verified. */
import { describe, expect, it } from 'vitest';
import { computeYear, lawFromObject, projectHousehold, val, type LawYear } from '@taxplan/engine';
import { ENACTED_YEARS, lawFor, lawTable } from '@taxplan/law';
import { householdById } from '@taxplan/demo';

const dana = householdById('dana')!;

/** The same law year with one value marked unverified. */
function withUnverified(law: LawYear, key: string): LawYear {
  return { ...law, get: (k) => { const leaf = law.get(k); return k === key && leaf ? { ...leaf, verified: false } : leaf; } };
}

describe('tax law data', () => {
  for (const year of ENACTED_YEARS) {
    it(`${year}: every value names its source`, () => {
      const missing = lawTable(year).filter((x) => !x.src?.trim()).map((x) => x.key);
      expect(missing).toEqual([]);
    });
  }
  it('years after the last enacted year carry a visible assumption on every value', () => {
    expect(lawTable(2030).filter((x) => !x.assumption).map((x) => x.key)).toEqual([]);
  });
  it('an unverified value stops the lines that need it instead of being used', () => {
    const law = lawFor(2026);
    const ok = computeYear(dana.years[2026]!, law);
    expect(ok.flags.filter((f) => f.level === 'error')).toEqual([]);
    const bad = computeYear(dana.years[2026]!, withUnverified(law, 'qbi.threshold.other'));
    expect(bad.flags.some((f) => f.code === 'UNVERIFIED_LAW')).toBe(true);
    expect(bad.nodes['qbi.deduction']!.error).toBeTruthy();
  });
  it('a missing value is refused too', () => {
    const r = computeYear(dana.years[2026]!, lawFromObject(2026, {}));
    expect(r.nodes['f1040.totalTax']!.error).toBeTruthy();
  });
});

describe('scenarios', () => {
  it('a scenario never changes the client it is based on', () => {
    const before = JSON.stringify(dana);
    const p = projectHousehold(dana, lawFor, { id: 's', name: 's', changes: [{ id: '1', label: 'salary', path: 'entities[whitfield].officers[dana].wages', op: 'set', value: 90000 }] });
    expect(val(p.results[0]!, 'plan.totalTax').eq(val(projectHousehold(dana, lawFor).results[0]!, 'plan.totalTax'))).toBe(false);
    expect(JSON.stringify(dana)).toBe(before);
  });
});
