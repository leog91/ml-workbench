# ML Workbench

**Machine learning from first principles.**

ML Workbench is an interactive textbook and laboratory for learning how models
make predictions, how training changes their parameters, and how to tell when
an approach fails. It starts with statistics and a two-parameter regression model.
One long-term goal is to build, train and explain a small transformer language
model from scratch. A separate [planned computer vision track](ROADMAP.md#computer-vision-and-ocr)
progresses from image filters and digit classification to [Tiny OCR](docs/experiments/tiny-ocr.md),
a handwritten time-field recognition experiment, and [Tiny Detector](docs/experiments/tiny-detector.md),
an object localization and detection experiment.

**Understand. Implement. Experiment. Compare.** Read the equation, inspect the
TypeScript that actually runs it, and change a parameter or dataset to see what
happens. The numerical core uses explicit operations and small, seeded datasets.

## What you can do

- **What is a model?** Adjust a weight and bias and observe inference on a line.
- **Statistics & correlation:** compare data patterns, noise and outliers; inspect
  population and sample moments and see when Pearson correlation is undefined.
- **Linear regression:** edit training data, inspect predictions and residuals,
  run or pause training, take a single step, and compare with ordinary least squares.
- **Loss functions:** compare MSE, MAE and RMSE and inspect each error’s contribution.
- **Gradient descent:** inspect each calculation before and after an update, and
  explore the computed loss surface and trajectory.
- **Reproducible experiments:** run ten scenarios, including perfect and noisy lines,
  outliers, a quadratic dataset, both correlation signs, learning rates that are
  too high or too small, feature scaling and comparisons with least squares or alternative losses.

## Run locally

Install [Bun](https://bun.sh/) and [Node.js](https://nodejs.org/) 24 LTS (recommended).

```sh
bun install --frozen-lockfile
bun run dev
```

Open the address printed by Vite (normally `http://localhost:5173`). Other commands:

| Command | Purpose |
| --- | --- |
| `bun run build` | Create the static site in `dist/` |
| `bun run preview` | Serve the built site locally |
| `bun run typecheck` | Check strict TypeScript |
| `bun run lint` | Run ESLint |
| `bun run test` | Run numerical and experiment tests with Vitest |
| `bun run test:ui` | Run Chromium playground tests after `bunx playwright install chromium --only-shell` |

## How it is organized

React and Vite serve a browser-only app. TanStack Router links lessons, KaTeX
renders equations, and SVG plots use the same numerical results as the tables.
`src/core/` contains the independent math; `src/datasets/` and `src/experiments/`
define input generation and run logic; `src/content/`, `src/playgrounds/` and
`src/visualizations/` present the lessons.

The [development roadmap](ROADMAP.md) tracks implemented and planned milestones.
The [curriculum](docs/CURRICULUM.md) covers the learning sequence; start with
[project status](docs/PROJECT_STATUS.md) and [development](docs/DEVELOPMENT.md)
when resuming work. [Experiment findings](docs/experiments/regression-baselines.md)
record reproducible runs separately from predictions about what should happen.

## Current limits

The workbench is educational: one feature, small datasets, full-batch MSE
training and in-memory state. MAE and RMSE are measured; there is no MAE optimizer.
Training metrics are not a test of generalization. See
[architecture](docs/ARCHITECTURE.md) for floating-point and hosting details.

## License

License selection is pending. MIT is recommended for a short, permissive code
and content license that preserves copyright and attribution notices.
Apache-2.0 is a reasonable alternative if an explicit patent grant and its
related terms matter. The repository does not yet grant an open-source license.
