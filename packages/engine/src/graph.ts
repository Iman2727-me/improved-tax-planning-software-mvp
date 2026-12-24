/**
 * The calculation graph.
 *
 * Every computed value is a named node with a formula, a citation and automatically
 * tracked inputs. Reading another node inside a formula records the dependency edge,
 * so a trace can never disagree with the formula that produced the number.
 *
 * Node ids are scoped with brackets: `ent[whitfield].ordinaryIncome`, `qbi[buildwell].wageLimit`.
 * The "template" of an id strips the bracket contents (`ent[].ordinaryIncome`) and is what
 * node coverage is measured on.
 */
import { Decimal, D, ZERO, applyRounding, type Rounding } from './decimal.ts';
import type { LawYear, LawLeaf } from './law.ts';
import type { Override, YearFacts } from './types.ts';

export type Unit = 'money' | 'rate' | 'count' | 'flag';

export interface NodeMeta {
  label: string;
  /** Form + line + instructions year, or IRC section. */
  cite: string;
  /** Plain-language formula shown in the "Why this number" panel. */
  formula?: string;
  round?: Rounding;
  unit?: Unit;
  /** Grouping for display (form or schedule name). */
  form?: string;
}

export interface TraceNode {
  id: string;
  kind: 'calc' | 'input' | 'law';
  label: string;
  cite: string;
  formula?: string;
  form?: string;
  unit: Unit;
  value: string;
  /** Value the formula produced before any override. */
  computed?: string;
  override?: Override;
  deps: string[];
  /** For law nodes: source url and whether the value is an indexing assumption. */
  url?: string;
  assumption?: string;
  error?: string;
}

export class CycleError extends Error {
  constructor(public path: string[]) {
    super(`Circular dependency: ${path.join(' -> ')}`);
  }
}
export class UnverifiedLawError extends Error {
  constructor(public key: string, public year: number) {
    super(`Unverified law: ${key} for ${year} is marked TODO(LAW). This line cannot be computed until the value is verified.`);
  }
}
export class UnknownNodeError extends Error {}

type Fn = (g: Graph) => Decimal;
interface Def { meta: NodeMeta; fn: Fn }

export const templateOf = (id: string): string => id.replace(/\[[^\]]*\]/g, '[]');

/** Read a value out of facts by path. Arrays are addressed by element id: `entities[acme].officers[dana].wages`. */
export function readPath(root: unknown, path: string): unknown {
  let cur: any = root;
  for (const seg of splitPath(path)) {
    if (cur === null || cur === undefined) return undefined;
    cur = cur[seg.name];
    if (seg.id !== undefined) {
      if (!Array.isArray(cur)) return undefined;
      cur = cur.find((x: any) => x && String(x.id) === seg.id);
    }
  }
  return cur;
}

export function splitPath(path: string): Array<{ name: string; id?: string }> {
  const out: Array<{ name: string; id?: string }> = [];
  for (const raw of path.split('.')) {
    const m = /^([^\[]+)(?:\[([^\]]*)\])?$/.exec(raw);
    if (!m) throw new Error(`Bad path segment "${raw}" in "${path}"`);
    out.push({ name: m[1]!, id: m[2] });
  }
  return out;
}

export interface GraphOptions {
  overrides?: Override[];
  /** Forced node values for staged solves (e.g. the pre-NOL pass). Not user overrides. */
  assume?: Record<string, string>;
}

export class Graph {
  readonly year: number;
  private defs = new Map<string, Def>();
  private values = new Map<string, Decimal>();
  private computedRaw = new Map<string, Decimal>();
  private errors = new Map<string, Error>();
  private edges = new Map<string, Set<string>>();
  private leaf = new Map<string, TraceNode>();
  private stack: string[] = [];
  private overrideById = new Map<string, Override>();
  private sub = new Map<string, Graph>();

  constructor(
    readonly facts: YearFacts,
    readonly law: LawYear,
    readonly opts: GraphOptions = {},
    /** Rebuilds the same node set on a fresh graph; used for staged solves. */
    private readonly builder?: (g: Graph) => void,
  ) {
    this.year = facts.year;
    for (const o of [...(facts.overrides ?? []), ...(opts.overrides ?? [])]) this.overrideById.set(o.nodeId, o);
  }

