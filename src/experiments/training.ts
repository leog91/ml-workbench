import { gradientStep } from '../core/gradient-descent';
import { evaluate } from '../core/regression';
import type { Observation, Parameters } from '../core/regression';

export function startTraining(data: readonly Observation[], parameters: Parameters = { weight: 0, bias: 0 }) {
  const evaluation = evaluate(data, parameters);
  return {
    parameters, evaluation, history: [{ parameters, mse: evaluation.mse }],
    trace: null as ReturnType<typeof gradientStep> | null,
    error: '',
  };
}

export type Training = ReturnType<typeof startTraining>;

/** Preserve every successful update, including when a later update overflows. */
export function advanceTraining(data: readonly Observation[], run: Training, rate: number, count: number): Training {
  const history = [...run.history];
  let { parameters, evaluation, trace } = run;
  try {
    for (let index = 0; index < count; index++) {
      trace = gradientStep(data, parameters, rate);
      parameters = trace.next;
      evaluation = trace.after;
      history.push({ parameters, mse: evaluation.mse });
    }
    return { parameters, evaluation, trace, history, error: '' };
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return { parameters, evaluation, trace, history, error: error.message };
  }
}
