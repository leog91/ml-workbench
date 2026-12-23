import { finite, observationCount } from './numbers';

type Convention = 'population' | 'sample';

export function mean(values: readonly number[]): number {
  const count = observationCount(values.length);
  let sum = 0;
  let constant = true;
  for (const value of values) {
    sum += finite(value, 'Observation');
    constant &&= value === values[0];
  }
  // Dividing a rounded sum can move the mean of a constant feature off
  // its only observed value and make an undefined correlation appear defined.
  if (constant) return values[0];
  return finite(sum / count, 'Mean');
}

/** Two-pass centered calculation; sample statistics use n − 1. */
export function variance(values: readonly number[], convention: Convention = 'population'): number {
  const correction = Number(convention === 'sample');
  const count = observationCount(values.length, 1 + correction);
  const center = mean(values);
  let squaredDeviations = 0;
  for (const value of values) squaredDeviations += (value - center) ** 2;
  return finite(squaredDeviations / (count - correction), 'Variance');
}

export function standardDeviation(values: readonly number[], convention: Convention = 'population'): number {
  return Math.sqrt(variance(values, convention));
}

export function covariance(xs: readonly number[], ys: readonly number[], convention: Convention = 'population'): number {
  if (xs.length !== ys.length) throw new RangeError('Covariance requires paired observations.');
  const correction = Number(convention === 'sample');
  const count = observationCount(xs.length, 1 + correction);
  const xMean = mean(xs);
  const yMean = mean(ys);
  let crossProducts = 0;
  for (let index = 0; index < count; index++) {
    crossProducts += (xs[index] - xMean) * (ys[index] - yMean);
  }
  return finite(crossProducts / (count - correction), 'Covariance');
}

/** null means the coefficient is undefined, including for a single pair. */
export function pearson(xs: readonly number[], ys: readonly number[]): number | null {
  const cov = covariance(xs, ys);
  const xDeviation = standardDeviation(xs);
  const yDeviation = standardDeviation(ys);
  if (xs.length < 2 || xDeviation === 0 || yDeviation === 0) return null;
  return finite(cov / xDeviation / yDeviation, 'Pearson correlation');
}
