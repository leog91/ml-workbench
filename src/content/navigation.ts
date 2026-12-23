export const chapters = [
  { to: '/models', number: '01', title: 'What is a model?', group: 'Foundations', description: 'From fixed rules to learned parameters.' },
  { to: '/statistics', number: '02', title: 'Statistics & correlation', group: 'Foundations', description: 'Center, spread and linear association.' },
  { to: '/regression', number: '03', title: 'Linear regression', group: 'Classical ML', description: 'Fit a line and examine its residuals.' },
  { to: '/loss', number: '04', title: 'Loss functions', group: 'Classical ML', description: 'Measure errors and compare objectives.' },
  { to: '/gradient', number: '05', title: 'Gradient descent', group: 'Classical ML', description: 'Trace an update from prediction to new loss.' },
  { to: '/experiments', number: '06', title: 'Reproducible experiments', group: 'Laboratory', description: 'Test hypotheses against real calculations.' },
] as const;

export const phases = [
  ['Foundations', 'Models, data, mathematics, probability and descriptive statistics.', 'Started'],
  ['Classical machine learning', 'Regression, classification, optimization and generalization.', 'Started'],
  ['Neural networks', 'Neurons, activations, backpropagation and automatic differentiation.', 'Planned'],
  ['Language models', 'Tokenization, distributions, embeddings and next-token prediction.', 'Planned'],
  ['Transformers & small language models', 'Attention, transformer blocks, training and sampling.', 'Planned'],
  ['Alternative implementations', 'Scalar and vector TypeScript, Python, NumPy and PyTorch.', 'Planned'],
  ['Advanced exploration', 'Vision, additional architectures, precision, compression and benchmarks.', 'Future'],
] as const;
