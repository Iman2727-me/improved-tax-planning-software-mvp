import { useEffect, useMemo, useState } from 'react';
import { applyChange, explainDifference, optimizeLever, projectHousehold, type Change, type Household, type OptimizeResult, type Projection, type Scenario, type YearResult } from '@taxplan/engine';
import { lawFor, lawTable } from '@taxplan/law';
import { freshState, loadState, saveState, type AppState, type ClientState } from './store.ts';
import { leversFor, type LeverDef } from './levers.ts';
import { marginalRate, scanIdeas, type Idea } from './ideas.ts';
import { Forms, type DetailRow, type Details } from './forms.tsx';
import { SaleCard, analyzeSale, saleConclusion } from './sale.tsx';
import { PaymentsCard, payGuideText } from './payments.tsx';
import { FILED_LINES, filedFor } from '@taxplan/demo';
import { Num, Term, TraceCtx, delta, fmt, v, GLOSSARY, type TraceTarget } from './ui.tsx';

const TABS = ['Plan', 'QBI & limits', 'Compare', 'Multi-year', 'Inputs', 'Base year', 'Carryforwards', 'Flags & law', 'Report', 'Review'] as const;
const MORE: string[] = ['Inputs', 'Base year', 'Carryforwards', 'Flags & law', 'Report', 'Review'];

