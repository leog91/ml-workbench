import { finite, observationCount } from './numbers';

/** Residuals are prediction minus target. MSE does not include 1/2. */
export function losses(residuals: readonly number[]) {
  const count = observationCount(residuals.length);
  let absoluteError = 0;
  let squaredError = 0;
  for (const residual of residuals) {
    absoluteError += Math.abs(finite(residual, 'Residual'));
    squaredError += residual ** 2;
  }
  const mse = finite(squaredError / count, 'Mean squared error');
  return { mse, mae: finite(absoluteError / count, 'Mean absolute error'), rmse: Math.sqrt(mse) };
}
