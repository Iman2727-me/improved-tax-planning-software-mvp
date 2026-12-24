/**
 * Scenarios are overlays: base facts + a list of named, reversible changes.
 * Applying changes never mutates the base, so removing a change returns exactly to base.
 */
import { splitPath } from '../graph.ts';
import type { YearFacts } from '../types.ts';

export interface Change {
  id: string;
  /** Plain-language name shown to the preparer, e.g. "Officer salary $90,000". */
  label: string;
  /** Path into the year facts, arrays addressed by id: `entities[whitfield].officers[dana].wages`. */
  path: string;
  /** set: replace the value. add: add a number to the existing value. append: push an item onto a list. remove: delete a list item or field. */
  op: 'set' | 'add' | 'append' | 'remove';
  value?: unknown;
  /** Only this tax year. */
  year?: number;
  /** This tax year and every later one. Default when neither is given: the plan year onward. */
  fromYear?: number;
  /** Which guided lever created it. */
  lever?: string;
  note?: string;
}

export interface Scenario {
  id: string;
  name: string;
  changes: Change[];
  notes?: string;
}

export const BASE_SCENARIO: Scenario = { id: 'base', name: 'Current path', changes: [] };

export function changeApplies(ch: Change, year: number, planYear: number): boolean {
  if (ch.year !== undefined) return ch.year === year;
  return year >= (ch.fromYear ?? planYear);
}

export function applyChange(facts: YearFacts, ch: Change): void {
  const segs = splitPath(ch.path);
  let cur: any = facts;
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i]!;
    const last = i === segs.length - 1;
    if (s.id !== undefined) {
      if (!Array.isArray(cur[s.name])) cur[s.name] = [];
      const arr: any[] = cur[s.name];
      const idx = arr.findIndex((x) => x && String(x.id) === s.id);
      if (last) {
        if (ch.op === 'remove') { if (idx >= 0) arr.splice(idx, 1); return; }
        if (ch.op === 'set') { if (idx >= 0) arr[idx] = ch.value; else arr.push(ch.value); return; }
        throw new Error(`Change "${ch.label}": ${ch.op} is not valid on a list item`);
      }
      if (idx < 0) throw new Error(`Change "${ch.label}": nothing with id "${s.id}" in ${s.name}`);
      cur = arr[idx];
    } else if (last) {
      if (ch.op === 'set') cur[s.name] = ch.value;
      else if (ch.op === 'add') cur[s.name] = Number(cur[s.name] ?? 0) + Number(ch.value ?? 0);
      else if (ch.op === 'append') { if (!Array.isArray(cur[s.name])) cur[s.name] = []; cur[s.name].push(ch.value); }
      else delete cur[s.name];
    } else {
      if (cur[s.name] === undefined || cur[s.name] === null) cur[s.name] = /^\d+$/.test(segs[i + 1]!.name) ? [] : {};
      cur = cur[s.name];
    }
  }
}

/** Facts for one year with the scenario's applicable changes applied. The input is not modified. */
export function applyScenario(base: YearFacts, scenario: Scenario | undefined, planYear: number): YearFacts {
  const facts = structuredClone(base);
  for (const ch of scenario?.changes ?? []) {
    if (!changeApplies(ch, facts.year, planYear)) continue;
    try { applyChange(facts, ch); } catch (e) {
      // In later years the target may no longer exist (for example a business sold last year): the change simply stops applying.
      if (facts.year > planYear && /nothing with id/.test((e as Error).message)) continue;
      throw e;
    }
  }
  return facts;
}
