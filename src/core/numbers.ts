/** Treat overflow as a failed computation so callers can explain it. */
export function finite(value: number, label: string): number {
  if (!Number.isFinite(value)) throw new RangeError(`${label} must be finite.`);
  return value;
}

export function observationCount(length: number, minimum = 1): number {
  if (length < minimum) throw new RangeError(`At least ${minimum} observation(s) required.`);
  return length;
}