/** Years the projection must cover so that no year in which a plan still produces income or tax is left out. */
function neededYears(h: Household, scenarios: Scenario[]): number {
  let last = h.planYear;
  const sale = (x: any) => { if (x && x.method === 'installment') last = Math.max(last, Number(x.saleYear) + Number(x.noteYears ?? 0)); };
  for (const x of h.years[h.planYear]?.sales ?? []) sale(x);
  for (const sc of scenarios) for (const ch of sc.changes) { if (ch.year) last = Math.max(last, ch.year); if (ch.path.startsWith('sales[')) sale(ch.value); }
  return last - h.planYear + 1;
}
/** How an option compares with doing nothing: this year, and over every projected year. Tax moved to later years is not a saving. */
function verdict(base: Projection, opt: Projection) {
  const tot = (p: Projection) => p.results.reduce((a, r) => a + v(r, 'plan.totalTax'), 0);
  const d1 = v(opt.results[0], 'plan.totalTax') - v(base.results[0], 'plan.totalTax');
  const dAll = tot(opt) - tot(base);
  const span = base.years.length > 1 ? `${base.years[0]}–${base.years[base.years.length - 1]}` : String(base.years[0]);
  const timing = base.years.length > 1 && Math.abs(dAll - d1) > Math.max(500, Math.abs(d1) * 0.02);
  // Same direction and at least as large over the whole period: the effect repeats, it is not a shift.
  const repeats = (d1 < 0) === (dAll < 0) && Math.abs(dAll) >= Math.abs(d1);
  return { d1, dAll, span, timing, repeats };
}
/** A button that asks for a second click instead of opening a browser dialog. */
function ConfirmButton({ label, confirmLabel, className, onConfirm, title }: { label: string; confirmLabel: string; className?: string; onConfirm: () => void; title?: string }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 4000); return () => clearTimeout(t); }, [armed]);
  return <button className={className} title={title} onClick={() => { if (armed) { setArmed(false); onConfirm(); } else setArmed(true); }}>{armed ? confirmLabel : label}</button>;
}
const usd = (n: number) => `$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;
type Tab = (typeof TABS)[number];
const COLORS = ['#667085', '#1f4e79', '#c2410c', '#177245', '#7c3aed', '#b42318'];

const LINES: Array<[string, string] | string> = [
  'Income', ['f1040.wages', 'Wages'], ['f1040.taxableInterest', 'Taxable interest'], ['f1040.ordinaryDividends', 'Ordinary dividends'], ['f1040.iraTaxable', 'Taxable IRA distributions'],
  ['f1040.pensionsTaxable', 'Taxable pensions'], ['f1040.ssTaxable', 'Taxable Social Security'], ['f1040.capitalGain', 'Capital gain or loss'], ['sch1.schC', 'Business income (Schedule C)'],
  ['sch1.schE', 'Rentals and K-1s (Schedule E)'], ['sch1.otherIncome', 'Other income, net of NOL'], ['f1040.totalIncome', 'Total income'], ['f1040.adjustments', 'Adjustments'], ['f1040.agi', 'Adjusted gross income'],
  'Deductions', ['std.total', 'Standard deduction'], ['schA.totalBeforeLimit', 'Itemized deductions'], ['ded.itemizing', 'Itemizing?'], ['f1040.standardOrItemized', 'Deduction taken'], ['sch1A.total', 'Senior deduction (Schedule 1-A)'],
  ['qbi.tiBefore', 'Taxable income before QBI'], ['qbi.componentTotal', 'QBI component'], ['qbi.incomeLimit', 'QBI income limit (cap)'], ['qbi.deduction', 'QBI deduction'], ['f1040.taxableIncome', 'Taxable income'],
  'Federal tax', ['f1040.tax', 'Income tax'], ['amt.tax', 'Alternative minimum tax'], ['f1040.nonrefundableCredits', 'Credits'], ['ctc.nonrefundable', '· of which child tax credit'], ['credits.amtCredit', '· of which prior-year minimum tax credit (Form 8801)'], ['sch2.seTax', 'Self-employment tax'], ['f8959.tax', 'Additional Medicare Tax'], ['niit.tax', 'Net investment income tax'],
  ['f1040.totalTax', 'Total federal tax'], ['f1040.totalPayments', 'Payments'], ['f1040.balanceDue', 'Balance due (refund)'],
  'Other tax costs', ['plan.entityPayrollTax', 'Payroll tax on officer salary'], ['plan.stateTax', 'State income tax'], ['plan.entityLevelTax', 'State entity-level tax (PTET)'], ['plan.totalTax', 'Total tax cost'], ['irmaa.annual', 'Medicare surcharge two years later'],
];

export function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [sel, setSel] = useState<string>(() => state.order[0]!);
  const [q, setQ] = useState('');
  const [trace, setTrace] = useState<TraceTarget | null>(null);
  const [plain, setPlain] = useState(false);
  const [user, setUser] = useState<string>(() => { try { return localStorage.getItem('taxplan-user') ?? 'Preparer'; } catch { return 'Preparer'; } });
  useEffect(() => { try { localStorage.setItem('taxplan-user', user); } catch { /* ignore */ } }, [user]);
  const [welcome, setWelcome] = useState<boolean>(() => { try { return localStorage.getItem('taxplan-welcome-seen') !== '1'; } catch { return true; } });
  const closeWelcome = (id?: string) => { try { localStorage.setItem('taxplan-welcome-seen', '1'); } catch { /* ignore */ } if (id) setSel(id); setWelcome(false); };
  useEffect(() => saveState(state), [state]);
  const update = (id: string, fn: (c: ClientState) => ClientState) => setState((s) => ({ ...s, clients: { ...s.clients, [id]: fn(s.clients[id]!) } }));
  const client = state.clients[sel];
  const list = state.order.map((id) => state.clients[id]!).filter((c) => (c.household.name + c.household.question).toLowerCase().includes(q.toLowerCase()));

  const copyClient = () => {
    if (!client) return;
    const id = `copy-${Date.now().toString(36)}`;
    const h = structuredClone(client.household); h.id = id; h.name = `${h.name} (my copy)`;
    setState((s) => ({ clients: { ...s.clients, [id]: { household: h, scenarios: [], notes: '', status: 'Not started' } }, order: [...s.order, id] }));
    setSel(id);
  };

  return (
    <TraceCtx.Provider value={setTrace}>
      <div className="banner">
        <span><b>Demo.</b> Fictional clients. Not tax advice. No CPA has reviewed the calculations.</span>
        <span>
          <ConfirmButton className="btn small" label="Reset demo" confirmLabel="Click again to reset everything" title="Restores every sample client and removes your options and edits" onConfirm={() => { const f = freshState(); setState(f); setSel(f.order[0]!); setTrace(null); }} />
        </span>
      </div>
      <div className="top"><h1>Improved Tax Planning Software MVP</h1><span className="muted" style={{ color: '#cfe0f0' }}>Sample Tax Firm (fictional)</span><span className="sp" /><label className="who">Working as <input value={user} onChange={(e) => setUser(e.target.value)} aria-label="Your name, recorded in the change history" /></label><button className="btn small" onClick={() => setWelcome(true)}>How this works</button></div>
      {welcome && <div className="welcome" role="dialog" aria-label="Welcome"><div className="wbox">
        <h2>Welcome. Here is how this works.</h2>
        <p className="lead">This tool answers one kind of question: <b>“If my client changes something before year-end, how much tax do they save?”</b></p>
        <ol className="steps3">
          <li><b>Pick a client.</b> Each one is a made-up person with a real-world tax question.</li>
          <li><b>Press “Find savings.”</b> The app tests the common tax moves for that client and lists the ones that save money.</li>
          <li><b>Press “Try it” on any idea.</b> You see the tax before and after, side by side. Click any number to see exactly how it was calculated.</li>
        </ol>
        <p className="muted">Nothing here is real and nothing can break. “Reset demo” at the top puts everything back.</p>
        <h3>Pick a client to start</h3>
        <div className="pick">{['exitman', 'dana', 'stateline', 'buildwell', 'priya', 'carryover', 'placeholder', 'sampleton'].filter((id) => state.clients[id]).map((id, i) => { const c = state.clients[id]!; return <button key={id} onClick={() => closeWelcome(id)}><b>{c.household.name}{i === 0 ? <span className="tag" style={{ background: '#dff3e7', color: '#0f6b3c' }}>Good first pick</span> : null}</b><span>{c.household.question}</span></button>; })}</div>
        <button className="btn" style={{ marginTop: 14 }} onClick={() => closeWelcome()}>Skip, just let me look around</button>
      </div></div>}
      <div className="layout">
        <aside className="side">
          <div className="sidehead">Clients</div>
          <input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search clients" />
          {list.map((c) => (
            <button key={c.household.id} className={`client ${c.household.id === sel ? 'on' : ''}`} onClick={() => { setSel(c.household.id); setTrace(null); }}>
              <b>{c.household.name}</b><small>{c.household.question}</small>
              <span className={`pill s${['Not started', 'In progress', 'Ready for review', 'Reviewed'].indexOf(c.status)}`}>{c.status}</span>
            </button>
          ))}
          {!list.length && <p className="muted">No clients match “{q}”.</p>}
          <button className="btn small" style={{ marginTop: 8 }} onClick={copyClient} title="Makes a copy you can change freely, without touching the sample">+ Make my own copy of this client</button>
        </aside>
        <main className="main">{client ? <Workspace key={client.household.id} c={client} plain={plain} user={user} update={(fn) => update(client.household.id, fn)} /> : <p>Select a client.</p>}</main>
      </div>
      {trace && <TraceDrawer t={trace} setT={setTrace} onOverride={(year, nodeId, value, reason) => client && update(client.household.id, (c) => {
        const h = structuredClone(c.household); const f = h.years[year]; if (!f) return c;
        f.overrides = (f.overrides ?? []).filter((o) => o.nodeId !== nodeId);
        if (value !== null) f.overrides.push({ nodeId, value, reason, user: user || 'Preparer', at: new Date().toISOString().slice(0, 10), source: 'manual' });
        const what = value !== null ? `Override ${year} ${nodeId} = ${value}. Reason: ${reason}` : `Override removed: ${year} ${nodeId}`;
        return { ...c, household: h, history: [...(c.history ?? []), { at: new Date().toISOString(), who: user || 'Preparer', what }].slice(-300) };
      })} />}
    </TraceCtx.Provider>
  );
}

function Workspace({ c, update: rawUpdate, plain, user }: { c: ClientState; update: (fn: (c: ClientState) => ClientState) => void; plain: boolean; user: string }) {
  // Every change is recorded with who made it and when.
  const pending: string[] = [];
  const log = (what: string) => { pending.push(what); };
  const update = (fn: (c: ClientState) => ClientState) => { const notes = pending.splice(0); rawUpdate((x) => { const n = fn(x); return notes.length ? { ...n, history: [...(n.history ?? []), ...notes.map((what) => ({ at: new Date().toISOString(), who: user || 'Preparer', what }))].slice(-300) } : n; }); };
  const h = c.household;
  const [tab, setTab] = useState<Tab>('Plan');
  const [active, setActive] = useState('base');
  const [yearsWanted, setYears] = useState(5);
  const scenarios: Scenario[] = c.scenarios;
  const minYears = Math.min(10, neededYears(h, scenarios));
  const years = Math.max(yearsWanted, minYears);
  const all = useMemo(() => {
    const run = (sc?: Scenario): Projection | { error: string } => { try { return projectHousehold(h, lawFor, sc, { count: years }); } catch (e) { return { error: (e as Error).message }; } };
    return { base: run(undefined), scen: scenarios.map((s) => ({ s, p: run(s) })) };
  }, [h, scenarios, years]);
  const baseYearResult = useMemo(() => { try { return projectHousehold(h, lawFor, undefined, { startYear: h.baseYear, count: 1 }).results[0]; } catch { return undefined; } }, [h]);
  const [hist, setHist] = useState<ClientState[]>([]);
  const snap = () => setHist((x) => [...x.slice(-39), c]);
  const undo = () => { const prev = hist[hist.length - 1]; if (!prev) return; setHist((x) => x.slice(0, -1)); update(() => prev); if (active !== 'base' && !prev.scenarios.some((x) => x.id === active)) setActive('base'); };
  useEffect(() => { const on = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !(e.target instanceof HTMLInputElement && e.target.value !== e.target.defaultValue && document.activeElement === e.target && !e.target.classList.contains('cell'))) { e.preventDefault(); undo(); } }; window.addEventListener('keydown', on); return () => window.removeEventListener('keydown', on); });
  if ('error' in all.base) return (<div>
    <div className="card"><h3>This client could not be computed</h3><p>{all.base.error}</p><p className="muted">Correct the missing or malformed value below, or use Reset demo to restore every sample client.</p></div>
    <Inputs h={h} setH={(nh) => update((x) => ({ ...x, household: nh }))} />
  </div>);
  const baseP = all.base;
  const act = all.scen.find((x) => x.s.id === active);
  const actP: Projection = act && !('error' in act.p) ? act.p : baseP;
  const actName = act ? act.s.name : 'No changes';
  const r0 = actP.results[0]!, b0 = baseP.results[0]!;

  const setScenarios = (fn: (s: Scenario[]) => Scenario[]) => { snap(); update((c) => ({ ...c, scenarios: fn(c.scenarios), status: c.status === 'Not started' ? 'In progress' : c.status })); };
  const addScenario = (from?: Scenario) => { const id = `s${Date.now().toString(36)}`; setScenarios((s) => [...s, { id, name: from ? `${from.name} (copy)` : `Option ${s.length + 1}`, changes: from ? structuredClone(from.changes) : [] }]); setActive(id); };
  const autoName = (chs: Change[]) => { const t = (chs[0]?.label ?? 'Option').replace(/\s+/g, ' '); return t.length > 46 ? `${t.slice(0, 44)}…` : t; };
  const createOptions = (opts: Array<{ name: string; changes: Change[] }>) => { log(`Created options: ${opts.map((o) => o.name).join('; ')}`); const stamp = Date.now().toString(36); setScenarios((s) => [...s, ...opts.map((o, i) => ({ id: `s${stamp}${i}`, name: o.name, changes: o.changes }))]); setActive(`s${stamp}${opts.length - 1}`); };
  const addChanges = (chs: Change[], optionName?: string) => {
    log(`${act ? `“${act.s.name}”` : 'New option'}: ${chs.map((x) => x.label).join('; ')}`);
    if (!act) { const id = `s${Date.now().toString(36)}`; setScenarios((s) => [...s, { id, name: optionName ?? autoName(chs), changes: chs }]); setActive(id); }
    else setScenarios((s) => s.map((x) => (x.id === active ? { ...x, changes: [...x.changes.filter((o) => !chs.some((n) => n.path === o.path && n.year === o.year && n.op === 'set' && o.op === 'set')), ...chs] } : x)));
  };

  const onEdit = (path: string, value: number, label: string) => {
    if (!act) {
      snap(); log(`Current-year estimate: ${label} set to ${Math.round(value).toLocaleString('en-US')}`);
      update((c) => { const nh = structuredClone(c.household); try { applyChange(nh.years[nh.planYear]!, { id: 'edit', label, path, op: 'set', value }); } catch { return c; } return { ...c, household: nh, status: c.status === 'Not started' ? 'In progress' : c.status }; });
    } else addChanges([{ id: `f${Date.now().toString(36)}`, label: `${label}: ${Math.round(value).toLocaleString('en-US')}`, path, op: 'set', value, year: h.planYear, lever: 'form' }]);
  };
  const onAppend = (path: string, value: unknown, label: string) => {
    if (!act) { snap(); log(label); }
    if (!act) update((c) => { const nh = structuredClone(c.household); try { applyChange(nh.years[nh.planYear]!, { id: 'add', label, path, op: 'append', value }); } catch { return c; } return { ...c, household: nh, status: c.status === 'Not started' ? 'In progress' : c.status }; });
    else addChanges([{ id: `a${Date.now().toString(36)}`, label, path, op: 'append', value, year: h.planYear, lever: 'form' }]);
  };
  const onRemove = (path: string, label: string) => {
    if (!act) { snap(); log(label); update((c) => { const nh = structuredClone(c.household); try { applyChange(nh.years[nh.planYear]!, { id: 'rm', label, path, op: 'remove' }); } catch { return c; } return { ...c, household: nh }; }); }
    else addChanges([{ id: `r${Date.now().toString(36)}`, label, path, op: 'remove', year: h.planYear, lever: 'form' }]);
  };
  const onText = (path: string, value: string) => {
    if (!act) { snap(); update((c) => { const nh = structuredClone(c.household); try { applyChange(nh.years[nh.planYear]!, { id: 'tx', label: 'Renamed', path, op: 'set', value }); } catch { return c; } return { ...c, household: nh }; }); }
    else addChanges([{ id: `t${Date.now().toString(36)}`, label: `Renamed to ${value}`, path, op: 'set', value, year: h.planYear, lever: 'form' }]);
  };
  const dKey = `${act?.s.id ?? 'base'}|`;
  const details: Details = Object.fromEntries(Object.entries(c.details ?? {}).filter(([k]) => k.startsWith(dKey)).map(([k, rows]) => [k.slice(dKey.length), rows]));
  const setDetail = (path: string, rows: DetailRow[] | null) => update((x) => { const d = { ...(x.details ?? {}) }; if (rows === null) delete d[dKey + path]; else d[dKey + path] = rows; return { ...x, details: d }; });
  const editedPaths = new Set((act?.s.changes ?? []).filter((ch) => ch.op === 'set').map((ch) => ch.path));
  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div><h2>{h.name}</h2><div className="muted">Planning for {h.planYear} · {h.state ?? ''} resident</div></div>
          <label className="noprint">Status <select value={c.status} onChange={(e) => { log(`Status changed to ${e.target.value}`); update((x) => ({ ...x, status: e.target.value as ClientState['status'] })); }}>{['Not started', 'In progress', 'Ready for review', 'Reviewed'].map((s) => <option key={s}>{s}</option>)}</select></label>
        </div>
        <p className="question">{h.question}</p>
        <details className="about"><summary>About this client</summary><p>{h.story}</p></details>
        {plain && <p className="muted" style={{ marginBottom: 0 }}>How to read this screen: “Current path” is what happens if nothing changes. Add a scenario, pull a lever, and the totals show the difference. Click any number to see how it was computed.</p>}
      </div>

      <div className="scen noprint">
        <span className="chiplabel">You are looking at:</span>
        <button className={`tab ${!act ? 'on' : ''}`} onClick={() => setActive('base')} title="What happens if the client changes nothing">No changes</button>
        {scenarios.map((s) => <button key={s.id} className={`tab ${active === s.id ? 'on' : ''}`} onClick={() => setActive(s.id)}>{s.name}</button>)}
        <button className="btn small" onClick={() => addScenario()} title="An option is a set of changes you want to test against doing nothing">+ New option</button>
        {act && <>
          <button className="btn small" onClick={() => addScenario(act.s)}>Duplicate</button>
          <input className="rename" key={act.s.id} defaultValue={act.s.name} aria-label="Name of this option" title="Rename this option" onBlur={(e) => { const n = e.target.value.trim(); if (n && n !== act.s.name) setScenarios((s) => s.map((x) => (x.id === act.s.id ? { ...x, name: n } : x))); }} onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }} />
          <ConfirmButton className="btn small danger" label="Delete" confirmLabel="Click again to delete" onConfirm={() => { setScenarios((s) => s.filter((x) => x.id !== act.s.id)); setActive('base'); }} />
        </>}
      </div>
      {act && 'error' in act.p && <div className="flag error">This scenario could not be computed: {act.p.error}. Remove the last change to continue.</div>}

      <div className="livebar noprint" aria-live="polite">
        <div><label>Federal: {v(r0, 'f1040.balanceDue') >= 0 ? 'still due after payments' : 'refund after payments'}</label><Num r={r0} id="f1040.balanceDue" scenarioName={actName} /><span className="sub">with the {r0.year} return</span></div>
        <div><label>State: {v(r0, 'st[KS].balanceDue') + v(r0, 'st[MO].balanceDue') >= 0 ? 'still due after payments' : 'refund after payments'}</label><b className="plainnum">{fmt(v(r0, 'st[KS].balanceDue') + v(r0, 'st[MO].balanceDue'))}</b><span className="sub">with the {r0.year} return</span></div>
        <div><label>Total tax for {r0.year}, before payments</label><Num r={r0} id="plan.totalTax" scenarioName={actName} />
          <span className="sub">{(() => { if (!act) return 'federal + state + payroll'; const vd = verdict(baseP, actP); if (vd.d1 === 0 && vd.dAll === 0) return 'same as no changes';
            return vd.timing ? <span className="chip neutral">{vd.d1 <= 0 ? '−' : '+'}{usd(vd.d1)} in {r0.year} · {vd.dAll <= 0 ? '−' : '+'}{usd(vd.dAll)} over {vd.span}</span> : <span className={`chip ${vd.d1 < 0 ? 'down' : 'up'}`}>{vd.d1 <= 0 ? '−' : '+'}{usd(vd.d1)} vs. no changes</span>; })()}</span></div>
        <div><label>Taxable income</label><Num r={r0} id="f1040.taxableIncome" scenarioName={actName} /><span className="sub">&nbsp;</span></div>
        <div><label>QBI deduction</label><Num r={r0} id="qbi.deduction" scenarioName={actName} /><span className="sub">&nbsp;</span></div>
        <span className="sp" />
        <button className="btn small" onClick={undo} disabled={!hist.length} title={hist.length ? 'Undo the last change (Ctrl or Cmd + Z)' : 'Nothing to undo yet'}>↶ Undo</button>
      </div>

      <div className="tabs noprint">
        {([['Plan', 'Overview', 'Where the client stands and what could save tax'], ['Compare', 'Side by side', 'Every option next to doing nothing, line by line'], ['Multi-year', 'Future years', 'The same options projected up to ten years'], ['QBI & limits', 'Accountant detail', 'The QBI worksheet and every income-based limit']] as Array<[Tab, string, string]>).map(([t, label, tip]) => <button key={t} title={tip} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{label}</button>)}
        <select className={`more ${MORE.includes(tab) ? 'on' : ''}`} aria-label="More views" value={MORE.includes(tab) ? tab : ''} onChange={(e) => e.target.value && setTab(e.target.value as Tab)}>
          <option value="">More views…</option><option value="Report">Report to give the client</option><option value="Inputs">Change the client’s numbers</option><option value="Base year">Check against last year’s filed return</option><option value="Carryforwards">Losses carried from earlier years</option><option value="Flags & law">Warnings and tax law sources</option><option value="Review">Review sign-off and change history</option>
        </select>
      </div>

      {tab === 'Plan' && <PlanTab h={h} r={r0} b={b0} actP={actP} name={actName} isBase={!act} scenario={act?.s} addChanges={addChanges} plain={plain}
        goTab={setTab} nScenarios={scenarios.length} facts={actP.facts[0]!} onEdit={onEdit} editedPaths={editedPaths} details={details} setDetail={setDetail} onAppend={onAppend} baseForForms={act ? { r: b0, facts: baseP.facts[0]! } : undefined} baseP={baseP} createOptions={createOptions} onRemove={onRemove} onText={onText} baseYearRefund={Math.max(0, -v(baseYearResult, 'f1040.balanceDue'))}
        removeChange={(id) => setScenarios((s) => s.map((x) => (x.id === active ? { ...x, changes: x.changes.filter((ch) => ch.id !== id) } : x)))}
        notes={act?.s.notes ?? c.notes} setNotes={(t) => (act ? setScenarios((s) => s.map((x) => (x.id === active ? { ...x, notes: t } : x))) : update((x) => ({ ...x, notes: t })))} />}
      {tab === 'Compare' && <CompareTab base={baseP} scen={all.scen.filter((x) => !('error' in x.p)) as Array<{ s: Scenario; p: Projection }>} h={h} />}
      {tab === 'Multi-year' && <MultiYear base={baseP} scen={all.scen.filter((x) => !('error' in x.p)) as Array<{ s: Scenario; p: Projection }>} active={actP} name={actName} years={years} setYears={setYears} minYears={minYears} />}
      {tab === 'Inputs' && <Inputs h={h} setH={(nh) => update((x) => ({ ...x, household: nh, status: x.status === 'Not started' ? 'In progress' : x.status }))} />}
      {tab === 'Base year' && <BaseYear h={h} r={baseYearResult} setFiled={(node, val) => update((x) => { const nh = structuredClone(x.household); const f = nh.years[nh.baseYear]!; f.filed = { ...(f.filed ?? {}) }; if (val === null) delete f.filed[node]; else f.filed[node] = val; return { ...x, household: nh }; })} />}
      {tab === 'Review' && <Review c={c} user={user} onSign={(note) => { log(`Reviewer sign-off by ${user}`); update((x) => ({ ...x, status: 'Reviewed', signoff: { by: user || 'Reviewer', at: new Date().toISOString(), note } })); }} onClear={() => { log('Sign-off removed'); update((x) => ({ ...x, signoff: null, status: 'Ready for review' })); }} />}
      {tab === 'QBI & limits' && <QbiTab r={r0} name={actName} />}
      {tab === 'Carryforwards' && <Carry p={actP} name={actName} />}
      {tab === 'Flags & law' && <FlagsLaw p={actP} />}
      {tab === 'Report' && <Report h={h} base={baseP} scen={all.scen.filter((x) => !('error' in x.p)) as Array<{ s: Scenario; p: Projection }>} notes={c.notes} signoff={c.signoff ?? null} />}
    </div>
  );
}

function Totals({ r, b, name }: { r: YearResult; b: YearResult; name: string }) {
  const items: Array<[string, string]> = ([['plan.totalTax', 'Total tax'], ['f1040.totalTax', 'Federal'], ['plan.stateTax', 'State'], ['plan.entityLevelTax', 'State tax paid by the business'], ['plan.entityPayrollTax', 'Payroll tax on salary'], ['qbi.deduction', 'QBI deduction']] as Array<[string, string]>).filter(([id]) => id === 'plan.totalTax' || id === 'f1040.totalTax' || v(r, id) !== 0 || v(b, id) !== 0);
  return <div className="totals">{items.map(([id, label]) => { const d = delta(v(b, id), v(r, id)); const up = v(r, id) > v(b, id); const goodWhenUp = id === 'qbi.deduction'; return (
    <div className="tot" key={id}><label>{label}</label><Num r={r} id={id} scenarioName={name} />{d && <div className={`d ${up !== goodWhenUp ? 'up' : 'down'}`}>{d}</div>}</div>); })}</div>;
}

function Chain({ h, r, name }: { h: Household; r: YearResult; name: string }) {
  const f = h.years[r.year] ?? h.years[h.planYear]!;
  const has = (id: string) => !!r.nodes[id];
  const ents = Object.keys(r.nodes).filter((k) => /^act\[[^\]]+\]\.taxable$/.test(k)).map((k) => k.slice(4, k.indexOf(']')));
  const kindOf = (id: string) => (f.entities ?? []).find((e) => e.id === id)?.kind ?? (has(`off[${id}:${f.people[0]?.id}].wages`) ? 'scorp' : 'entity');
  const nameOf = (id: string) => r.nodes[`act[${id}].pct`]?.label.replace(': household ownership share', '') ?? id;
  const Row = ({ l, id }: { l: React.ReactNode; id: string }) => (has(id) ? <div className="row"><span>{l}</span><Num r={r} id={id} scenarioName={name} /></div> : null);
  const states = ['KS', 'MO'].filter((s) => has(`st[${s}].tax`));
  return (
    <div className="chain">
      <div className="col">{ents.length ? ents.map((id) => (
        <div className="box ent" key={id}><h4>{nameOf(id)}<span className="tag">{({ scorp: 'S corp', partnership: 'Partnership', soleProp: 'Sole prop', rental: 'Rental', externalK1: 'Outside K-1' } as any)[kindOf(id)] ?? ''}</span>{has(`ptet[${id}].paidTotal`) && v(r, `ptet[${id}].paidTotal`) > 0 ? <span className="tag warn">PTET</span> : null}</h4>
          <Row l="Gross profit" id={`ent[${id}].grossProfit`} /><Row l="Officer compensation" id={`ent[${id}].officerComp`} /><Row l="Payroll tax on officers" id={`ent[${id}].payrollTaxOnOfficers`} />
          <Row l="Depreciation" id={`ent[${id}].depreciation`} /><Row l={<Term t="Sec. 179" />} id={`ent[${id}].sec179`} /><Row l={<Term t="PTET">PTET deducted</Term>} id={`ent[${id}].ptetDeduction`} /><Row l="Ordinary income" id={`ent[${id}].ordinaryIncome`} /><Row l="W-2 wages" id={`ent[${id}].w2Wages`} />
        </div>)) : <div className="box ent"><h4>No businesses or rentals</h4><span className="muted">This household has wage, investment or retirement income only.</span></div>}</div>
      <div className="arrow">→</div>
      <div className="col">{ents.map((id) => (
        <div className="box k1" key={id}><h4>{kindOf(id) === 'soleProp' ? 'Schedule C' : kindOf(id) === 'rental' ? 'Schedule E' : <Term t="K-1" />} to the household</h4>
          <Row l="Share of income" id={`act[${id}].ordinary`} /><Row l="Reported after loss limits" id={`act[${id}].taxable`} /><Row l="Loss suspended (passive)" id={`passive[${id}].suspended`} />
          <Row l={<Term t="QBI" />} id={`qbiE[${id}].qbi`} /><Row l="Year-end basis" id={`basis[${id}].end`} />
        </div>))}</div>
      <div className="arrow">→</div>
      <div className="col"><div className="box ind"><h4>Form 1040</h4>
        <Row l="Wages" id="f1040.wages" /><Row l={<Term t="AGI" />} id="f1040.agi" /><Row l="Deduction taken" id="f1040.standardOrItemized" /><Row l="Taxable income before QBI" id="qbi.tiBefore" />
        <Row l="QBI income limit (cap)" id="qbi.incomeLimit" /><Row l={<Term t="QBI">QBI deduction</Term>} id="qbi.deduction" /><Row l="Taxable income" id="f1040.taxableIncome" /><Row l="Income tax" id="f1040.tax" />
        <Row l={<Term t="AMT" />} id="amt.tax" /><Row l="Self-employment tax" id="sch2.seTax" /><Row l={<Term t="NIIT" />} id="niit.tax" /><Row l="Total federal tax" id="f1040.totalTax" />
      </div></div>
      <div className="arrow">→</div>
      <div className="col">{states.length ? states.map((s) => (
        <div className="box st" key={s}><h4>{s === 'KS' ? 'Kansas' : 'Missouri'} return</h4>
          <Row l="State AGI" id={`st[${s}].agi`} /><Row l="Income percentage" id={`st[${s}].allocationPct`} /><Row l="Tax before credits" id={`st[${s}].taxBeforeCredits`} />
          <Row l="Other-state credit" id={`st[${s}].otherStateCredit`} /><Row l="PTET credit" id={`st[${s}].ptetCredit`} /><Row l="Tax after credits" id={`st[${s}].tax`} /><Row l="Balance due (refund)" id={`st[${s}].balanceDue`} />
        </div>)) : <div className="box st"><h4>State</h4><span className="muted">No Kansas or Missouri return.</span></div>}</div>
    </div>
  );
}

function PlanTab(p: { onRemove: (path: string, label: string) => void; onText: (path: string, value: string) => void; baseP: Projection; createOptions: (o: Array<{ name: string; changes: Change[] }>) => void; baseYearRefund: number; baseForForms?: { r: YearResult; facts: import('@taxplan/engine').YearFacts }; onAppend: (path: string, value: unknown, label: string) => void; details: Details; setDetail: (path: string, rows: DetailRow[] | null) => void; facts: import('@taxplan/engine').YearFacts; onEdit: (path: string, value: number, label: string) => void; editedPaths: Set<string>; goTab: (t: Tab) => void; nScenarios: number; h: Household; r: YearResult; b: YearResult; actP: Projection; name: string; isBase: boolean; scenario?: Scenario; addChanges: (c: Change[], optionName?: string) => void; removeChange: (id: string) => void; notes: string; setNotes: (t: string) => void; plain: boolean }) {
  const { h, r, b, name } = p;
  const levers = useMemo(() => leversFor(h), [h]);
  const why = useMemo(() => (p.isBase ? null : explainDifference(b, r)), [b, r, p.isBase]);
  const marg = useMemo(() => { try { return marginalRate(h, p.scenario?.changes ?? []); } catch { return null; } }, [h, p.scenario]);
  const [ideas, setIdeas] = useState<Idea[] | null>(null);
  const vd = p.isBase ? null : verdict(p.baseP, p.actP);
  const sale = (p.facts.sales ?? []).find((x) => x.saleYear >= h.planYear) ?? (h.years[h.planYear]?.sales ?? [])[0];
  return (
    <div>
      <div className="card hero"><div className="stepno">{p.isBase ? `${r.year} if nothing changes` : `Result of “${name}”`}</div>
        {p.isBase
          ? <p className="sentence">If nothing changes, {h.name.split(' ')[0]}{h.name.includes('&') ? ' and ' + h.name.split('& ')[1]!.split(' ')[0] : ''} will pay about <b>${Math.round(v(r, 'plan.totalTax')).toLocaleString()}</b> in tax for {r.year}.</p>
          : vd && vd.timing
            ? <p className="sentence">This option {vd.repeats ? <b>changes the tax in more than one year</b> : <b>moves tax between years</b>}. {r.year} tax is <b>{usd(vd.d1)} {vd.d1 < 0 ? 'lower' : 'higher'}</b> than doing nothing, {vd.repeats ? 'and' : 'but'} over {vd.span} the total tax is <b className={vd.dAll <= 0 ? 'good' : 'bad'}>{usd(vd.dAll)} {vd.dAll <= 0 ? 'less' : 'more'}</b>. {vd.d1 < 0 && vd.dAll >= 0 ? 'The lower tax this year is a deferral, not a saving.' : ''}{sale ? ' Tax alone does not settle the sale decision: see the after-tax cash comparison below.' : ''}</p>
            : <p className="sentence">With this option the {r.year} tax is <b>${Math.round(v(r, 'plan.totalTax')).toLocaleString()}</b>{vd && vd.d1 === 0 ? ', the same as doing nothing.' : <>, which is <b className={vd && vd.d1 < 0 ? 'good' : 'bad'}>{usd(vd?.d1 ?? 0)} {vd && vd.d1 < 0 ? 'less' : 'more'}</b> than doing nothing{vd && p.baseP.years.length > 1 ? ` (${usd(vd.dAll)} ${vd.dAll <= 0 ? 'less' : 'more'} over ${vd.span})` : ''}.</>}</p>}
        <div className="muted" style={{ marginBottom: 6 }}>That total is made up of:</div>
        <Totals r={r} b={b} name={name} />
        {why && <p className="why">{r.year}: {why.summary.replace(/^Why: /, '')}{vd?.timing ? ' Later years differ; see Future years.' : ''}</p>}
        <p className="hint">{marg !== null ? `Each extra $1,000 this client earns costs about $${Math.round(marg * 1000).toLocaleString()} in tax (${(marg * 100).toFixed(0)}% marginal rate, all taxes and phase-outs included).` : ''}</p>
        {!p.isBase && <div className="noprint" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}><button className="btn primary" onClick={() => p.goTab('Compare')}>See it side by side</button><button className="btn" onClick={() => p.goTab('Report')}>Make the client report</button></div>}
      </div>

      {sale && <SaleCard key={`${sale.id}-${name}`} h={h} sale={sale} others={p.scenario?.changes ?? []} activeName={name} onCreate={p.createOptions} />}

      <div className="card"><h3>The {r.year} return, form by form</h3>
        <p className="muted" style={{ marginTop: 0 }}>Planned from the owner’s side: the businesses are schedules under the individual return and flow into Form 1040. Pick a form on the left, type over any blue amount, and everything after it recalculates. {p.isBase ? 'Changes here update this client’s current-year estimate.' : `Changes here are saved as part of “${name}” so you can compare them with doing nothing.`}</p>
        <Forms h={h} r={r} facts={p.facts} name={name} onEdit={p.onEdit} edited={p.editedPaths} details={p.details} setDetail={p.setDetail} onAppend={p.onAppend} base={p.baseForForms} onRemove={p.onRemove} onText={p.onText} />
      </div>

      {p.scenario?.changes.length ? <div className="card"><h3>What this option changes</h3><ul className="changes">{p.scenario.changes.map((ch) => <li key={ch.id}><span>{ch.label}{ch.year ? <span className="tag">{ch.year}</span> : null}</span><button className="btn small danger noprint" onClick={() => p.removeChange(ch.id)} title="Take this change back out">Undo</button></li>)}</ul></div> : null}

      <div className={`card noprint ${p.nScenarios === 0 && !sale ? 'callout' : ''}`}><div className="stepno">{sale ? 'Other ways to lower the tax' : 'Find savings'}</div>
        {ideas === null ? <><p style={{ marginTop: 0 }}>Let the app test the common tax-saving moves for this client. It takes a second.</p><button className="btn primary big" onClick={() => setIdeas(scanIdeas(h))}>Find savings for this client</button></>
          : ideas.length === 0 ? <p className="muted" style={{ margin: 0 }}>None of the standard moves lowers this client’s tax by more than $250. You can still test your own change below.</p>
            : <><p style={{ marginTop: 0 }}>These moves would lower the tax. Press <b>Try it</b> on one to see the result.</p><ul className="ideas">{ideas.map((i, k) => <li key={k}><div><b>{i.title}</b><div className="save">saves about ${Math.round(i.saving).toLocaleString()}{i.years > 1 ? ` over ${i.years} years` : ''}</div><div className="muted small">{i.detail} <i>The accountant must confirm:</i> {i.check}</div></div>
              <button className="btn primary small" onClick={() => { p.addChanges(i.changes, i.title.length > 46 ? `${i.title.slice(0, 44)}…` : i.title); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Try it</button></li>)}</ul></>}
      </div>

      <details className="card fold noprint"><summary>Or test your own change</summary><p className="muted" style={{ margin: '8px 0' }}>Pick a topic, fill in the amount, and press Apply. {p.isBase ? 'It opens a new option.' : `It is added to “${name}”.`}</p>
        {levers.map((l) => <Lever key={l.id} l={l} h={h} scenario={p.scenario} apply={p.addChanges} />)}</details>

      <PaymentsCard h={h} r={r} facts={p.facts} name={name} changes={p.scenario?.changes ?? []} baseYearRefund={p.baseYearRefund} onEdit={p.onEdit}
        onSetEstimates={(q, label) => p.addChanges([{ id: `e${Date.now()}`, lever: 'estimates', op: 'set', path: 'payments.fedEstimates', year: h.planYear, value: q, label }])} />

      <details className="card fold"><summary>Notes</summary><textarea className="notes" style={{ marginTop: 8 }} value={p.notes} onChange={(e) => p.setNotes(e.target.value)} placeholder="Assumptions, client conversations, items to confirm…" /></details>
    </div>
  );
}

function Lever({ l, h, scenario, apply }: { l: LeverDef; h: Household; scenario?: Scenario; apply: (c: Change[]) => void }) {
  const [vals, setVals] = useState<Record<string, any>>(() => Object.fromEntries(l.fields.map((f) => [f.key, f.default])));
  const [opt, setOpt] = useState<OptimizeResult | null>(null);
  const [range, setRange] = useState(() => (l.optimize ? { min: l.optimize.min, max: l.optimize.max } : { min: 0, max: 0 }));
  const set = (k: string, val: any) => setVals((x) => ({ ...x, [k]: val }));
  return (
    <details className="lever"><summary>{l.title}</summary><div className="body">
      <p className="q">{l.question}</p><div className="rules">{l.rules}</div>
      <div className="fields">{l.fields.map((f) => (
        <label key={f.key} title={f.help}>{f.label}
          {f.type === 'select' ? <select value={String(vals[f.key])} onChange={(e) => set(f.key, e.target.value)}>{f.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
            : f.type === 'bool' ? <div><input type="checkbox" checked={!!vals[f.key]} onChange={(e) => set(f.key, e.target.checked)} /></div>
              : <input type={f.type === 'text' ? 'text' : 'number'} value={vals[f.key] as any} onChange={(e) => set(f.key, f.type === 'text' ? e.target.value : e.target.value === '' ? '' : Number(e.target.value))} />}
        </label>))}</div>
      <button className="btn primary small" onClick={() => { try { apply(l.build(vals)); window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { alert((e as Error).message); } }}>Apply and see the result</button>
      {l.optimize && <div style={{ marginTop: 12 }}>
        <div className="fields"><label>Reasonable range: lowest<input type="number" value={range.min} onChange={(e) => setRange((r) => ({ ...r, min: Number(e.target.value) }))} /></label><label>highest<input type="number" value={range.max} onChange={(e) => setRange((r) => ({ ...r, max: Number(e.target.value) }))} /></label></div>
        <button className="btn small" onClick={() => { if (range.max <= range.min) { alert('The highest value must be above the lowest.'); return; } const step = Math.max(1000, Math.round((range.max - range.min) / 30 / 1000) * 1000); setOpt(optimizeLever(h, lawFor, scenario, { path: l.optimize!.path, min: range.min, max: range.max, step, currentValue: Number(vals[l.fields[0]!.key]) })); }}>Find the lowest total tax in this range</button>
        {opt && <OptChart o={opt} label={l.optimize.label} onPick={(x) => { set(l.fields[0]!.key, x); apply(l.build({ ...vals, [l.fields[0]!.key]: x })); }} />}
      </div>}
    </div></details>
  );
}

function OptChart({ o, label, onPick }: { o: OptimizeResult; label: string; onPick: (x: number) => void }) {
  const W = 520, H = 200, pad = 46;
  const xs = o.points.map((p) => p.x), ys = o.points.map((p) => Number(p.objective));
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const X = (x: number) => pad + ((x - x0) / Math.max(1, x1 - x0)) * (W - pad - 10), Y = (y: number) => H - 26 - ((y - y0) / Math.max(1, y1 - y0)) * (H - 46);
  return (<div style={{ marginTop: 10 }}>
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Total tax cost by ${label}`}>
      <polyline fill="none" stroke="#1f4e79" strokeWidth="2" points={o.points.map((p) => `${X(p.x)},${Y(Number(p.objective))}`).join(' ')} />
      {o.points.map((p) => <circle key={p.x} cx={X(p.x)} cy={Y(Number(p.objective))} r={p.x === o.best.x ? 5 : 2.5} fill={p.x === o.best.x ? '#177245' : '#1f4e79'}><title>{`${label} $${p.x.toLocaleString()}: total tax $${Math.round(Number(p.objective)).toLocaleString()}`}</title></circle>)}
      {o.current && <circle cx={X(o.current.x)} cy={Y(Number(o.current.objective))} r="5" fill="none" stroke="#c2410c" strokeWidth="2" />}
      <text x={pad} y={H - 6} fontSize="11" fill="#667085">${x0.toLocaleString()}</text><text x={W - 10} y={H - 6} fontSize="11" fill="#667085" textAnchor="end">${x1.toLocaleString()}</text>
      <text x={4} y={Y(y1) + 4} fontSize="11" fill="#667085">${Math.round(y1 / 1000)}k</text><text x={4} y={Y(y0) + 4} fontSize="11" fill="#667085">${Math.round(y0 / 1000)}k</text>
    </svg>
    <p style={{ margin: '4px 0' }}>Lowest total tax in the range: <b>${o.best.x.toLocaleString()}</b> (total ${Math.round(Number(o.best.objective)).toLocaleString()}){o.current ? `. At $${o.current.x.toLocaleString()} it is $${Math.round(Number(o.current.objective)).toLocaleString()}.` : '.'} <button className="btn small" onClick={() => onPick(o.best.x)}>Use ${o.best.x.toLocaleString()}</button></p>
    <table><thead><tr><th>{label}</th><th>Federal tax</th><th>Payroll tax</th><th>State</th><th>QBI deduction</th><th>Total</th></tr></thead><tbody>
      {o.points.filter((_, i) => i % Math.ceil(o.points.length / 10) === 0 || _.x === o.best.x).map((p) => <tr key={p.x} className={p.x === o.best.x ? 'strong' : ''}><td>${p.x.toLocaleString()}</td><td>{fmt(p.parts['f1040.totalTax'])}</td><td>{fmt(p.parts['plan.entityPayrollTax'])}</td><td>{fmt(Number(p.parts['plan.stateTax']) + Number(p.parts['plan.entityLevelTax']))}</td><td>{fmt(p.parts['qbi.deduction'])}</td><td>{fmt(p.objective)}</td></tr>)}
    </tbody></table>
    <p className="muted" style={{ fontSize: 12 }}>The lowest-tax salary is a starting point, not the answer: salary must still be reasonable compensation for the work performed.</p>
  </div>);
}

