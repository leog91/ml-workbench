import { describe, expect, it } from 'vitest';
import { gradientStep, mseGradient } from '../src/core/gradient-descent';
import { losses } from '../src/core/losses';
import { evaluate, ordinaryLeastSquares, predict } from '../src/core/regression';
import { covariance, mean, pearson, standardDeviation, variance } from '../src/core/statistics';
import { makeDataset, parseDataset, seededRandom } from '../src/datasets/presets';
import { defaultRun, experiments } from '../src/experiments/catalog';
import { advanceTraining, startTraining } from '../src/experiments/training';

describe('statistics', () => {
  const xs = [1, 2, 3];
  const ys = [2, 4, 6];
  it('distinguishes population from sample moments', () => {
    expect(mean(xs)).toBe(2);
    expect(variance(xs)).toBeCloseTo(2 / 3, 12);
    expect(variance(xs, 'sample')).toBe(1);
    expect(covariance(xs, ys)).toBeCloseTo(4 / 3, 12);
    expect(covariance(xs, ys, 'sample')).toBe(2);
    expect(standardDeviation(ys)).toBeCloseTo(Math.sqrt(8 / 3), 12);
    expect(standardDeviation(ys, 'sample')).toBe(2);
  });
  it('detects correlations of either sign and nonlinear dependence with zero correlation', () => {
    expect(pearson(xs, ys)).toBeCloseTo(1, 12);
    expect(pearson(xs, [...ys].reverse())).toBeCloseTo(-1, 12);
    expect(pearson([-2, -1, 0, 1, 2], [4, 1, 0, 1, 4])).toBeCloseTo(0, 12);
  });
  it('treats a constant variable or one pair as undefined', () => {
    expect(pearson([0.1, 0.1, 0.1], ys)).toBeNull();
    expect(pearson(xs, [0.1, 0.1, 0.1])).toBeNull();
    expect(variance([0.1, 0.1, 0.1])).toBe(0);
    expect(pearson([1], [2])).toBeNull();
  });
  it('rejects invalid counts, non-finite observations and overflow', () => {
    expect(() => mean([])).toThrow(RangeError);
    expect(() => variance([2], 'sample')).toThrow(RangeError);
    expect(() => covariance([1], [2], 'sample')).toThrow(RangeError);
    expect(() => covariance(xs, [2])).toThrow(RangeError);
    expect(() => pearson(xs, [2, Infinity, 4])).toThrow(RangeError);
    expect(() => mean([NaN])).toThrow(RangeError);
    expect(() => variance([-1e200, 1e200])).toThrow(RangeError);
  });
});

describe('simple linear regression', () => {
  const data = [{ x: 1, y: 3 }, { x: 2, y: 5 }];
  const zero = { weight: 0, bias: 0 };
  it('predicts, retains signed residuals and reports all three losses', () => {
    expect(predict(3, { weight: 2, bias: 1 })).toBe(7);
    expect(evaluate(data, zero).rows.map(({ residual }) => residual)).toEqual([-3, -5]);
    expect(losses([-1, 3])).toEqual({ mse: 5, mae: 2, rmse: Math.sqrt(5) });
  });
  it('makes a simultaneous update with the exact gradient convention', () => {
    const step = gradientStep(data, zero, 0.1);
    expect(step.gradient).toEqual({ weight: -13, bias: -8 });
    expect(step.next.weight).toBeCloseTo(1.3, 12);
    expect(step.next.bias).toBeCloseTo(0.8, 12);
    expect(step.before.mse).toBe(17);
    expect(step.after.mse).toBeCloseTo(1.685, 12);
    expect(zero).toEqual({ weight: 0, bias: 0 });
  });
  it('agrees with central finite differences away from the origin', () => {
    const noisy = makeDataset('noisy', 2026);
    const parameters = { weight: -0.75, bias: 2.4 };
    const actual = mseGradient(evaluate(noisy, parameters).rows);
    const epsilon = 1e-5;
    for (const key of ['weight', 'bias'] as const) {
      const higher = evaluate(noisy, { ...parameters, [key]: parameters[key] + epsilon }).mse;
      const lower = evaluate(noisy, { ...parameters, [key]: parameters[key] - epsilon }).mse;
      expect(actual[key]).toBeCloseTo((higher - lower) / (2 * epsilon), 8);
    }
  });
  it.each(['linear', 'noisy'] as const)('converges to OLS on %s data', (dataset) => {
    const points = makeDataset(dataset, 42);
    const reference = ordinaryLeastSquares(points)!;
    const run = advanceTraining(points, startTraining(points), 0.1, 100);
    expect(run.error).toBe('');
    expect(run.parameters.weight).toBeCloseTo(reference.weight, 8);
    expect(run.parameters.bias).toBeCloseTo(reference.bias, 8);
    expect(run.evaluation.mse).toBeCloseTo(evaluate(points, reference).mse, 12);
    expect(run.history.every(({ mse }, index) => !index || mse <= run.history[index - 1].mse + 1e-14)).toBe(true);
    if (dataset === 'linear') {
      expect(reference.weight).toBeCloseTo(1.8, 12);
      expect(reference.bias).toBeCloseTo(1, 12);
    }
  });
  it('rejects empty and invalid calculations and recognizes non-unique parameters', () => {
    expect(ordinaryLeastSquares(makeDataset('constant', 42))).toBeNull();
    expect(ordinaryLeastSquares([{ x: 1, y: 3 }])).toBeNull();
    expect(() => ordinaryLeastSquares([])).toThrow(RangeError);
    expect(() => evaluate([], zero)).toThrow(RangeError);
    expect(() => losses([])).toThrow(RangeError);
    expect(() => losses([1e200])).toThrow(RangeError);
    expect(() => losses([Infinity])).toThrow(RangeError);
    expect(() => predict(Infinity, zero)).toThrow(RangeError);
    expect(() => evaluate([{ x: 1, y: NaN }], zero)).toThrow(RangeError);
    expect(() => gradientStep(data, zero, -0.1)).toThrow(RangeError);
    expect(() => gradientStep(data, zero, Infinity)).toThrow(RangeError);
    expect(() => gradientStep(data, zero, 1e300)).toThrow(RangeError);
  });
  it('keeps the last finite result when a batch fails and can continue at a safer rate', () => {
    const start = startTraining(data);
    const result = advanceTraining(data, start, 1e100, 8);
    expect(result.error).toMatch(/must be finite/);
    expect(result.history).toHaveLength(2);
    expect(result.trace?.after.mse).toBe(result.evaluation.mse);
    expect(result.history.at(-1)?.parameters).toBe(result.parameters);
    expect(start.history).toHaveLength(1);
    const recovered = advanceTraining(data, result, 0.05, 1);
    expect(recovered.error).toBe('');
    expect(recovered.evaluation.mse).toBeLessThan(result.evaluation.mse);
  });
});

