import { finite, observationCount } from './numbers';
import { evaluate } from './regression';
import type { Observation, Parameters } from './regression';

/** Chain rule: d(e²)/de = 2e, and de/dw = x while de/db = 1. */
export function mseGradient(rows: ReturnType<typeof evaluate>['rows']): Parameters {
  const count = observationCount(rows.length);
  let weightSlope = 0;
  let biasSlope = 0;
  for (const { x, residual } of rows) {
    finite(x, 'Feature');
    finite(residual, 'Residual');
    weightSlope += residual * x;
    biasSlope += residual;
  }
  return {
    weight: finite(2 * (weightSlope / count), 'Weight gradient'),
    bias: finite(2 * (biasSlope / count), 'Bias gradient'),
  };
}

/** Full batch, simultaneous update; retain both passes for inspection. */
export function gradientStep(data: readonly Observation[], current: Parameters, learningRate: number) {
  if (finite(learningRate, 'Learning rate') <= 0) throw new RangeError('Learning rate must be positive.');
  const before = evaluate(data, current);
  const gradient = mseGradient(before.rows);
  const next = {
    weight: finite(current.weight - learningRate * gradient.weight, 'Updated weight'),
    bias: finite(current.bias - learningRate * gradient.bias, 'Updated bias'),
  };
  return { current, learningRate, before, gradient, next, after: evaluate(data, next) };
}