function LineTable({ cols }: { cols: Array<{ name: string; r: YearResult | undefined }> }) {
  const base = cols[0]?.r;
  return (<div style={{ overflow: 'auto' }}><table><thead><tr><th>Line</th>{cols.map((c, i) => <th key={i}>{c.name}</th>)}</tr></thead><tbody>
    {LINES.map((l, i) => typeof l === 'string' ? <tr className="sec" key={i}><td colSpan={cols.length + 1}>{l}</td></tr>
      : cols.some((c) => c.r?.nodes[l[0]]) && !(l[1].startsWith('·') && cols.every((c) => v(c.r, l[0]) === 0)) ? <tr key={l[0]} className={['f1040.agi', 'f1040.taxableIncome', 'f1040.totalTax', 'plan.totalTax'].includes(l[0]) ? 'strong' : ''}><td>{l[1]}</td>
        {cols.map((c, j) => <td key={j}><Num r={c.r} id={l[0]} scenarioName={c.name} />{j > 0 && base && c.r && delta(v(base, l[0]), v(c.r, l[0])) ? <div className="muted" style={{ fontSize: 11 }}>{delta(v(base, l[0]), v(c.r, l[0]))}</div> : null}</td>)}</tr> : null)}
  </tbody></table></div>);
}

function downloadCsv(name: string, rows: string[][]) {
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = name; a.click(); URL.revokeObjectURL(a.href);
}