describe('reproducible datasets and experiments', () => {
  it('replays seeded generation and varies the noise with the seed', () => {
    expect(makeDataset('noisy', 42)).toEqual(makeDataset('noisy', 42));
    expect(makeDataset('noisy', 42)).not.toEqual(makeDataset('noisy', 43));
    expect(makeDataset('noisy', 42, 0)).toEqual(makeDataset('linear', 0));
    expect(seededRandom(42)()).toBe(1083814273 / 2 ** 32);
    expect(() => seededRandom(-1)).toThrow(RangeError);
    expect(() => seededRandom(0x1_0000_0000)).toThrow(RangeError);
    expect(() => makeDataset('noisy', 0, NaN)).toThrow(RangeError);
  });
  it('starts the weak-trend preset with weak positive linear association', () => {
    const data = makeDataset('weak', 42);
    const r = pearson(data.map(({ x }) => x), data.map(({ y }) => y))!;
    expect(r).toBeGreaterThan(0);
    expect(r).toBeLessThan(0.3);
  });
  it('parses editable rows without silently converting blank or invalid values', () => {
    expect(parseDataset(' 1, 2\r\n\n -2, 5e1 ')).toEqual([{ x: 1, y: 2 }, { x: -2, y: 50 }]);
    for (const input of ['', '1,', '1,2,3', '1 Infinity', '1,Infinity', '1,NaN', '1,1000001', '1,2\n'.repeat(101)]) {
      expect(() => parseDataset(input)).toThrow(RangeError);
    }
  });
  it('replays every configured experiment with real updates', () => {
    for (const experiment of experiments) {
      const { dataset, seed, noise, rate, iterations } = { ...defaultRun, ...experiment.config };
      const points = makeDataset(dataset, seed, noise);
      const config = startTraining(points);
      const run = advanceTraining(points, config, rate, iterations);
      expect(run.error).toBe('');
      expect(run.history).toHaveLength(iterations + 1);
      expect(run).toEqual(advanceTraining(makeDataset(dataset, seed, noise), config, rate, iterations));
    }
  });
  it('reveals excessive rates and scale-dependent stability', () => {
    const standard = makeDataset('linear', 42);
    const scaled = makeDataset('scaled', 42);
    const start = startTraining(standard);
    expect(advanceTraining(standard, start, 1, 4).evaluation.mse).toBeGreaterThan(start.evaluation.mse);
    expect(advanceTraining(standard, start, 0.1, 4).evaluation.mse).toBeLessThan(start.evaluation.mse);
    expect(advanceTraining(scaled, startTraining(scaled), 0.1, 4).evaluation.mse).toBeGreaterThan(start.evaluation.mse);
    expect(advanceTraining(scaled, startTraining(scaled), 0.001, 4).evaluation.mse).toBeLessThan(start.evaluation.mse);
  });
});
