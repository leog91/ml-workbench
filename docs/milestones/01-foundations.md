# Milestone 1 — Foundations and regression laboratory

**Status:** Implemented. All seven work items below are delivered. See
[project status](../PROJECT_STATUS.md) for verification and remaining limitations.

**Learning outcome:** explain how a line predicts, how residuals become an objective, and how both a direct calculation and iterative learning can fit its parameters.

**Prerequisites:** basic algebra and programming. Explain notation, averages and local slopes before using partial derivatives.

## Implementation sequence and acceptance

1. **Foundation:** browser-only shell, responsive curriculum navigation, introduction, roadmap with planned topics clearly marked, KaTeX, glossary links, reusable educational sections and consistent visualizations.
2. **Models:** distinguish hardcoded rules from fitted parameters, features/labels/predictions, parameters/hyperparameters and training/inference. Provide live manual inference.
3. **Statistics:** implement mean, population/sample variance and standard deviation, covariance and Pearson correlation. Show live positive, negative, weak, nonlinear, noisy and outlier datasets, including undefined statistics for constant features. Explain interpretation and causation.
4. **Regression:** editable training data, seeded presets, manual weight/bias, prediction inspection, residuals, MSE/MAE/RMSE, ordinary least squares, analytical gradients, step/run/pause/reset, editable learning rate/iteration budget, loss history and optional analytical reference. Stop and explain overflow or divergence.
5. **Loss and optimization:** compare errors numerically and visually. Show all rows of a real step from forward pass to new loss, explain derivative/gradient/update, scaling, divergence, step versus epoch, and visualize a trajectory on the objective where practical.
6. **Experiments:** launch real, reproducible runs for exact and noisy lines, outliers, nonlinear fit, both correlation signs, excessive and tiny rates, scaling, analytical comparison and comparison of outlier losses; describe hypothesis, configuration, expected behavior, actual results, interpretation, limits and follow-up.
7. **Verification and handoff:** run numerical tests, strict type checking, lint and production build. Exercise desktop/mobile UI, check chart values and math rendering, update status and roadmap, preserve the full curriculum. See [testing](../TESTING.md).

Future topics should have no empty routes. Static hosting and numerical range limitations belong in the repository documentation.