function CompareTab({ base, scen, h }: { base: Projection; scen: Array<{ s: Scenario; p: Projection }>; h: Household }) {
  const [yi, setYi] = useState(0);
  const cols = [{ name: 'No changes', r: base.results[yi] }, ...scen.map((x) => ({ name: x.s.name, r: x.p.results[yi] }))];
  const tableRows = (): string[][] => [['Line', ...cols.map((c) => c.name)], ...LINES.filter((l): l is [string, string] => typeof l !== 'string').map((l) => [l[1], ...cols.map((c) => String(Math.round(v(c.r, l[0]))))])];
  const exportCsv = () => { downloadCsv(`${h.id}-comparison-${base.years[yi]}.csv`, tableRows()); };
  return (<div className="card"><div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}><h3>Side by side: doing nothing vs. each option</h3>
    <span className="noprint"><label>Year <select value={yi} onChange={(e) => setYi(Number(e.target.value))}>{base.years.map((y, i) => <option key={y} value={i}>{y}</option>)}</select></label> <button className="btn small" onClick={exportCsv}>Export to Excel (CSV)</button> <button className="btn small" onClick={() => window.print()}>Print</button></span></div>
    {scen.length === 0 && <p className="muted">Nothing to compare yet. Go to Overview, press “Find savings”, then “Try it” on an idea, and come back.</p>}
    <p className="muted">Small grey numbers show the change from doing nothing. The last section, “Total tax cost”, is the bottom line.</p>
    {scen.map((x) => { const e = explainDifference(base.results[yi]!, x.p.results[yi]!); return <p key={x.s.id} style={{ margin: '4px 0' }}><b>{x.s.name}:</b> {e.summary}</p>; })}
    <LineTable cols={cols} />
  </div>);
}

