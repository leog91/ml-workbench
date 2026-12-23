# Development roadmap

The [curriculum](docs/CURRICULUM.md) describes what to learn. This roadmap describes software delivery; [status](docs/PROJECT_STATUS.md) tracks current verification and next work.

| Milestone | State | Scope and dependencies |
| --- | --- | --- |
| 1. [Foundations and regression](docs/milestones/01-foundations.md) | Implemented | Browser shell, educational content, notation, introductory models, statistics, regression, losses, gradient descent, reproducible experiments. |
| 2. Classical ML laboratory | Planned | Builds on 1. Multiple and polynomial regression, logistic regression and classification, splitting and evaluation, generalization, overfitting, regularization; other classical algorithms where useful. |
| 3. Neural network laboratory | Planned | Builds on 1–2. Neurons, perceptrons, activations, multilayer networks, forward propagation, manual backpropagation, parameter and network visualization. |
| 4. Automatic differentiation | Planned | Builds on 3. Computational graphs, scalar gradients, gradient verification, neural-network integration, comparison with manual differentiation. |
| 5. Basic language models | Planned | Builds on 2–4. Character tokenization, vocabulary inspection, n-grams and bigrams, distributions, softmax, cross-entropy, generation, training and evaluation. |
| 6. Attention and transformers | Planned | Builds on 3–5. Embeddings, query/key/value, attention matrices, self-attention, positions, causality, transformer blocks, inspected intermediates. |
| 7. Tiny GPT | Planned | Builds on 5–6. Train a miniature transformer on local text; inspect parameters and losses, evaluate held-out data, explore sampling and context length, document capabilities and limits. |
| 8. Framework comparisons | Planned | Builds on working TypeScript baselines. Pure Python, NumPy and PyTorch equivalents, numerical comparisons and measured CPU/GPU performance and memory where supported. |

## Computer vision and OCR

This is a planned branch of the [curriculum](docs/CURRICULUM.md#computer-vision-and-ocr-track).
It shares the mathematical and neural network foundations above. Numbering
within this track expresses its general progression; independent stages can run
in parallel once their prerequisites are met. Tiny GPT retains its own sequence.

| Vision milestone | State | Scope and dependencies |
| --- | --- | --- |
| CV1. Image fundamentals | Planned | After the mathematical foundations (milestone 1). Image representation, transformations, selected hand-implemented filters and interactive convolution. Can run independently once scheduled. |
| CV2. Handwritten digit recognition | Planned | After CV1 and the relevant parts of milestones 2–3: multiclass classification, held-out evaluation and manual backpropagation. Compare logistic regression, a fully connected network and a small CNN; draw and inspect digits. Use milestone 4's autograd and gradient checks when available. |
| CV3. Character and sequence recognition | Planned | After CV2; reuse milestone 5's softmax, cross-entropy and token-sequence concepts. Expand the vocabulary and compare segmentation, fixed-length and variable-length recognition, including CTC. Add attention-based recognition after the relevant milestone 6 material. |
| CV4. [Tiny OCR](docs/experiments/tiny-ocr.md) | Planned | After CV3's relevant recognition and alignment work. Specialize on cropped handwritten time fields. Evaluate real/synthetic data and augmentation, held-out writers, calibration and review outcomes. Authorized real data is a prerequisite for claims about real timesheets. |
| CV5. OCR specialization and benchmarking | Planned | Capture the current PaddleOCR baseline once compatible crops and permissions are available, before evaluating CV4 candidates. Compare fine-tuning, preprocessing, decoding and custom recognizers with ablations. Reuse milestone 8's framework and measurement methods as needed. |
| CV6. [Tiny Detector](docs/experiments/tiny-detector.md) | Planned | Can run after CV2 and the relevant regression and evaluation concepts in milestone 2. Learn localization on synthetic shapes before multi-object scenes; use these lessons for later document text-region and timesheet-cell detection. |
| CV7. Optional applied integration | Potential | After CV4–5 establish reproducible usefulness and separate approval is obtained. Test model export and independent inference before any optional Shift Lens trial. Work on whole-document detection also needs the relevant CV6 work. |

Potential future exploration includes additional architectures and compression. Introduce Python, local service integration, persistence, serialization, workers, larger datasets or GPU support only for a demonstrated need. When a milestone becomes active, specify outcomes, prerequisites, scope, UI, math, tests, experiments, acceptance criteria and dependencies.
