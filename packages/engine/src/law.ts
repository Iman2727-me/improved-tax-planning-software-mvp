/**
 * Law interface seen by the engine. The engine never loads files; @taxplan/law builds a LawYear
 * from versioned JSON and hands it in.
 */
export interface LawLeaf {
  v: unknown;
  /** Citation: document + section/table/line. */
  src: string;
  url?: string;
  /** true only when read from an official source. Anything else is TODO(LAW) and the engine refuses it. */
  verified: boolean;
  /** Set on projected years: how the value was derived (e.g. "indexed 2.5% from 2027"). */
  assumption?: string;
  note?: string;
  quote?: string;
}

export interface LawYear {
  year: number;
  /** Lookup by dotted key, e.g. "qbi.threshold.mfj" or "states.KS.brackets.mfj". */
  get(key: string): LawLeaf | undefined;
  keys(): string[];
}

export function lawFromObject(year: number, tree: Record<string, unknown>): LawYear {
  const flat = new Map<string, LawLeaf>();
  const walk = (node: any, prefix: string) => {
    if (node && typeof node === 'object' && !Array.isArray(node)) {
      if ('v' in node && 'src' in node) { flat.set(prefix, node as LawLeaf); return; }
      for (const [k, child] of Object.entries(node)) walk(child, prefix ? `${prefix}.${k}` : k);
    }
  };
  walk(tree, '');
  return { year, get: (k) => flat.get(k), keys: () => [...flat.keys()] };
}
