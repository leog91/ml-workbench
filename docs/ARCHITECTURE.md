# Implemented architecture

The app is a single static site. `src/main.tsx` defines TanStack routes and the
responsive shell. Navigation metadata lives in `src/content/navigation.ts`.
Lesson components are imported on demand and share chapter, glossary, formula,
source and metrics components. KaTeX renders static authored TeX to HTML and
MathML; it never receives user data. Vite’s `?raw` imports expose the real source.
Hash routing and relative asset paths allow a static host to serve `dist/`
from a directory without route rewrites.

| Boundary | Responsibility |
| --- | --- |
| `src/core/` | Pure number checks, centered statistics, prediction/evaluation, loss metrics, OLS and MSE gradients. No browser APIs, React or data generation. |
| `src/datasets/` | Seeded synthetic observations and validation of editable pairs. |
| `src/experiments/` | Experiment templates and a pure runner that preserves completed updates and the last valid result on failure. |
| `src/playgrounds/` | React state for config, dataset, training result and presentation controls; input validation and responsive scheduling. |
| `src/visualizations/` | Accessible SVG figures driven by observations, predictions, real loss values and retained parameters. |
| `src/content/` | Lessons, worked examples, glossary and curriculum navigation. |

Data flows from a preset+seed or validated text to a controlled playground. The
core produces prediction/residual rows and losses. A training step evaluates
the current model, computes partial derivatives, applies both updates, and
evaluates the result. The UI presents those same rows and stores MSE and
parameters per completed update. Continuous training yields to the browser
between batches of at most eight updates; pausing cancels the scheduled batch.
Parameter edits and dataset changes restart the run; reset restores zero
parameters with the current dataset and configuration.

Core scalar statistics and a training step are O(n). Traces and evaluation
rows take O(n) space; a run retains O(t) history for t completed updates.
The optional landscape samples 26 × 26 parameter pairs with the same MSE.
Its intensity uses log(1 + MSE), normalized within the view, and is for
qualitative comparison. The raw loss history uses a linear axis.

## Limits

Native floating point and straightforward sums can lose precision, underflow,
or overflow. There is no silent clamping of computed metrics. Correlation is
undefined for zero spread, OLS is non-unique at zero x variance, and invalid
updates preserve the last valid state. Near-constant features can make slope
estimates poorly conditioned. The UI intentionally bounds editable datasets
to 100 pairs (values within ±1,000,000) and runs to 2,000 updates. Presets have
13 observations each. The app does not persist data, train workers, estimate
uncertainty, or evaluate held-out data yet. See [ADR 001](decisions/001-browser-first.md).
