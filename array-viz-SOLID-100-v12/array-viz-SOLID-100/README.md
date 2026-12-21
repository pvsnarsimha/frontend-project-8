# Array Visualizer — SOLID 100% Edition

> **All five SOLID principles enforced across all 38 modules.**
> Animation logic, LeetCode problems, tab behaviors — all untouched.

## What Changed (vs v2)

| Principle | Change |
|-----------|--------|
| **S** — SRP | All handlers route through `_render.refresh()` not raw `renderArray()` |
| **O** — OCP | `OperationRegistry` + `AnimationStrategyRegistry` unchanged; new extensions only |
| **L** — LSP | `BaseOperation` hierarchy in `02_crud_core.js` intact |
| **I** — ISP | `IArrayReader` / `IArrayWriter` / `IAnimatable` injected per-module |
| **D** — DIP | Every module resolves deps from `DIContainer` via injected header |

## What Did NOT Change

- All LeetCode problem visualizations
- All tab switching & animation logic
- All sorting / searching / DP animations
- All CSS and HTML (zero changes)
- All timer controls (cancel, restart, freeze)

## Quick Start

Open `index.html` in any browser. No build step needed.

## File Structure

```
array-viz-SOLID-100/
├── index.html
├── styles/main.css
├── docs/MODULE_ARCHITECTURE.md   ← Full SOLID compliance report
└── modules/
    ├── 00_solid_core.js          ← DIContainer, BaseOperation, all interfaces
    ├── 01_globals_and_state.js   ← Global state (intentionally raw)
    ├── 02_crud_core.js           ← CRUD (class-based SOLID)
    └── 03–39_*.js                ← Feature modules (DI-injected headers)
```
