import type { Observation } from '../core/regression';

export const datasetLabels = {
  linear: 'Perfect line',
  noisy: 'Noisy positive trend',
  negative: 'Negative trend',
  weak: 'Weak trend',
  curved: 'Quadratic relationship',
  outlier: 'Line with an outlier',
  constant: 'Constant feature',
  scaled: 'Perfect line · x multiplied by 20',
};

export type Dataset = keyof typeof datasetLabels;

/** Numerical Recipes LCG; deterministic 32-bit state, for teaching data only. */
export function seededRandom(seed: number) {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffff_ffff) {
    throw new RangeError('Seed must be an unsigned 32-bit integer.');
  }
  let state = seed;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

export function makeDataset(kind: Dataset, seed: number, noise = 1): Observation[] {
  if (!Number.isFinite(noise) || noise < 0 || noise > 10) throw new RangeError('Noise must be between 0 and 10.');
  const random = seededRandom(seed);
  const jitter = Array.from({ length: 13 }, () => (random() * 2 - 1) * noise);
  return Array.from({ length: 13 }, (_, index) => {
    const x = (index - 6) / 3;
    switch (kind) {
      case 'linear': return { x, y: 1.8 * x + 1 };
      case 'noisy': return { x, y: 1.8 * x + 1 + jitter[index] };
      case 'negative': return { x, y: -1.8 * x + 1 + jitter[index] };
      // Share jitter at ±x so it adds spread without adding linear covariance.
      case 'weak': return { x, y: 0.06 * x + jitter[Math.abs(index - 6)] };
      case 'curved': return { x, y: x ** 2 };
      case 'outlier': return { x, y: 1.8 * x + 1 + (index === 12 ? 9 : 0) };
      case 'constant': return { x: 1, y: x };
      case 'scaled': return { x: 20 * x, y: 1.8 * x + 1 };
    }
  });
}

/** A small, bounded workspace for hand-entered data; presets are full precision. */
export function parseDataset(text: string): Observation[] {
  const lines = text.split(/\r?\n/).filter((line) => line.trim());
  if (lines.length < 1 || lines.length > 100) throw new RangeError('Enter 1–100 rows.');
  return lines.map((line, index) => {
    const fields = line.split(',').map((field) => field.trim());
    const [x, y] = fields.map(Number);
    if (fields.length !== 2 || fields.some((field) => !field)
      || !Number.isFinite(x) || !Number.isFinite(y) || Math.max(Math.abs(x), Math.abs(y)) > 1e6) {
      throw new RangeError(`Row ${index + 1}: enter two finite numbers between −1,000,000 and 1,000,000, separated by a comma.`);
    }
    return { x, y };
  });
}
