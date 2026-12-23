import { finite } from './numbers';
import { losses } from './losses';
import { covariance, mean, variance } from './statistics';

export type Observation = Readonly<{ x: number; y: number }>;
export type Parameters = Readonly<{ weight: number; bias: number }>;

export function predict(x: number, { weight, bias }: Parameters): number {
  return finite(weight * x + bias, 'Prediction');
}

/** Expanded rows are shared by the objective, step inspector and residual plot. */
export function evaluate(data: readonly Observation[], parameters: Parameters) {
  const rows = data.map(({ x, y }) => {
    const prediction = predict(x, parameters);
    const residual = finite(prediction - y, 'Residual');
    return { x, y, prediction, residual };
  });
  return { rows, ...losses(rows.map(({ residual }) => residual)) };
}

/** Least squares is unique only when the feature has nonzero variance. */
export function ordinaryLeastSquares(data: readonly Observation[]): Parameters | null {
  const xs = data.map(({ x }) => x);
  const ys = data.map(({ y }) => y);
  const xVariance = variance(xs);
  const xyCovariance = covariance(xs, ys);
  if (xVariance === 0) return null;
  const weight = finite(xyCovariance / xVariance, 'Least-squares weight');
  const bias = finite(mean(ys) - weight * mean(xs), 'Least-squares bias');
  return { weight, bias };
}
