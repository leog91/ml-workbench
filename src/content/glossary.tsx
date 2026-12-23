import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';
import { Chapter } from '../components/education';

const definitions = [
  ['correlation', 'Correlation', 'A standardized measure of linear association for paired observations. Pearson r is undefined when either variable has zero variance.'],
  ['covariance', 'Covariance', 'The average product of two variables’ centered deviations (or their sum divided by n − 1 for the sample estimator).'],
  ['embedding', 'Embedding', 'A vector representation, often learned, of a discrete item such as a token. Planned: Language models.'],
  ['epoch', 'Epoch', 'One pass over the training data. A full-batch update uses all observations and therefore takes one epoch in this app.'],
  ['feature', 'Feature', 'An input variable supplied to a model. Here x is one scalar feature.'],
  ['generalization', 'Generalization', 'How well a model performs on previously unseen data drawn from a relevant distribution.'],
  ['gradient', 'Gradient', 'The vector of partial derivatives of a scalar function with respect to its inputs. Here those inputs are the model parameters.'],
  ['hyperparameter', 'Hyperparameter', 'A setting for the model or training process, selected outside the parameter-fitting updates.'],
  ['inference', 'Inference', 'Using a model with fixed parameters to make predictions for given inputs.'],
  ['label', 'Label', 'The observed or expected target y paired with an input in a supervised task.'],
  ['logit', 'Logit', 'In classification, a model score before sigmoid or softmax. For binary logistic regression it represents log-odds. Planned: Classification and language models.'],
  ['loss', 'Loss', 'A scalar measure of prediction error. A training objective specifies which quantity the optimizer minimizes.'],
  ['mse', 'Mean squared error (MSE)', 'The average of squared residuals. This project’s MSE has no factor of one-half.'],
  ['ols', 'Ordinary least squares (OLS)', 'Fitting parameters by minimizing the sum of squared residuals; this is equivalent to minimizing MSE on the same data.'],
  ['parameter', 'Parameter', 'A value inside the prediction rule, such as a line’s weight or bias, that can be fitted from data.'],
  ['prediction', 'Prediction', 'The model output ŷ for a given input, which may differ from the observed target y.'],
  ['residual', 'Residual', 'A signed difference on an observed row. Here the convention is prediction minus observed target.'],
  ['tensor', 'Tensor', 'In numerical ML code, an array with a shape and zero or more axes. Planned: Neural networks and framework comparisons.'],
  ['training', 'Training', 'Using data to select parameters according to an objective or other fitting criterion.'],
  ['weight', 'Weight (w)', 'A model parameter that multiplies an input. In ŷ = wx + b, the weight w is the slope: with the bias b fixed, increasing x by one unit changes the prediction by w units. For example, w = −2 means the prediction drops by 2 units.'],
];

export function Glossary() {
  const hash = useLocation({ select: (location) => location.hash });
  useEffect(() => {
    if (!hash) return;
    const definition = document.getElementById(hash);
    definition?.focus({ preventScroll: true });
    definition?.scrollIntoView();
  }, [hash]);

  return <Chapter index="Reference / Terminology" title="Glossary"
    lead="The notation and vocabulary used in the lessons, with a few signposts for later chapters.">
    <dl className="glossary">{definitions.map(([id, title, definition]) => <div key={id} id={id} tabIndex={-1}>
      <dt>{title}</dt><dd>{definition}</dd>
    </div>)}</dl>
  </Chapter>;
}
