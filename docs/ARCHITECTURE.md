# Architecture

## Layout

| Path | Contents |
|---|---|
| `packages/engine` | The calculation. Pure TypeScript with one runtime dependency, decimal.js. No file access and no UI. |
| `packages/law` | Tax law values by year, the research files they are built from, and the projection to later years. |
| `packages/demo` | Eight fictional clients and the figures used for the base-year tie-out. |
| `apps/web` | The React app. The engine runs in the browser. |
| `tests` | Tests that cross package boundaries. |

## The calculation graph

A tax return is a set of values that depend on each other. The engine models it that way ([`graph.ts`](../packages/engine/src/graph.ts)). Each value is a named node with a label, a citation, a plain-language formula and a function:

- `f1040.taxableIncome` is a line on the individual return.
- `ent[whitfield].ordinaryIncome` belongs to one business.
- `law:qbi.threshold.other` is a value from the law data.

Values are computed on first read and kept. While a node's function runs, every node it reads is recorded as a dependency. The "Why this number" panel displays that record, so it cannot drift from the code that did the arithmetic. A circular dependency raises an error that names the path.

Some IRS methods compute a figure once without an item and again with it, such as the 80% limit on net operating losses. Those are solved in stages: the graph is rebuilt with one value held fixed, and the outcome feeds the main pass.

All arithmetic uses decimal.js, and rounding is declared on each node.

## Options are overlays

A planning option is a list of changes, each with a path and an operation:

```ts
{ path: 'entities[whitfield].officers[dana].wages', op: 'set', value: 90000 }
```

Changes are applied to a copy of the client's data before computing. Removing a change restores the original result exactly. The base year, the "no changes" path and every option use the same `computeYear` function, so there is no second calculation to keep in agreement.

## Several years

`projectHousehold` computes one year at a time. Closing balances from one year become opening balances for the next: net operating losses, suspended passive losses by activity, charitable carryovers, minimum tax credit and owner basis. Years without entered data are grown from the previous year using stated rates.

The app extends the projection to cover every installment payment. An option that only moves tax into later years is described as a deferral, not as a saving.

## Law as data

Each value is stored with its source:

```json
{ "v": 400, "src": "document and section", "url": "https://...", "quote": "...", "verified": true }
```

- A value that is not marked `verified` causes an error on the lines that need it. The rest of the return still computes.
- Values for 2028 and later are indexed from 2027 at 2.5% a year by default. Amounts that the statute sets on a schedule, such as the state and local tax cap, follow that schedule. Every projected value carries a visible assumption.
- Where 2027 state law was not published, 2026 values are used and labeled.

To change a value, edit the file in `packages/law/research`, then run `npm run law:build` to regenerate the yearly files.

## Finding savings

`apps/web/src/ideas.ts` holds a list of candidate moves. Each is run through the engine for the selected client and reported only if it lowers the total by more than $250. Each idea also states what a preparer must confirm, because a lower number does not mean the client qualifies.

## Trade-offs

- **Whole-year recomputation.** A change recomputes the full return instead of only the affected nodes. That is simpler to reason about and fast enough at this size.
- **localStorage.** It keeps the demo free of servers and accounts. It is not suitable for real client data. A production version would need encrypted storage, access control and an audit log that users cannot edit.
- **One JavaScript bundle.** The law data and its quotations are about half of the bundle. That is acceptable for a local demo; a hosted version should load the citations on demand.
