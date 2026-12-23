# Regression baseline runs

**Question:** Can full-batch gradient descent recover a least-squares line,
and how does that change under noise, misspecification, scale or step size?

**Method:** Run the named configurations from
[`src/experiments/catalog.ts`](../../src/experiments/catalog.ts) using
`makeDataset`, `startTraining` and `advanceTraining`. All examples use
13 synthetic training pairs, seed 42, initial w = b = 0, and noise amplitude
1 where the preset uses noise. Compare training MSE with `ordinaryLeastSquares`
evaluated on the same pairs. Replay through **Reproducible experiments** using
**Run training** and inspect the residual and loss-history figures.

| Experiment | Rate / updates | Starting MSE | Final MSE | OLS MSE |
| --- | ---: | ---: | ---: | ---: |
| Recover a perfect line | .1 / 60 | 6.04 | 2.349e−12 | 1.602e−31 |
| Fit a noisy trend | .1 / 60 | 7.90018 | .238404122663 | .238404122661 |
| Add one outlier | .1 / 60 | 18.64 | 4.51902 | 4.51902 |
| Fit a line to a curve | .1 / 60 | 4.32099 | 1.90123 | 1.90123 |
| Compare signs of correlation (negative) | .1 / 60 | 4.61228 | .238404 | .238404 |
| Overshoot the minimum | 1 / 24 | 6.04 | 1.901e16 | 1.602e−31 |
| Take very small steps | .0001 / 60 | 6.04 | 5.83156 | 1.602e−31 |
| Change the feature scale | .1 / 16 | 6.04 | 4.261e67 | 1.100e−31 |
| Compare iterative and direct fitting | .06 / 100 | 7.90018 | .238404122668 | .238404122661 |

**Observed:** The perfect-line fit recovered w ≈ 1.8 and b ≈ 0.999998.
The outlier lifted the fitted slope to ≈ 2.69011; at w = 1.8 and b = 0 its
row contributed 89.29% of squared error but 45.45% of absolute error.
The quadratic fit gave a near-zero slope with clearly nonzero training
loss. At the same seed the positive noisy fit ended near w = 2.09356,
whereas the negative noisy fit ended near w = −1.50644. The overshoot and
scale runs increased training MSE; the tiny rate reduced it slowly.

**Interpretation and limits:** Noisy data and misspecification can leave
residuals even when the objective is minimized. Changing units can keep
the attainable fit equivalent while changing optimization stability.
The comparisons measure training behavior on fixed synthetic data, not
generalization or runtime performance. Follow up by changing the seed,
scaling features back, using a smaller rate, or moving the outlier near
the feature mean.
