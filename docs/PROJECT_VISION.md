# Project vision

**ML Workbench — Machine learning from first principles.**

Understand. Implement. Experiment. Compare.

An interactive textbook and laboratory for a software engineer who wants to learn mathematics, statistics, numerical computation and model internals. It doubles as a public engineering portfolio: readable implementations, reproducible evidence, meaningful tests and honest tradeoffs matter as much as presentation.

Start with what a model predicts, how parameters are fitted and how performance generalizes. Build through neural representations, backpropagation and automatic differentiation. The language model track then covers tokenization, embeddings and attention, with a capstone in implementing, training, inspecting and explaining a small transformer language model. Later comparisons reveal what vectorization, NumPy, PyTorch and accelerators abstract away.

The separate vision track applies the same foundations to images. It progresses from fixed filters to learned features, then to recognition and localization. [Tiny OCR](experiments/tiny-ocr.md) uses handwritten restaurant timesheets as a concrete research problem: can a smaller, domain-specific recognizer improve accuracy, inference cost or reviewer effort on particular fields? [Tiny Detector](experiments/tiny-detector.md) explores how classifiers and regressors work together to locate objects. ML Workbench remains the educational and experimental environment; any application integration would require independent evidence and approval.

The initial app is a browser-only teaching environment with original, explicit implementations. See [educational principles](EDUCATIONAL_PRINCIPLES.md), [curriculum](CURRICULUM.md) and [delivery roadmap](../ROADMAP.md).