function MultiYear({ base, scen, active, name, years, setYears, minYears }: { minYears: number; base: Projection; scen: Array<{ s: Scenario; p: Projection }>; active: Projection; name: string; years: number; setYears: (n: number) => void }) {
  const series = [{ name: 'No changes', p: base }, ...scen.map((x) => ({ name: x.s.name, p: x.p }))];
  const W = 640, H = 220, pad = 50;
  const all = series.flatMap((s) => s.p.results.map((r) => v(r, 'plan.totalTax')));
  const y0 = Math.min(...all, 0), y1 = Math.max(...all, 1);
  const X = (i: number) => pad + (i / Math.max(1, years - 1)) * (W - pad - 12), Y = (y: number) => H - 24 - ((y - y0) / Math.max(1, y1 - y0)) * (H - 40);
  const cum = (p: Projection) => p.results.reduce((a, r) => a + v(r, 'plan.totalTax'), 0);
  return (<div>
    <div className="card"><div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}><h3>Total tax cost by year</h3><label className="noprint">Years to project <select value={years} onChange={(e) => setYears(Number(e.target.value))}>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((n) => n >= minYears).map((n) => <option key={n}>{n}</option>)}</select></label></div>
      {minYears > 1 && <div className="flag info">The projection covers at least {minYears} years ({base.years[0]}–{base.years[0]! + minYears - 1}) because a plan still produces income or tax through then (installment payments or dated changes). Shorter comparisons are not offered, since they would leave part of the tax out.</div>}
      <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Total tax cost by year for each scenario">
        {series.map((s, si) => <g key={si}><polyline fill="none" stroke={COLORS[si % COLORS.length]} strokeWidth="2" points={s.p.results.map((r, i) => `${X(i)},${Y(v(r, 'plan.totalTax'))}`).join(' ')} />{s.p.results.map((r, i) => <circle key={i} cx={X(i)} cy={Y(v(r, 'plan.totalTax'))} r="3" fill={COLORS[si % COLORS.length]}><title>{`${s.name} ${r.year}: $${Math.round(v(r, 'plan.totalTax')).toLocaleString()}`}</title></circle>)}</g>)}
        {base.years.map((y, i) => <text key={y} x={X(i)} y={H - 6} fontSize="11" fill="#667085" textAnchor="middle">{y}</text>)}
        <text x={4} y={Y(y1) + 4} fontSize="11" fill="#667085">${Math.round(y1 / 1000)}k</text><text x={4} y={Y(y0) + 4} fontSize="11" fill="#667085">${Math.round(y0 / 1000)}k</text>
      </svg>
      <div className="legend">{series.map((s, si) => <span key={si}><i style={{ background: COLORS[si % COLORS.length] }} />{s.name}: ${Math.round(cum(s.p)).toLocaleString()} over {years} year{years > 1 ? 's' : ''}{si > 0 ? ` (${delta(cum(base), cum(s.p)) || 'no change'})` : ''}</span>)}</div>
      <p className="muted" style={{ fontSize: 12, marginBottom: 0 }}>Years after 2027 use current law with amounts indexed 2.5% a year (an assumption, shown on the Flags &amp; law tab). Income grows at the rate set for this client. Carryforwards and basis roll from each year into the next.</p>
    </div>
    <div className="card"><h3>{name}: year by year</h3><LineTable cols={active.results.map((r) => ({ name: String(r.year), r }))} /></div>
  </div>);
}

