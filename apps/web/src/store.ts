import type { Household, Scenario } from '@taxplan/engine';
import { DEEP_HOUSEHOLDS } from '@taxplan/demo';

export interface ClientState { household: Household; scenarios: Scenario[]; notes: string; details?: Record<string, Array<{ d: string; a: number }>>; history?: Array<{ at: string; who: string; what: string }>; signoff?: { by: string; at: string; note: string } | null; status: 'Not started' | 'In progress' | 'Ready for review' | 'Reviewed' }
export interface AppState { clients: Record<string, ClientState>; order: string[] }
const KEY = 'taxplan-demo-v1';

export function freshState(): AppState {
  const clients: AppState['clients'] = {};
  for (const h of DEEP_HOUSEHOLDS) clients[h.id] = { household: structuredClone(h), scenarios: [], notes: '', status: 'Not started' };
  return { clients, order: DEEP_HOUSEHOLDS.map((h) => h.id) };
}
export function loadState(): AppState {
  try { const raw = localStorage.getItem(KEY); if (raw) { const s = JSON.parse(raw) as AppState; if (s.order?.length) return s; } } catch { /* fall through to fresh data */ }
  return freshState();
}
export function saveState(s: AppState): void { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage full or blocked: keep working in memory */ } }
