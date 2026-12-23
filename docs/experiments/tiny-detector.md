# Tiny Detector — from classification to localization

**Status:** Planned research. No detector, dataset or benchmark results are
available. See [vision milestones](../../ROADMAP.md#computer-vision-and-ocr).

## Goal and prerequisites

Learn how an object detector combines class prediction with coordinate
regression. Reuse classification probabilities, regression and optimization
from the classical ML lessons, plus CNN features and backpropagation from the
[vision curriculum](../CURRICULUM.md#computer-vision-and-ocr-track). Start after the
digit models and held-out evaluation lessons. This can proceed independently
of cropped [Tiny OCR](tiny-ocr.md) recognition. Later, the same ideas can help
locate document text and timesheet cells, classify photography examples or
detect everyday objects.

## Planned progression

1. Generate seeded scenes with circles, squares, triangles and rectangles.
   Record exact class labels and bounding-box coordinates from the generator.
   Start with one object per image and classify its shape.
2. Localize one object and inspect box-coordinate error. Predict class and
   coordinates together, explaining classification loss, localization loss,
   how they are combined, and the difference between class probabilities and
   overall detection confidence.
3. Add multiple objects, empty backgrounds, background noise, occlusion and
   more varied shapes, positions and scales. Define the box convention for
   partially visible objects and clips before scoring. Inspect duplicate
   predictions and non-maximum suppression (NMS) where applicable.
4. Consider suitably licensed real imagery and compare established detector
   architectures on the same task and evaluation inputs when appropriate.
   Treat document region or cell localization as a separate transfer experiment
   before measuring a complete OCR pipeline.

## Data, evaluation and inspection

Version seed and generation settings. Record class and box conventions,
overlap and visibility rules, composition difficulty and train/validation/test
split methodology. Split original scenes before augmentation and keep rendered
variants of a scene in the same partition. Compare in-distribution scenes with
held-out compositions, backgrounds, scales and occlusion levels. Record
provenance and licensing for real images; document data must also follow the
[Tiny OCR privacy requirements](tiny-ocr.md#data-and-privacy).

Teach Intersection over Union (IoU) with overlaid ground-truth and predicted
boxes. For single objects, report classification accuracy and localization IoU
or coordinate error; for multi-object detection, define box matching and
confidence rules before reporting precision, recall and mean average
precision (mAP) at documented IoU thresholds. Inspect missed, duplicate and
misclassified detections. Report the effect of NMS, augmentation and thresholds
separately where useful, with held-out results, hardware and settings for any
performance comparison. Good synthetic results do not establish accuracy on
real documents.

The eventual frontend should show ground-truth and predicted boxes,
probabilities and scores, relevant loss terms, IoU calculations, before/after
NMS and held-out failure cases. Connect each view to the mathematical operation
and real output. Do not populate views with unmeasured training or benchmark
figures.

## Acceptance and open questions

- Reproduce seeded images and their labels and validate box coordinates by
  inspecting overlays and testing geometry at edges, overlap and occlusion.
- Demonstrate single-object localization and multi-object detection as separate
  evaluated steps. Test IoU, matching, metric calculations and NMS where used
  on known cases; report reproducible held-out results and limitations.
- For any transfer study, evaluate localization separately from OCR recognition
  and record challenges such as merged cells, perspective and inconsistent layouts.

Open questions include suitable coordinate parameterization and localization
loss, how far synthetic scenes generalize, how to handle crowded or partial
objects, and whether document geometry needs a different detector or alignment
strategy.