function Carry({ p, name }: { p: Projection; name: string }) {
  const LABEL: Record<string, string> = { nol: 'Net operating loss', passive: 'Suspended passive loss', basisSuspended: 'Loss suspended by basis', atRiskSuspended: 'Loss suspended by at-risk', qbiLoss: 'QBI loss carryforward', reitPtpLoss: 'REIT/PTP loss', charitable: 'Charitable carryover', sec179: 'Sec. 179 carryover', capLossShort: 'Short-term capital loss', capLossLong: 'Long-term capital loss', amtCredit: 'Minimum tax credit', stockBasis: 'Stock basis', debtBasis: 'Debt basis', partnerBasis: 'Partner basis', atRisk: 'Amount at risk' };
  return (<div className="card"><h3>Carryforwards and basis, by activity and origin year ({name})</h3><p className="muted">Opening balances come from the prior year’s closing balances. Each loss keeps the year it arose and the activity it belongs to.</p>
    {p.results.map((r, i) => { const open = p.facts[i]!.attributes ?? []; return (<div key={r.year} style={{ marginBottom: 14 }}><b>{r.year}</b>
      <table><thead><tr><th>Item</th><th>Activity</th><th>From</th><th>Opening</th><th>Closing</th><th>QBI part (closing)</th></tr></thead><tbody>
        {[...new Set([...open.map((a) => a.id), ...r.closing.map((a) => a.id)])].map((id) => { const o = open.find((a) => a.id === id), c = r.closing.find((a) => a.id === id); const a = (c ?? o)!; return <tr key={id}><td>{LABEL[a.kind] ?? a.kind}</td><td>{a.activityId ?? 'Household'}</td><td>{a.originYear}</td><td>{o ? fmt(o.amount) : '—'}</td><td>{c ? fmt(c.amount) : '0'}</td><td>{c?.qbi !== undefined ? fmt(c.qbi) : ''}</td></tr>; })}
        {!open.length && !r.closing.length && <tr><td colSpan={6} className="muted" style={{ textAlign: 'left' }}>No carryforwards or tracked basis this year.</td></tr>}
      </tbody></table></div>); })}
  </div>);
}

function FlagsLaw({ p }: { p: Projection }) {
  const [yi, setYi] = useState(0); const [q, setQ] = useState('');
  const r = p.results[yi]!; const rows = useMemo(() => lawTable(r.year, { inflation: p.household.projection?.inflation }), [r.year, p.household]);
  const shown = rows.filter((x) => (x.key + x.src).toLowerCase().includes(q.toLowerCase())).slice(0, 400);
  return (<div>
    <div className="card"><h3>Flags for {r.year}</h3><label className="noprint">Year <select value={yi} onChange={(e) => setYi(Number(e.target.value))}>{p.years.map((y, i) => <option key={y} value={i}>{y}</option>)}</select></label>
      <div style={{ marginTop: 8 }}>{r.flags.length ? r.flags.map((f, i) => <div key={i} className={`flag ${f.level}`}>{f.message}</div>) : <p className="muted">No flags.</p>}</div></div>
    <div className="card"><h3>Law values in use for {r.year}</h3><p className="muted">Every value has a source. Values marked “assumption” are projections, not enacted law.</p>
      <input placeholder="Filter (for example: qbi, salt, bracket)" value={q} onChange={(e) => setQ(e.target.value)} style={{ padding: 6, width: '100%', maxWidth: 360, marginBottom: 8 }} />
      <div style={{ overflow: 'auto', maxHeight: 520 }}><table><thead><tr><th>Key</th><th style={{ textAlign: 'left' }}>Value</th><th style={{ textAlign: 'left' }}>Source</th></tr></thead><tbody>
        {shown.map((x) => <tr key={x.key}><td>{x.key}</td><td style={{ textAlign: 'left', maxWidth: 260, overflowWrap: 'anywhere' }}>{typeof x.v === 'object' ? JSON.stringify(x.v).slice(0, 110) + (JSON.stringify(x.v).length > 110 ? '…' : '') : String(x.v)}{x.verified !== true ? <span className="tag warn">unverified</span> : null}</td>
          <td style={{ textAlign: 'left' }}>{x.url ? <a href={x.url} target="_blank" rel="noreferrer">{x.src}</a> : x.src}{x.assumption ? <div className="tag warn" style={{ marginLeft: 0 }}>{x.assumption}</div> : null}</td></tr>)}
      </tbody></table></div></div>
    <div className="card"><h3>Glossary</h3><table><tbody>{Object.entries(GLOSSARY).map(([k, d]) => <tr key={k}><td style={{ whiteSpace: 'nowrap' }}><b>{k}</b></td><td style={{ textAlign: 'left' }}>{d}</td></tr>)}</tbody></table></div>
  </div>);
}

function Report({ h, base, scen, notes, signoff }: { h: Household; base: Projection; scen: Array<{ s: Scenario; p: Projection }>; notes: string; signoff: { by: string; at: string; note: string } | null }) {
  const b = base.results[0]!;
  const sale = (h.years[h.planYear]?.sales ?? [])[0];
  const saleAn = useMemo(() => { if (!sale) return null; try { const asm = { reinvestPct: 4, discountPct: 4, defaultPct: 0 }; const t = { down: Number(sale.downPayment ?? 0), years: sale.noteYears ?? 5, ratePct: Math.round(Number(sale.noteRate ?? 0.06) * 10000) / 100, assetSale: !!sale.assetSaleElection, ordinary: Number(sale.recapture ?? 0) }; return { text: saleConclusion(analyzeSale(h, [], sale, t, asm), asm) }; } catch { return null; } }, [h, sale]);
  const ranked = scen.map((x) => ({ x, vd: verdict(base, x.p) })).sort((a, c) => a.vd.dAll - c.vd.dAll);
  const best = ranked[0];
  return (<div className="card">
    <div style={{ display: 'flex', justifyContent: 'space-between' }}><div><div className="muted">Sample Tax Firm (fictional)</div><h2>Tax plan for {h.name}</h2><div className="muted">Planning year {h.planYear} · Prepared {new Date().toLocaleDateString()}{signoff ? ` · Reviewed by ${signoff.by} on ${new Date(signoff.at).toLocaleDateString()}` : ' · Not yet reviewed'}</div></div><button className="btn noprint" onClick={() => window.print()}>Print or save as PDF</button></div>
    <h3 style={{ marginTop: 16 }}>Your question</h3><p style={{ marginTop: 0 }}>{h.question}</p>
    <h3>Our conclusion</h3>
    {saleAn && <p style={{ marginTop: 0 }}>{saleAn.text}</p>}
    {!saleAn && (best && best.vd.dAll < -250
      ? <p style={{ marginTop: 0 }}>Of the options we tested, <b>{best.x.s.name}</b> lowers your tax the most: about <b>{usd(best.vd.dAll)} less</b> over {best.vd.span}{best.vd.timing ? `, counting every year (the ${h.planYear} change alone is ${usd(best.vd.d1)} ${best.vd.d1 < 0 ? 'less' : 'more'})` : ''}. The details and the other options are below.</p>
      : <p style={{ marginTop: 0 }}>{scen.length ? 'None of the options we tested lowers your total tax over the period shown. Details are below.' : 'No options have been tested yet. The figures below show where you stand if nothing changes.'}</p>)}
    <p>If nothing changes, your {h.planYear} tax is about <b>${Math.round(v(b, 'plan.totalTax')).toLocaleString()}</b>: ${Math.round(v(b, 'f1040.totalTax')).toLocaleString()} federal income tax, ${Math.round(v(b, 'plan.stateTax') + v(b, 'plan.entityLevelTax')).toLocaleString()} state tax{v(b, 'plan.entityPayrollTax') ? `, and $${Math.round(v(b, 'plan.entityPayrollTax')).toLocaleString()} payroll tax on your salary` : ''}.</p>
    <h3>Estimated payments if nothing changes</h3>
    <ul className="plainlist">{payGuideText(b).map((t, i) => <li key={i}>{t}</li>)}</ul>
    {scen.length ? <><h3>Options we looked at</h3>{ranked.map(({ x, vd }) => (<div key={x.s.id} style={{ marginBottom: 12 }}><b>{x.s.name}</b><ul style={{ margin: '4px 0' }}>{x.s.changes.map((c) => <li key={c.id}>{c.label}</li>)}</ul>
      <div>{vd.timing
        ? <>{vd.repeats ? 'This option changes the tax in more than one year' : 'This option moves tax between years'}: {h.planYear} tax is {usd(vd.d1)} {vd.d1 < 0 ? 'lower' : 'higher'}, and over {vd.span} the total tax is <b>{usd(vd.dAll)} {vd.dAll <= 0 ? 'less' : 'more'}</b>. {vd.d1 < 0 && vd.dAll >= 0 ? 'The lower tax this year is a deferral, not a saving.' : ''}</>
        : vd.dAll === 0 ? 'No change in total tax.' : <>Total tax over {vd.span} is <b>{usd(vd.dAll)} {vd.dAll < 0 ? 'less' : 'more'}</b>.</>}</div>
      <ul className="plainlist" style={{ marginTop: 4 }}>{payGuideText(x.p.results[0]!).map((t, i) => <li key={i}>{t}</li>)}</ul>
      {x.s.notes ? <div className="muted">Notes: {x.s.notes}</div> : null}</div>))}
      <LineTable cols={[{ name: 'No changes', r: b }, ...scen.map((x) => ({ name: x.s.name, r: x.p.results[0] }))]} /></> : null}
    {notes && <p><b>Notes:</b> {notes}</p>}
    <p className="muted" style={{ fontSize: 12 }}>This is a projection for professional review, not tax advice. It is based on fictional sample data and on tax law values listed in the software with their sources. Amounts for years after 2027 use an inflation assumption. Sale comparisons assume a 4% after-tax return on cash and that the buyer pays in full unless stated otherwise. The calculations have not been reviewed by a CPA.</p>
  </div>);
}

