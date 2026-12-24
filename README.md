# Improved Tax Planning Software MVP

A tax planning workbench for accountants, built as a TypeScript monorepo. It answers one question: "If this client changes something before year-end, what happens to their tax?" You change a salary, a retirement contribution or the terms of a business sale, and the return is recomputed across the business, Form 1040 and the state returns. Every number can be opened to show its formula, its inputs and the law behind it.

It runs entirely in the browser with eight fictional clients. It needs no account, API key or server.

![A planning option for a sample client, showing the change in tax against doing nothing](docs/images/overview.png)

> **Concept demo, not tax advice.** All people, companies and amounts are fictional. No CPA has reviewed the calculations.

## Background

An accountant friend walked me through the problems they run into with tax planning software. We used Claude Code to build this MVP of what a better version could look like. It was an idea I was exploring, and it is not in active development.

## Quick start

You need [Node.js](https://nodejs.org) 22.13 or later in the 22 line, or Node 24.

```
git clone https://github.com/Iman2727-me/improved-tax-planning-software-mvp.git
cd improved-tax-planning-software-mvp
npm ci
npm run demo
```

The app opens at http://localhost:5180. If that port is busy, the terminal prints the one it chose. Stop it with Ctrl+C.

If you downloaded the ZIP instead, unzip it and double-click `start-demo.bat` on Windows, or run `sh start-demo.sh` on macOS or Linux.

## What to try first

1. **Compare two ways to sell a business.** Pick *Morgan & Pat Exitman* on the welcome screen. The sale card compares a lump sum with a five-year installment sale. The installment sale costs $19,807 more in tax but leaves about $411,060 more after tax by the end of 2031, under the assumptions shown. Change the interest rate or the chance that the buyer stops paying, and the answer updates.
2. **Look for savings.** Pick *Dana Whitfield-Demo* and press **Find savings for this client**. The app runs common planning moves through the engine and lists the ones that lower the tax. Press **Try it** on one.
3. **Ask why.** Click any underlined number. The panel shows the formula, the form line and the inputs, and each input opens the same way down to the entered data or the law value.
4. **Edit the return.** In "The 2026 return, form by form", type over a blue amount and press Enter. Every line that depends on it recalculates.

**Reset demo** at the top restores the sample clients.

![Lump sum and installment sale compared on after-tax cash](docs/images/sale-comparison.png)

## Features

- **Planning moves:** S corporation salary, equipment purchases, Roth conversions, charitable bunching, state pass-through entity tax elections, entity type, retirement contributions, income timing, gain harvesting, installment sales and estimated payments.
- **Side-by-side options** with CSV export, and projections of up to ten years that carry losses, basis and credits forward.
- **Salary optimizer** that draws the whole cost curve across a range, not only the lowest point.
- **Overrides** with a required reason. The computed value stays visible next to the override.
- **Tie-out** of the base year against a separately prepared set of figures.
- **Printable client report**, reviewer sign-off and change history.

"Find savings" is rule-based. The app does not call an AI service.

## How it works

```mermaid
flowchart LR
  Law["packages/law<br/>cited values by year"] --> Engine
  Demo["packages/demo<br/>fictional clients"] --> Web
  Engine["packages/engine<br/>calculation graph"] --> Web["apps/web<br/>React app"]
  Engine --> CLI["command line"]
  Web --> Store["browser localStorage"]
```

The engine is a graph of named values. When a formula reads another value, the graph records that link, so the explanation on screen comes from the calculation itself. A planning option is a list of changes laid over the client's data, which is never modified. One function computes every year and every option.

Tax law is data, not code. Each value for 2025 to 2027 carries a citation, and the engine refuses to use a value that is not marked as verified. Later years are projected and labeled as assumptions.

[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) covers the design decisions in more depth.

**Stack:** TypeScript, React, Vite, Vitest, decimal.js, npm workspaces. The charts are hand-written SVG.

## Tests

```
npm test
npm run typecheck
npm run build
```

There are 113 tests:

| Tests | What they check |
|---|---|
| 15 | The qualified business income (QBI) deduction, against examples from the Treasury Regulations |
| 16 | 35 lines per return for all eight clients in 2025 and 2026, against separate worksheets, within $2 |
| 67 | Every planning move on every client over ten years: no errors, and QBI never exceeds its cap |
| 8 | Locked figures and rules for the business sale and the savings ideas |
| 7 | Every law value names a source, unverified values are refused, and options never alter the client |

The [worksheets](tests/golden/hand-worksheets.md) were prepared by an AI model from the IRS forms without reading the engine. They catch disagreements between two calculations. They are not a professional review.

## Command line

```
npm run tax -- list
npm run tax -- show dana --year 2026
npm run tax -- show dana --trace qbi.deduction
```

## Privacy and security

- The app makes no network requests after it loads. Links to IRS and state sources open only when clicked.
- Edits are stored in your browser's localStorage, unencrypted. Do not enter real taxpayer data.
- Sample Social Security numbers start with 000 and employer IDs with 00, which are not issued.

## Limitations

- State returns cover Kansas and Missouri only, are simplified, and have no independent expected values.
- Several 2026 lines rest on IRS drafts. The sources were read in November 2026 and later changes are not included.
- Some credits, C corporations, trusts and depreciation rules are not modeled.
- There are no user accounts. The name on a sign-off is whatever was typed.
- There is no e-filing and no connection to tax preparation software.

The full list is in [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md).

## License

[MIT](LICENSE)