  def(id: string, meta: NodeMeta, fn: Fn): void {
    if (this.defs.has(id)) throw new Error(`Node defined twice: ${id}`);
    this.defs.set(id, { meta, fn });
  }
  has(id: string): boolean {
    return this.defs.has(id);
  }
  ids(): string[] {
    return [...this.defs.keys()];
  }

  private link(id: string) {
    const parent = this.stack[this.stack.length - 1];
    if (!parent) return;
    let s = this.edges.get(parent);
    if (!s) this.edges.set(parent, (s = new Set()));
    s.add(id);
  }

  /** Value of a computed node. */
  v(id: string): Decimal {
    this.link(id);
    const hit = this.values.get(id);
    if (hit !== undefined) return hit;
    const err = this.errors.get(id);
    if (err) throw err;
    const def = this.defs.get(id);
    if (!def) throw new UnknownNodeError(`Unknown node: ${id}`);
    const assumedFirst = this.opts.assume?.[id];
    if (assumedFirst !== undefined) {
      // Staged solve: this node is held at a given value, its formula is not run.
      const held = D(assumedFirst);
      this.values.set(id, held);
      this.computedRaw.set(id, held);
      return held;
    }
    if (this.stack.includes(id)) throw new CycleError([...this.stack, id]);
    this.stack.push(id);
    let raw: Decimal;
    try {
      raw = def.fn(this);
    } catch (e) {
      this.errors.set(id, e as Error);
      throw e;
    } finally {
      this.stack.pop();
    }
    const unit = def.meta.unit ?? 'money';
    const rounded = applyRounding(raw, def.meta.round ?? (unit === 'money' ? 'dollar' : 'none'));
    this.computedRaw.set(id, rounded);
    let out = rounded;
    const ov = this.overrideById.get(id);
    if (ov) out = D(ov.value);
    this.values.set(id, out);
    return out;
  }

  /** Value of a node if it is defined, else zero (for optional modules such as states). */
  opt(id: string): Decimal {
    return this.defs.has(id) ? this.v(id) : ZERO;
  }

  /** A numeric input read from the household facts. Recorded as a leaf node so it appears in traces. */
  in(path: string, label?: string): Decimal {
    const id = `in:${path}`;
    this.link(id);
    const hit = this.values.get(id);
    if (hit !== undefined) return hit;
    const raw = readPath(this.facts, path);
    const val = raw === undefined || raw === null || raw === '' || typeof raw === 'boolean' ? ZERO : D(raw as any);
    this.values.set(id, val);
    this.leaf.set(id, { id, kind: 'input', label: label ?? path, cite: 'Client data', unit: 'money', value: val.toString(), deps: [] });
    return val;
  }

  private lawLeaf(key: string): LawLeaf {
    const leaf = this.law.get(key);
    if (!leaf || leaf.verified !== true) throw new UnverifiedLawError(key, this.year);
    return leaf;
  }

  /** A scalar law parameter. Throws UnverifiedLawError if the value is marked TODO(LAW). */
  lawv(key: string): Decimal {
    const id = `law:${key}`;
    this.link(id);
    const hit = this.values.get(id);
    if (hit !== undefined) return hit;
    const leaf = this.lawLeaf(key);
    const val = D(leaf.v as any);
    this.values.set(id, val);
    this.leaf.set(id, {
      id, kind: 'law', label: `${this.year} law: ${key}`, cite: leaf.src, unit: 'money', value: val.toString(), deps: [],
      url: leaf.url, assumption: leaf.assumption,
    });
    return val;
  }

  /** A structured law parameter (bracket table, tier list). */
  lawTable<T = unknown>(key: string): T {
    const id = `law:${key}`;
    this.link(id);
    const leaf = this.lawLeaf(key);
    if (!this.leaf.has(id)) {
      this.leaf.set(id, {
        id, kind: 'law', label: `${this.year} law table: ${key}`, cite: leaf.src, unit: 'count', value: JSON.stringify(leaf.v), deps: [],
        url: leaf.url, assumption: leaf.assumption,
      });
    }
    return leaf.v as T;
  }
  /** True when a law key exists and is verified (for provisions that only apply in some years). */
  lawHas(key: string): boolean {
    const leaf = this.law.get(key);
    return !!leaf && leaf.verified === true && leaf.v !== null;
  }