function Review({ c, user, onSign, onClear }: { c: ClientState; user: string; onSign: (note: string) => void; onClear: () => void }) {
  const [note, setNote] = useState('');
  const hist = [...(c.history ?? [])].reverse();
  return (<div>
    <div className="card"><h3>Reviewer sign-off</h3>
      {c.signoff ? <><div className="flag info">Signed off by <b>{c.signoff.by}</b> on {new Date(c.signoff.at).toLocaleString()}.{c.signoff.note ? ` Note: ${c.signoff.note}` : ''}</div><button className="btn small danger" onClick={onClear}>Remove sign-off (plan changed)</button></>
        : <><p className="muted" style={{ marginTop: 0 }}>Signing off records your name and the time, and sets the status to Reviewed. Set your name in “Working as” at the top of the page first.</p>
          <textarea className="notes" placeholder="Review notes (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
          <div style={{ marginTop: 8 }}><button className="btn primary" disabled={!user.trim()} title={user.trim() ? '' : 'Enter your name in “Working as” first'} onClick={() => onSign(note)}>Sign off as {user || '…'}</button></div></>}
    </div>
    <div className="card"><h3>Change history</h3><p className="muted" style={{ marginTop: 0 }}>Form edits, options, overrides and status changes, newest first. Direct edits in “Change the client’s numbers” are not listed. Kept in this browser with the client.</p>
      {hist.length ? <table><thead><tr><th>When</th><th style={{ textAlign: 'left' }}>Who</th><th style={{ textAlign: 'left' }}>What changed</th></tr></thead><tbody>
        {hist.map((x, i) => <tr key={i}><td style={{ textAlign: 'left', whiteSpace: 'nowrap' }}>{new Date(x.at).toLocaleString()}</td><td style={{ textAlign: 'left' }}>{x.who}</td><td style={{ textAlign: 'left' }}>{x.what}</td></tr>)}
      </tbody></table> : <p className="muted">No changes recorded yet.</p>}
    </div>
  </div>);
}

function BaseYear({ h, r, setFiled }: { h: Household; r: YearResult | undefined; setFiled: (node: string, val: number | null) => void }) {
  const stFiled = h.years[h.baseYear]?.filed ?? {};
  const stRows = ['KS', 'MO'].filter((st) => r?.nodes[`st[${st}].tax`]).flatMap((st) => ([['agi', 'adjusted gross income'], ['taxableIncome', 'taxable income'], ['tax', 'tax after credits'], ['balanceDue', 'balance due (refund)']] as const).map(([k, label]) => ({ node: `st[${st}].${k}`, label: `${st === 'KS' ? 'Kansas' : 'Missouri'} ${label}` })));
  const filed = filedFor(h.id.startsWith('copy-') ? '' : h.id, h.baseYear);
  const rows = filed ? FILED_LINES.filter(([k]) => typeof filed[k] === 'number').map(([k, node, label]) => ({ label, node, filed: filed[k]!, diff: Math.round(v(r, node) - filed[k]!) })) : [];
  const off = rows.filter((x) => Math.abs(x.diff) > 2);
  const overrides = h.years[h.baseYear]?.overrides ?? [];
  return (<div>
    {filed ? <div className="card"><h3>Reconciliation: {h.baseYear} recomputed vs. the return as filed</h3>
      <div className={`flag ${off.length ? 'warn' : 'info'}`}><b>{off.length ? `${off.length} line${off.length > 1 ? 's' : ''} differ` : `Base year ties: ${rows.length} of ${rows.length} lines within $2`}</b>. A plan is only trusted once the starting point ties to the filed return or each difference is explained.</div>
      <p className="muted">In this demo the “as filed” figures come from worksheets an AI model prepared from the IRS forms without reading this engine. They are not real filed returns and no CPA has reviewed them. Differences of $1–2 come from the IRS tax table’s $50 rows. Click a recomputed number to see its trace.</p>
      {overrides.map((o) => <div key={o.nodeId} className="flag warn">Preparer override carried in from the filed return: {r?.nodes[o.nodeId]?.label ?? o.nodeId} = {fmt(o.value)} (the formula gives {fmt(r?.nodes[o.nodeId]?.computed)}). Reason: {o.reason}</div>)}
      <table><thead><tr><th>Line</th><th>As filed</th><th>Recomputed</th><th>Difference</th><th>Status</th></tr></thead><tbody>
        {rows.map((x) => <tr key={x.node}><td>{x.label}</td><td>{fmt(x.filed)}</td><td><Num r={r} id={x.node} scenarioName={`${h.baseYear} as filed`} /></td><td>{x.diff === 0 ? '' : x.diff}</td><td>{Math.abs(x.diff) <= 2 ? 'Ties' : <span className="tag warn">Differs</span>}</td></tr>)}
      </tbody></table></div> : <div className="card"><p className="muted">No filed return is on record for this client (it is a copy you created), so there is nothing to reconcile against.</p></div>}
    {stRows.length > 0 && <div className="card"><h3>State return: {h.baseYear} recomputed vs. as filed</h3>
      <p className="muted" style={{ marginTop: 0 }}>The sample data has no independently prepared state return, so the “as filed” column starts empty. Type the amounts from the filed state return and each line is checked against the recomputed figure.</p>
      <table><thead><tr><th>Line</th><th>As filed (enter)</th><th>Recomputed</th><th>Difference</th><th>Status</th></tr></thead><tbody>
        {stRows.map((x) => { const f = stFiled[x.node]; const has = f !== undefined && f !== ''; const diff = has ? Math.round(v(r, x.node) - Number(f)) : 0; return (<tr key={x.node}><td>{x.label}</td>
          <td><input className="cell" inputMode="decimal" defaultValue={has ? String(f) : ''} placeholder="enter" aria-label={`${x.label} as filed`} onBlur={(e) => { const t = e.target.value.replace(/[$,\s]/g, ''); setFiled(x.node, t === '' || !Number.isFinite(Number(t)) ? null : Number(t)); }} /></td>
          <td><Num r={r} id={x.node} scenarioName={`${h.baseYear} as filed`} /></td><td>{has && diff !== 0 ? diff : ''}</td><td>{!has ? <span className="muted">not entered</span> : Math.abs(diff) <= 2 ? 'Ties' : <span className="tag warn">Differs</span>}</td></tr>); })}
      </tbody></table></div>}
    <div className="card"><h3>{h.baseYear} return, all lines</h3><LineTable cols={[{ name: `${h.baseYear}`, r }]} /></div>
  </div>);
}

function QbiTab({ r, name }: { r: YearResult; name: string }) {
  const units = Object.keys(r.nodes).filter((k) => /^qbiU\[[^\]]+\]\.qbi$/.test(k)).map((k) => k.slice(5, k.indexOf(']')));
  const N = ({ id }: { id: string }) => <Num r={r} id={id} scenarioName={name} />;
  const col: Array<[string, string, string]> = [['qbi', 'QBI (after the SSTB percentage; aggregation combined)', 'Sch. A line 11 / Sch. C line 1(a)'], ['adjustedQbi', 'QBI after loss netting', 'Line 2'], ['twentyPct', '20% of QBI', 'Line 3'], ['w2Wages', 'W-2 wages', 'Line 4'], ['ubia', 'UBIA of qualified property', 'Line 7'], ['wageLimit', 'W-2 wage and property limit', 'Line 10'], ['phaseInReduction', 'Phased-in reduction', 'Line 25'], ['patronReduction', 'Patron reduction', 'Line 14'], ['component', 'QBI component', 'Line 15']];
  const hh: Array<[string, string, string]> = [['qbi.tiBefore', 'Taxable income before the QBI deduction', 'Line 33'], ['qbi.threshold', 'Threshold', 'Line 21'], ['qbi.phaseInRange', 'Phase-in range', 'Line 23'], ['qbi.phaseInPct', 'Phase-in percentage', 'Line 24'], ['qbi.sstbApplicablePct', 'SSTB applicable percentage', 'Sch. A line 10'],
    ['qbi.carryforwardIn', 'QBI loss carried in (incl. released suspended losses)', 'Sch. C line 2'], ['qbi.lossesNetted', 'Losses netted against income', 'Sch. C line 5'], ['qbi.componentTotal', 'Total QBI component', 'Line 27'], ['qbi.reitPtpComponent', 'REIT and PTP component', 'Line 31'],
    ['qbi.netCapitalGain', 'Net capital gain plus qualified dividends', 'Line 34'], ['qbi.incomeLimit', 'Income limit: 20% × (taxable income − net capital gain)', 'Line 36'], ['qbi.beforeMinimum', 'Deduction after the income limit', 'Line 37'], ['qbi.activeQbi', 'Active QBI (for the 2026 minimum)', '2026 draft line 40'], ['qbi.minimum', 'Minimum deduction', '2026 draft line 40'], ['qbi.deduction', 'QBI deduction', 'Line 39 (2026 draft: 41)'], ['qbi.lossCarryforward', 'QBI loss carried to next year', 'Sch. C line 6']];
  const lim: Array<[string, string]> = [['schA.saltBeforeCap', 'State and local taxes paid'], ['schA.saltCap', 'SALT cap after phase-down'], ['schA.charityFloor', 'Charitable floor (0.5% of AGI, 2026+)'], ['schA.overallLimit', 'Overall itemized limit (top bracket, 2026+)'], ['sch1A.senior', 'Senior deduction after phase-out'],
    ['pal.magi', 'Modified AGI for the rental loss allowance'], ['pal.specialAllowance', 'Rental loss special allowance'], ['pal.unallowed', 'Passive losses not allowed'], ['amt.exemption', 'AMT exemption after phase-out'], ['amt.tentative', 'Tentative minimum tax'], ['f1040.tax', 'Regular tax'], ['niit.netInvestmentIncome', 'Net investment income'], ['niit.tax', 'Net investment income tax'], ['ctc.afterPhaseout', 'Child tax credit after phase-out'], ['f1040.ssTaxable', 'Taxable Social Security'], ['irmaa.magi', 'Modified AGI for Medicare premiums'], ['irmaa.monthlyPerPerson', 'Medicare surcharge per person per month'], ['ebl.disallowed', 'Excess business loss disallowed'], ['nol.deduction', 'NOL deduction (80% limit)']];
  return (<div>
    <div className="card"><h3>QBI deduction worksheet ({r.year}, {name}) — Form {v(r, 'qbi.usesForm8995A') ? '8995-A' : '8995'}</h3>
      <p className="muted">Laid out like Form 8995-A so it can be checked against your own side spreadsheet. It recalculates whenever salary, depreciation, itemized deductions or anything else changes. The deduction can never exceed the income limit, except for the $400 statutory minimum from 2026.</p>
      {units.length ? <div style={{ overflow: 'auto' }}><table><thead><tr><th>Per business</th><th>Form line</th>{units.map((u) => <th key={u}>{r.nodes[`qbiU[${u}].qbi`]!.label.replace(': QBI entering loss netting', '')}</th>)}</tr></thead><tbody>
        {col.map(([k, label, line]) => <tr key={k} className={k === 'component' ? 'strong' : ''}><td>{label}</td><td style={{ textAlign: 'left' }} className="muted">{line}</td>{units.map((u) => <td key={u}><N id={`qbiU[${u}].${k}`} /></td>)}</tr>)}
      </tbody></table></div> : <p className="muted">This household has no qualified business income.</p>}
      <table style={{ marginTop: 14 }}><thead><tr><th>Return level</th><th style={{ textAlign: 'left' }}>Form line</th><th>Amount</th></tr></thead><tbody>
        {hh.filter(([id]) => r.nodes[id]).map(([id, label, line]) => <tr key={id} className={id === 'qbi.deduction' || id === 'qbi.incomeLimit' ? 'strong' : ''}><td>{label}</td><td style={{ textAlign: 'left' }} className="muted">{line}</td><td><N id={id} /></td></tr>)}
      </tbody></table></div>
    <div className="card"><h3>Income-based limits, all recomputed together</h3><p className="muted">Every limit below is driven by the same AGI in the same pass, so a change that moves income moves all of them at once.</p>
      <table><tbody>{lim.filter(([id]) => r.nodes[id]).map(([id, label]) => <tr key={id}><td>{label}</td><td><N id={id} /></td></tr>)}</tbody></table></div>
  </div>);
}

