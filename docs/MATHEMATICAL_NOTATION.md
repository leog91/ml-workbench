# Mathematical notation

| Symbol | Meaning |
| --- | --- |
| \(x_i, y_i\) | Input feature and observed target in observation \(i\) |
| \(\hat y_i\) | Predicted target, computed as \(wx_i+b\) |
| \(w,b\) | Weight (slope) and bias (intercept) |
| \(e_i\) | Signed residual, \(\hat y_i-y_i\) |
| \(n\) | Number of observations, with \(i\) indexing them |
| \(\bar x,\bar y\) | Arithmetic means |
| \(\sigma_x,\sigma_y\) | Population standard deviations |
| \(r\) | Pearson correlation; undefined for zero variance |
| \(L\) | Training objective, MSE in the regression trainer |
| \(\nabla L\) | Partial derivatives of \(L\) with respect to \(w,b\) |
| \(\eta\) | Positive learning rate |
| \(w^*,b^*\) | Closed-form least-squares parameters when unique |

MSE = mean of \(e_i^2\), with no ½ factor. MAE = mean of \(|e_i|\);
RMSE = square root of MSE. Gradient components are \(2\,\mathrm{mean}(e_ix_i)\)
and \(2\,\mathrm{mean}(e_i)\). Both updates use the same initial parameters.
Population moments divide by \(n\); sample variance/covariance divide by \(n-1\).
Sample moments need at least two observations. OLS uses a matching variance
and covariance convention so those divisors cancel.
