# Tiny OCR — specialized handwritten time recognition

**Status:** Planned research. No model, dataset or benchmark results are available.
See [curriculum prerequisites](../CURRICULUM.md#computer-vision-and-ocr-track)
and [development milestones](../../ROADMAP.md#computer-vision-and-ocr).

## Motivation and scope

Shift Lens is a local-first restaurant timesheet application. Its existing
workflow uses OpenCV, PaddleOCR and optional AI-assisted extraction, with human
verification and deterministic calculations. Tiny OCR asks whether a smaller
recognizer trained for this particular domain could improve field recognition,
reduce inference requirements or reduce manual corrections compared with that
workflow. It is not a general-purpose OCR replacement.

Start with already extracted field images. Progress from a single digit to
multiple digits, punctuation and time separators, full times, inconsistent or
ambiguous notation, and fields from actual timesheet layouts. Examples such as
`09:00`, `9:00`, `17:30`, `17.30`, `1730` and `23:15` are provisional; derive
the usable vocabulary and accepted formats from documented requirements. Include
blank, crossed-out, overwritten, unreadable and separator-free inputs and vary
pen thickness, image quality and writer style. A blank is distinct from an
illegible value, and uncertain fields need an explicit rejection or human-review
outcome.

## Pipeline and model progression

Plan for: original image → preprocessing → document alignment → cell or
text-region detection → field extraction → recognition → confidence assessment,
format normalization and domain validation → prediction or human review.
Evaluate recognition on identical crops first. Full-pipeline trials separately
attribute failures to preprocessing, alignment, detection, segmentation,
recognition or post-processing. [Tiny Detector](tiny-detector.md) supplies
prerequisites for later localization; it is not required for cropped recognition.

Preserve the recognizer's raw output alongside any constrained decode or
normalized value and the review reason. Assess confidence separately from
format validity. Domain rules can narrow plausible candidates or flag invalid
ones; they must never silently turn a plausible guess, ambiguity or invalid
output into a verified time.

- Use the from-scratch digit and character models as teaching baselines:
  logistic regression, fully connected networks and small CNNs. Compare
  segmented character classification, fixed-length alternatives, and
  variable-length CNNs with recurrent, CTC or attention-based sequence
  recognition as the curriculum permits.
- Later compare equivalent Python, NumPy (where useful) and PyTorch
  implementations. Compare scalar operations with framework primitives,
  measure CPU and supported GPU paths, and investigate serialization and
  deployment for suitable candidates.
- Explore transfer learning from relevant handwriting models and PaddleOCR
  recognizers, freezing and unfreezing layers, fine-tuning, and domain
  vocabularies where supported. Treat architecture, specialization and
  training requirements as hypotheses to test.

## Data and privacy

Candidate sources are appropriately licensed public digit and character datasets,
original handwritten samples, synthetic images, and explicitly authorized,
anonymized timesheet crops. A verified Shift Lens value qualifies as a label
only when the original image region and that exact field can be reliably
associated. Verification of a timesheet alone does not establish that alignment.
Keep originals and previously verified values unmodified.

Version the dataset and document provenance, labeling rules and verification,
counts, vocabulary, character and format distributions, preprocessing, known
biases, inclusion and exclusion criteria, licenses, privacy restrictions and
split methodology. Potential metadata include an image reference, literal
label, pseudonymous document and writer IDs, real/synthetic provenance and
verification status. The actual metadata schema and annotation of unreadable
fields should follow the experiment requirements; pseudonymous IDs do not
make private crops safe to publish.

Do not put real employee names, confidential business information, private
timesheets, private labels or sensitive artifacts in the public repository.
Before collecting private material, use separate authorized local storage and
configure and verify Git ignores for the corresponding private dataset and
artifact paths. Public demonstrations must use anonymized, synthetic or
appropriately licensed examples. Review exported artifacts for sensitive
derived information before sharing them. Access to Shift Lens data requires
explicit authorization.

### Splits and augmentation

Split originals into training, validation and final test groups before
augmenting. Keep correlated crops from a document in one split and group by
writer when measuring transfer to new writers. Use seed and group manifests for
reproducibility; prevent derivatives, duplicates and variants of the same
underlying sample from crossing groups. Reserve validation for model selection,
hyperparameters, confidence calibration and review thresholds; keep the final
test set out of all tuning. Where feasible, report separate results for known
writers on unseen documents, unseen writers, unseen capture conditions,
unseen layouts and different handwriting styles and time formats.

Generate handwriting-like shapes and licensed fonts with seeded variation in
rotation, perspective, blur, brightness, contrast, shadows, background noise,
compression, stroke thickness, spacing, occlusion, alignment and scale. Preserve
real/synthetic provenance after transformations. Compare real-only,
synthetic-only and mixed training, augmentation strategies and training-set
sizes against the same held-out real data when authorized. Synthetic-only
evaluations can establish a teaching baseline, but do not establish accuracy on
genuine handwriting.

## Baseline and evaluation

Capture the existing Shift Lens PaddleOCR configuration before evaluating new
recognizers. Record PaddleOCR, detection and recognition model versions,
preprocessing, runtime and hardware, inference settings, dataset version and
evaluation method. Record optional AI-assisted extraction as a distinct
configuration if evaluated. Keep cropped recognition comparisons separate
from full-pipeline comparisons that include detection.

| Candidate | Comparison question |
| --- | --- |
| Current Shift Lens OCR configuration | What does the unchanged baseline achieve? |
| PaddleOCR with improved preprocessing | What changes when the recognizer stays fixed? |
| PaddleOCR with restricted or domain-aware decoding, where supported | How much does applying domain constraints contribute? |
| Stronger relevant pretrained PaddleOCR model | How much can be gained with a model substitution alone? |
| Fine-tuned PaddleOCR | How much does specialization contribute, and at what training cost? |
| Custom digit or character model | How far can a small recognizer go with segmented inputs? |
| Custom CNN-based time recognizer | How well does learning whole fields work on the target vocabulary? |
| Custom sequence recognizer | How does alignment and variable length affect generalization? |

Use the same held-out crops for recognizer comparisons wherever applicable.
Record raw and processed outputs; ablate preprocessing, constrained decoding
and post-processing to separate their contributions from model gains. Specify
exact-match normalization, unreadable ground truth and rejection scoring
before comparing models. Report sample counts, uncertainty (accounting for
grouping by document or writer where appropriate) and error breakdowns. Report
only measured results.

| Level | Measurements |
| --- | --- |
| Recognition | Character error rate, word or sequence error rate where meaningful, per-character and exact time-field accuracy, confusion matrix, breakdown by format and handwriting style, handling of ambiguous or unreadable inputs, and confidence calibration. |
| Application | Complete shift and timesheet accuracy, manual correction and review rates, false acceptance and rejection rates, accuracy at equivalent review coverage, and end-to-end processing time. |
| Performance and deployment | Parameter count, stored model size, latency, throughput, training duration, measurable memory use, CPU/GPU requirements, dependencies and deployment complexity. |

Include hardware, software versions, configuration, workload and measurement
procedure. Plot accuracy or false acceptance against accepted coverage (the
fraction of fields not sent to review). A more selective model or a faster
recognizer is not necessarily a better full-pipeline provider.

## Educational interface and acceptance

Reuse the [vision curriculum's inspection tools](../CURRICULUM.md#stage-3--handwritten-digit-recognition).
Support local image input, preprocessing comparisons, raw/expected/predicted
labels, misclassified examples, confidence and rejection decisions, and
accuracy versus human review. Expose measured provider comparisons and link
to reproducible benchmark configurations. Explain the mathematics and model
intermediates in context, with predictions and metrics derived from actual
computations.

Before calling the experiment evaluated:

- Document the target vocabulary, exceptions, label alignment, dataset
  manifests and grouping; verify split isolation and authorized provenance.
- Reproduce the baseline and candidate comparisons on the defined input groups.
  Distinguish recognition, preprocessing and decoding effects; document local
  numerical and model tests, failure examples, uncertainty and deployment costs.
- Demonstrate raw-output preservation, explicit rejection and review decisions,
  plus calibration and matched-coverage evaluation. Demonstrating superiority
  is not a requirement for completing the research.

## Shift Lens boundary and integration gate

ML Workbench owns lessons, from-scratch models, dataset preparation experiments,
training, architecture exploration, visualization, model inspection,
benchmarking, findings and suitable experimental model exports. Shift Lens
owns production timesheet processing, its existing OCR providers, human
verification, deterministic calculations and application workflows.

Only after separate approval and reproducible evidence of usefulness, test a
compatible export with independent local inference on the same fixtures.
An integration trial would be an optional provider or isolated experimental
mode, preserve the current default PaddleOCR path, preserve verified data, and
keep uncertain recognition separate from deterministic calculations. Allow
provider comparison and human review. Measure practical usefulness and publish
only results that can be shared safely. This plan authorizes no Shift Lens
repository changes or data access.

**Open questions:** Which formats and exceptions occur in practice? How many
independently labeled writers and layouts are available? Can synthetic examples
help on real handwriting? At equivalent review coverage, which model, decoding
strategy and calibration policy reduce errors or reviewer effort? Can a model
be exported with acceptable accuracy, latency and dependencies on target hardware?