function pretty(k: string): string { return k.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase()); }
function Inputs({ h, setH }: { h: Household; setH: (h: Household) => void }) {
  const [year, setYear] = useState(h.planYear);
  const facts = h.years[year]!;
  const setAt = (path: Array<string | number>, value: unknown, remove = false) => {
    const nh = structuredClone(h); let cur: any = nh.years[year];
    for (let i = 0; i < path.length - 1; i++) cur = cur[path[i]!];
    const last = path[path.length - 1]!;
    if (remove) { if (Array.isArray(cur)) cur.splice(Number(last), 1); else delete cur[last]; } else cur[last] = value;
    setH(nh);
  };
  const addItem = (path: Array<string | number>, arr: any[]) => {
    const tpl = structuredClone(arr[arr.length - 1] ?? {});
    const zero = (o: any): any => { for (const k of Object.keys(o)) { if (typeof o[k] === 'number') o[k] = 0; else if (o[k] && typeof o[k] === 'object') zero(o[k]); } return o; };
    if (tpl && typeof tpl === 'object') { zero(tpl); tpl.id = `new${Date.now().toString(36)}`; ['name', 'description', 'employer', 'payer'].forEach((k) => { if (k in tpl) tpl[k] = 'New item'; }); }
    setAt([...path, arr.length], typeof tpl === 'object' ? tpl : 0);
  };
  const SKIP = new Set(['year', 'filed', 'ytd']);
  const render = (val: any, path: Array<string | number>, key: string): React.ReactNode => {
    if (val === null || val === undefined) return null;
    if (Array.isArray(val)) {
      if (val.every((x) => typeof x !== 'object')) return <label key={path.join('.')}>{pretty(key)}<div style={{ display: 'flex', gap: 4 }}>{val.map((x, i) => <input key={i} type="number" value={x} onChange={(e) => setAt([...path, i], Number(e.target.value))} aria-label={`${pretty(key)} ${i + 1}`} />)}</div></label>;
      return <fieldset key={path.join('.')}><legend>{pretty(key)} ({val.length})</legend>{val.map((item, i) => <fieldset key={item?.id ?? i}><legend>{item?.name ?? item?.description ?? item?.employer ?? item?.payer ?? item?.id ?? i + 1} <button className="btn small danger" onClick={() => setAt([...path, i], null, true)}>Remove</button></legend>{renderObj(item, [...path, i])}</fieldset>)}<button className="btn small" onClick={() => addItem(path, val)} disabled={!val.length} title={val.length ? '' : 'Nothing to copy from; add the first item with a lever or by copying a client that has one'}>+ Add</button></fieldset>;
    }
    if (typeof val === 'object') return <fieldset key={path.join('.')}><legend>{pretty(key)}</legend>{renderObj(val, path)}</fieldset>;
    if (typeof val === 'boolean') return <label key={path.join('.')}><input type="checkbox" style={{ width: 'auto' }} checked={val} onChange={(e) => setAt(path, e.target.checked)} /> {pretty(key)}</label>;
    if (typeof val === 'number') return <label key={path.join('.')}>{pretty(key)}<input type="number" value={val} onChange={(e) => setAt(path, e.target.value === '' ? 0 : Number(e.target.value))} /></label>;
    return <label key={path.join('.')}>{pretty(key)}<input value={String(val)} disabled={key === 'id' || key === 'kind'} onChange={(e) => setAt(path, e.target.value)} /></label>;
  };
  const renderObj = (obj: any, path: Array<string | number>) => { const keys = Object.keys(obj).filter((k) => !SKIP.has(k)); const simple = keys.filter((k) => obj[k] === null || typeof obj[k] !== 'object' || (Array.isArray(obj[k]) && obj[k].every((x: any) => typeof x !== 'object'))); const complex = keys.filter((k) => !simple.includes(k)); return <><div className="grid">{simple.map((k) => render(obj[k], [...path, k], k))}</div>{complex.map((k) => render(obj[k], [...path, k], k))}</>; };
  return (<div className="card editor"><div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}><h3>Client data</h3><label>Tax year <select value={year} onChange={(e) => setYear(Number(e.target.value))}>{Object.keys(h.years).map((y) => <option key={y}>{y}</option>)}</select></label></div>
    <p className="muted">Every input the engine uses is here and can be changed. Results update as you type. Use fake identifiers only (SSNs starting 000, EINs starting 00). Sample clients can be restored with Reset demo; use “Make my own copy of this client” to build your own case.</p>
    {renderObj(facts, [])}</div>);
}

function TraceDrawer({ t, setT, onOverride }: { t: TraceTarget; setT: (t: TraceTarget | null) => void; onOverride: (year: number, nodeId: string, value: string | null, reason: string) => void }) {
  const [hist, setHist] = useState<string[]>([]);
  const [ov, setOv] = useState(''); const [why, setWhy] = useState('');
  const n = t.result.nodes[t.id];
  useEffect(() => { setOv(''); setWhy(''); }, [t.id]);
  if (!n) return null;
  const go = (id: string) => { setHist((h) => [...h, t.id]); setT({ ...t, id }); };
  return (<aside className="drawer" role="dialog" aria-label="Why this number">
    <div style={{ display: 'flex', justifyContent: 'space-between' }}><b>Why this number</b><button className="btn small" onClick={() => setT(null)}>Close</button></div>
    <div className="crumbs">{t.scenarioName} · {t.result.year}{hist.length ? <> · <button onClick={() => { const prev = hist[hist.length - 1]!; setHist((h) => h.slice(0, -1)); setT({ ...t, id: prev }); }}>← Back</button></> : null}</div>
    <h3>{n.label}</h3>
    <div className="big">{n.error ? 'Not computed' : n.kind === 'law' && n.unit === 'count' ? 'Table' : fmt(n.value, n.unit)}</div>
    {n.error && <div className="flag error">{n.error}</div>}
    {n.override && <div className="flag warn">Overridden by {n.override.user} on {n.override.at}{n.override.source === 'import' ? ' (imported from the tax software)' : ''}. The formula gives {fmt(n.computed, n.unit)}. Reason: {n.override.reason}</div>}
    <div className="cite">{n.kind === 'input' ? 'Entered data' : n.kind === 'law' ? 'Tax law value' : n.form ? `Form: ${n.form}` : 'Computed'} · Source: {n.url ? <a href={n.url} target="_blank" rel="noreferrer">{n.cite}</a> : n.cite}</div>
    {n.assumption && <div className="flag warn">{n.assumption}</div>}
    {n.formula && <div className="formula"><b>How it is computed:</b> {n.formula}</div>}
    {n.kind === 'law' && n.unit === 'count' && <pre style={{ whiteSpace: 'pre-wrap', fontSize: 12 }}>{n.value.slice(0, 1200)}</pre>}
    {n.deps.length > 0 && <><b>Built from</b><ul>{n.deps.map((d) => { const dn = t.result.nodes[d]; if (!dn) return null; return <li key={d}><button className="link" onClick={() => go(d)}>{dn.label}{dn.kind === 'input' ? <span className="tag">input</span> : dn.kind === 'law' ? <span className="tag">law</span> : null}</button><span>{dn.kind === 'law' && dn.unit === 'count' ? 'table' : fmt(dn.value, dn.unit)}</span></li>; })}</ul></>}
    {n.kind === 'calc' && !t.id.startsWith('staged:') && <div style={{ marginTop: 16 }}><b>Override this number</b><p className="muted" style={{ margin: '2px 0 6px', fontSize: 12 }}>Applies to {t.result.year} for this client in every scenario, and stays visible wherever the number appears.</p>
      <div className="fields"><label>Value<input type="number" value={ov} onChange={(e) => setOv(e.target.value)} /></label><label>Reason (required)<input value={why} onChange={(e) => setWhy(e.target.value)} /></label></div>
      <button className="btn small" disabled={ov === '' || !why.trim()} title={ov === '' || !why.trim() ? 'Enter a value and a reason' : ''} onClick={() => { onOverride(t.result.year, t.id, ov, why.trim()); setT(null); }}>Save override</button>
      {n.override && <button className="btn small danger" style={{ marginLeft: 6 }} onClick={() => { onOverride(t.result.year, t.id, null, ''); setT(null); }}>Remove override</button>}</div>}
    <div className="cite" style={{ marginTop: 14 }}>Node: {t.id}</div>
  </aside>);
}