  /**
   * Staged solve: evaluate a node on a copy of this graph with some node values forced.
   * Used where the IRS method is "compute once without X, then with X" (e.g. the NOL 80% limit).
   */
  withAssumed(assume: Record<string, string>, id: string): Decimal {
    if (!this.builder) throw new Error('Graph has no builder; staged solve unavailable');
    const key = JSON.stringify(assume);
    let g = this.sub.get(key);
    if (!g) {
      g = new Graph(this.facts, this.law, { ...this.opts, assume: { ...(this.opts.assume ?? {}), ...assume } }, this.builder);
      this.builder(g);
      this.sub.set(key, g);
    }
    const val = g.v(id);
    // Record the staged dependency so the trace can explain it.
    const lid = `staged:${id}|${key}`;
    this.link(lid);
    if (!this.leaf.has(lid)) {
      this.values.set(lid, val);
      const def = this.defs.get(id);
      this.leaf.set(lid, {
        id: lid, kind: 'calc', label: `${def?.meta.label ?? id} (first pass, assuming ${Object.entries(assume).map(([k, v]) => `${k} = ${v}`).join(', ')})`,
        cite: def?.meta.cite ?? '', unit: def?.meta.unit ?? 'money', value: val.toString(), deps: [],
      });
    }
    return val;
  }

  /** Evaluate every defined node. Errors are captured per node, never thrown. */
  evaluateAll(): void {
    for (const id of this.defs.keys()) {
      try { this.v(id); } catch { /* recorded in this.errors */ }
    }
  }

  node(id: string): TraceNode | undefined {
    const leaf = this.leaf.get(id);
    if (leaf) return leaf;
    const def = this.defs.get(id);
    if (!def) return undefined;
    const err = this.errors.get(id);
    const unit = def.meta.unit ?? 'money';
    const base = { id, kind: 'calc' as const, label: def.meta.label, cite: def.meta.cite, formula: def.meta.formula, form: def.meta.form, unit, deps: [...(this.edges.get(id) ?? [])] };
    if (err) return { ...base, value: '', error: err.message };
    const val = this.values.get(id);
    if (val === undefined) return { ...base, value: '' };
    const ov = this.overrideById.get(id);
    return { ...base, value: val.toString(), computed: this.computedRaw.get(id)?.toString(), override: ov };
  }

  /** All evaluated nodes (calc, input and law), keyed by id. */
  snapshot(): Record<string, TraceNode> {
    const out: Record<string, TraceNode> = {};
    for (const id of this.defs.keys()) { const n = this.node(id); if (n) out[id] = n; }
    for (const [id, n] of this.leaf) out[id] = n;
    return out;
  }
  evaluatedTemplates(): Set<string> {
    const s = new Set<string>();
    for (const id of this.values.keys()) if (this.defs.has(id)) s.add(templateOf(id));
    for (const g of this.sub.values()) for (const t of g.evaluatedTemplates()) s.add(t);
    return s;
  }
  definedTemplates(): Set<string> {
    return new Set([...this.defs.keys()].map(templateOf));
  }
}

/** Expand a trace into a tree (for the CLI and tests). Shared sub-trees are shown once. */
export function traceTree(nodes: Record<string, TraceNode>, id: string, maxDepth = 6): string {
  const seen = new Set<string>();
  const lines: string[] = [];
  const walk = (nid: string, depth: number) => {
    const n = nodes[nid];
    if (!n) { lines.push(`${'  '.repeat(depth)}${nid} (not evaluated)`); return; }
    const val = n.error ? `ERROR: ${n.error}` : n.kind === 'law' && n.unit === 'count' ? '(table)' : n.value;
    const ov = n.override ? `  [OVERRIDDEN: computed ${n.computed}, reason: ${n.override.reason}]` : '';
    lines.push(`${'  '.repeat(depth)}${n.label} = ${val}${ov}   <${n.id}> {${n.cite}}`);
    if (n.formula && depth < maxDepth) lines.push(`${'  '.repeat(depth)}  formula: ${n.formula}`);
    if (seen.has(nid)) { if (n.deps.length) lines.push(`${'  '.repeat(depth + 1)}(inputs shown above)`); return; }
    seen.add(nid);
    if (depth >= maxDepth) return;
    for (const d of n.deps) walk(d, depth + 1);
  };
  walk(id, 0);
  return lines.join('\n');
}
