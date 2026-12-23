# Learning curriculum

## 1. Foundations

Prerequisite: basic programming and algebra. Explain what a model is; rule-based systems versus learned models; AI versus ML versus deep learning; supervised, unsupervised and reinforcement learning. Distinguish data, features, labels, predictions, parameters, hyperparameters, training and inference. Work with scalars, vectors, matrices, functions, linear and nonlinear relationships, derivatives, partial derivatives, gradients and the chain rule. Study basic probability and statistics, distributions, mean, median, variance, standard deviation, covariance and correlation. Separate correlation from causation; examine data distributions, noise and outliers. Outcome: read a prediction equation and describe its data and assumptions.

## 2. Classical machine learning

Use the algebra, derivatives and statistics from phase 1. Fit simple, multiple and polynomial linear regression; derive ordinary least squares and compare losses (MSE, MAE). Study batch, stochastic and mini-batch gradient descent, learning rates, convergence, feature scaling and normalization. Extend to logistic regression, binary and multiclass classification and classification metrics. Split training, validation and test datasets; study generalization, overfitting, underfitting, regularization and bias–variance. Explore k-nearest neighbors, decision trees, random forests, clustering and dimensionality reduction. Outcome: choose and evaluate simple models and explain their failure modes.

## 3. Neural networks

Build on regression and the chain rule. Study artificial neurons, perceptrons, activation functions, linear and nonlinear transformations, multilayer perceptrons and network architecture. Derive forward propagation and backpropagation, then computational graphs and automatic differentiation; build a small autograd engine. Investigate weight initialization, optimizers, training stability, vanishing/exploding gradients, capacity and parameter counting. Outcome: explain learned representations and verify gradients independently.

## 4. Language models

Build on probability and supervised prediction. Explain what a language model predicts and how statistical language modeling works. Explore character, word and subword tokenization, vocabularies, n-grams and bigrams, distributions, softmax, cross-entropy, logits, embeddings, context windows, next-token prediction and autoregressive generation. Outcome: train and inspect a baseline token predictor.

## 5. Transformers and small language models

Build on neural networks and token prediction. Study attention, query/key/value, scaled dot-product attention, self-attention, causal attention and masks, multi-head attention, positional information, feed-forward networks, residual connections, layer normalization and transformer blocks. Build a miniature GPT-style model from scratch; train on small local text, validate and evaluate, run inference, compare greedy decoding, temperature, top-k and top-p sampling. Count parameters; examine computation, memory and model limitations. Outcome: implement, train, inspect and explain the full model.

## 6. Alternative implementations

Revisit verified algorithms using explicit scalar TypeScript, vector/matrix TypeScript, pure Python, NumPy, PyTorch autograd and PyTorch GPU acceleration where supported. Explain what each layer replaces, vectorization, automatic differentiation, specialized numerical kernels, CPU/GPU execution, numerical precision and readability/performance tradeoffs. Outcome: distinguish mathematical equivalence from numerical and operational behavior.

## 7. Open-ended exploration

After core prerequisites, consider reinforcement learning, autoencoders, quantization, compression, precision, model memory, benchmarking, from-scratch versus framework implementations and other modern architectures. Computer vision and OCR now have their own progression below.

## Computer vision and OCR track

**Planned.** Start with matrices, tensors and transformations from foundations.
Continue through regression and supervised classification, losses, optimization
and evaluation. Neural network training adds backpropagation, learned features
and automatic differentiation; later sequence and attention lessons apply the
same tools to recognition. See the [development sequence](../ROADMAP.md#computer-vision-and-ocr).

### Stage 1 — Image representation

Treat pixels as sampled intensity values. Inspect grayscale, RGB and other
color representations; compare channel and spatial dimensions and express images
as matrices or tensors with explicit shape conventions. Learn normalization,
resizing, interpolation and transformations. Use interactive pixel and channel
views to see what the transforms do before using them as preprocessing.

### Stage 2 — Classical image processing

Distinguish convolution from cross-correlation by whether the kernel is flipped;
connect each output to a weighted sum of nearby pixels. Study kernels and
filters, edge detection, blur, sharpening, thresholding, contrast enhancement,
noise reduction, morphology, perspective correction and segmentation. Implement
selected operations manually, then compare their conventions and results with
OpenCV. Use kernel and preprocessing comparisons with visible intermediate images.

### Stage 3 — Handwritten digit recognition

Use an appropriate public dataset such as MNIST and original handwritten samples
where appropriate. Compare multiclass logistic regression, fully connected
networks, small CNNs and, later, larger or alternative CNNs. Contrast fixed
filters with learned filters. Implement forward propagation, convolution, ReLU,
pooling, flattening, dense layers, softmax, cross-entropy, backpropagation and
gradient descent. Verify gradients against finite differences and compare manual
derivatives with autograd when available.

An illustrative CNN (one bias per filter and output; convolution stride 1,
no padding; max pooling stride 2):

| Operation | Output shape | Trainable parameters |
| --- | --- | ---: |
| Input | 28 × 28 × 1 | 0 |
| Convolution (8 filters, 3 × 3), ReLU, 2 × 2 max pooling | 13 × 13 × 8 | (3 × 3 × 1 + 1) × 8 = 80 |
| Convolution (16 filters, 3 × 3), ReLU, 2 × 2 max pooling | 5 × 5 × 16 | (3 × 3 × 8 + 1) × 16 = 1,168 |
| Flatten, dense, softmax | 400 → 10 | (400 + 1) × 10 = 4,010 |
| **Total** | | **5,258** |

This is a teaching reference, not a required architecture. Draw digits with
mouse or touch or load images locally; inspect preprocessing, learned filters,
feature maps, predicted probabilities, architecture and parameter counts,
training and validation loss, mistakes and confusion matrices.

### Stage 4 — Character recognition

Expand from digits to uppercase and lowercase letters, punctuation and numerical
separators. Study similar-looking symbols, diverse handwriting, segmentation,
class imbalance and ambiguous or unreadable inputs. Compare the larger label
space and its error patterns against the digit-only baseline. Introduce synthetic
examples and augmentation without mixing related samples across dataset splits.

### Stage 5 — Sequence recognition and OCR

Progress from `7` to `1234`, `17:30`, a word, a handwritten line and finally
positioned text sequences. Compare segmented-character baselines, fixed-length
recognizers and variable-length approaches. Explore CNN features, recurrent
sequence models, Connectionist Temporal Classification (CTC), attention and
transformer-based recognition where appropriate. CTC introduces unknown
alignment: multiple frame-to-character paths can yield the same target sequence.
Connected and overlapping handwriting show why character boundaries cannot
always be provided. Teach detection (where text is) separately from recognition
(what it says), and distinguish both from alignment and preprocessing failures.

### Applied work

[Tiny OCR](experiments/tiny-ocr.md) applies sequence recognition to time fields.
Study confidence calibration and rejection, synthetic data and augmentation,
transfer learning and fine-tuning, CPU/GPU training and inference, and model
serialization and deployment. [Tiny Detector](experiments/tiny-detector.md)
starts after the digit models and moves from classification to localization
and detection. It connects bounding-box regression and detection metrics to
document-region and cell detection. Compare measured results, inspect model
intermediates, and explain each visualization using the same operations as the
implementation.
