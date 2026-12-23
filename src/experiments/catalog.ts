import type { Dataset } from '../datasets/presets';

export type RunConfig = {
  dataset: Dataset;
  seed: number;
  noise: number;
  rate: number;
  iterations: number;
};

export const defaultRun: RunConfig = {
  dataset: 'noisy', seed: 42, noise: 1, rate: 0.1, iterations: 60,
};

type Experiment = {
  title: string;
  config: Partial<RunConfig>;
  hypothesis: string;
  method: string;
  interpretation: string;
  followUp: string;
};

export const experiments: Experiment[] = [
  {
    title: 'Recover a perfect line', config: { dataset: 'linear' },
    hypothesis: 'Both fitted parameters approach the values used to generate the data.',
    method: 'Run the default budget and compare the weight, bias and losses with the least-squares reference.',
    interpretation: 'All points lie on y = 1.8x + 1. A tiny nonzero loss can remain because updates are finite in number and use floating point.',
    followUp: 'Start with a negative weight and see whether the same minimum is reached.',
  },
  {
    title: 'Fit a noisy trend', config: {},
    hypothesis: 'The optimizer can reach the least-squares solution while leaving nonzero residuals.',
    method: 'Run and inspect current versus reference MSE and the residual plot.',
    interpretation: 'The seed fixes the uniform jitter. A single line cannot generally pass through all noisy observations.',
    followUp: 'Change the seed and compare reference parameters at identical noise levels.',
  },
  {
    title: 'Add one outlier', config: { dataset: 'outlier' },
    hypothesis: 'Raising the last target by 9 pulls the fitted line toward it.',
    method: 'Compare the least-squares slope against the perfect-line experiment and inspect errors on the other points.',
    interpretation: 'The unusually large error has a large squared contribution, and its location at the high end of x also affects the slope.',
    followUp: 'Move the outlier to x = 0 in the dataset editor.',
  },
  {
    title: 'Fit a line to a curve', config: { dataset: 'curved' },
    hypothesis: 'A nearly zero slope still leaves a structured pattern of prediction errors.',
    method: 'Run training and compare the residual signs near the center and at the edges.',
    interpretation: 'Symmetry cancels opposing linear contributions. A straight line cannot represent this quadratic relationship.',
    followUp: 'Remove the negative-x rows and see how the fitted slope changes.',
  },
  {
    title: 'Compare signs of correlation', config: { dataset: 'negative' },
    hypothesis: 'Changing the direction of the trend reverses the sign of Pearson r and of the least-squares slope.',
    method: 'Read Pearson r and the reference slope, then switch to Noisy positive trend using the same seed and noise.',
    interpretation: 'Covariance determines the sign of both quantities when variance is nonzero. The sign describes association in these data.',
    followUp: 'Increase noise and see whether the correlation magnitude stays the same.',
  },
  {
    title: 'Overshoot the minimum', config: { dataset: 'linear', rate: 1, iterations: 24 },
    hypothesis: 'The slope oscillates and the loss grows under this excessive step size.',
    method: 'Step several times and inspect loss history and the sign of each weight update.',
    interpretation: 'The update repeatedly crosses the minimum in a steep direction. A high loss alone does not establish divergence; look at its evolution.',
    followUp: 'Reset and decrease the learning rate to 0.1.',
  },
  {
    title: 'Take very small steps', config: { dataset: 'linear', rate: 0.0001 },
    hypothesis: 'The loss decreases, but 60 steps scarcely move the model toward the reference.',
    method: 'Run once and compare starting, ending and reference MSE.',
    interpretation: 'Small steps can make progress safely but require more iterations. A nearly flat history is not proof of convergence.',
    followUp: 'Repeat with the same budget at 0.01.',
  },
  {
    title: 'Change the feature scale', config: { dataset: 'scaled', iterations: 16 },
    hypothesis: 'Multiplying x by 20 makes a previously useful rate unstable.',
    method: 'Run at 0.1, compare with Perfect line, then reset and try 0.001 on the scaled data.',
    interpretation: 'The same line can be expressed with a smaller weight, but the curvature along the weight dimension grows by 400 for these centered features.',
    followUp: 'Compare how quickly the bias moves at the smaller rate.',
  },
  {
    title: 'Compare iterative and direct fitting', config: { rate: 0.06, iterations: 100 },
    hypothesis: 'Both methods approach the same training objective minimum.',
    method: 'Enable the reference overlay and run; compare MSE and coefficients.',
    interpretation: 'Both minimize training MSE. The direct formula exploits this particular model; iterative gradients apply to many models without such a formula.',
    followUp: 'Try the constant-feature dataset. An intercept can fit the mean, but the two parameters are no longer uniquely identifiable.',
  },
  {
    title: 'Compare losses with an outlier', config: { dataset: 'outlier', rate: 0.1 },
    hypothesis: 'The outlier contributes a larger fraction of squared error than of absolute error.',
    method: 'Set w = 1.8 and b = 0 and inspect the squared/absolute shares for the last row. Compare the live metrics with Perfect line at the same parameters.',
    interpretation: 'Squaring emphasizes large residuals. RMSE preserves the MSE optimum; MAE is evaluated here and is not the objective of this optimizer.',
    followUp: 'Open the Loss functions chapter and vary an individual residual.',
  },
];
