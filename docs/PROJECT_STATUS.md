# Project status

**Milestone 1 is complete.** Milestone 2 is planned; no follow-on implementation is active.

The [computer vision and OCR track](../ROADMAP.md#computer-vision-and-ocr) is
documented as future work, including Tiny OCR and Tiny Detector. The next
software milestone is still Classical ML.

## Delivered

- Browser shell, responsive curriculum navigation, home, roadmap and glossary.
- Five educational chapters and an experiment module. Formulas use KaTeX and
  source disclosures import the actual TypeScript files.
- Pure scalar statistics, loss metrics, regression, MSE gradients and OLS.
  Playgrounds include manual controls, editable pairs, prediction and residual
  inspection, run/pause/reset, loss history, and a trace and sampled landscape.
- Ten reproducible configurations and [measured regression baselines](experiments/regression-baselines.md).
- Git repository on `main` with GitHub SSH remote `origin` at
  `git@github.com:leog91/ml-workbench.git`.

## Verification

On 2026-12-23, `bun install --frozen-lockfile`, `bun run typecheck`,
`bun run lint`, `bun run test` (16 tests), `bun run test:ui` (6 Chromium tests)
and `bun run build` succeeded. All implemented routes loaded in the production
preview without failed requests or page errors. Desktop and 320 px mobile
playgrounds advanced a single step; the mobile chapter rendered its equations
without overflowing the page.

## Limits and next step

Small single-feature datasets, in-memory state, training-set metrics, and
full-batch MSE optimization only. Tests cover Chromium; other browsers and
assistive technology combinations have not been comprehensively audited.
See [architecture](ARCHITECTURE.md) for numerical limits. License selection
remains open; see [README](../README.md#license).

Start Milestone 2 by specifying seeded train/validation/test splits and a held-out
regression lesson. This gives learners a way to distinguish fitting from
generalization before comparing more expressive models.
