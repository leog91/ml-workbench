# Working on ML Workbench

The goal is to understand machine learning from first principles. Begin by reading
[project status](docs/PROJECT_STATUS.md), [development roadmap](ROADMAP.md), the
active milestone, and the relevant code and [decisions](docs/decisions/001-browser-first.md).
Resolve discrepancies between documentation and code before building on them.

- Teach prerequisites progressively. Connect equations, worked examples, source, and live results. Label illustrative data and explain failure cases.
- Keep numerical code independent of React. Use explicit operations, pure functions, seeded datasets, and consistent [notation](docs/MATHEMATICAL_NOTATION.md). Avoid generic tensor/model layers until a concrete need arises.
- Use restrained typography, aligned grids, keyboard-accessible controls, and responsive charts with textual or tabular alternatives. Link terms to the glossary; mark planned material as planned.
- Stay within the active milestone. Write English code, content, and documentation. Attribute sources and keep canonical information in one place.
- Treat private OCR data and derived artifacts as restricted. Follow the [Tiny OCR data and privacy plan](docs/experiments/tiny-ocr.md#data-and-privacy); access to Shift Lens data or changes to Shift Lens require separate approval.
- Run `bun run typecheck`, `bun run lint`, `bun run test`, and `bun run build`; exercise affected UI in a browser. Test known values, edge cases, reproducibility, and gradients as applicable. Never hide divergence by clamping calculations.
- Before finishing, reconcile lessons and implementation, update status and milestone progress, document consequential decisions and limitations, and point to the next task. Report only checks actually run.
- Do not publish, push, or discard existing work without approval.

See [vision](docs/PROJECT_VISION.md), [curriculum](docs/CURRICULUM.md), [architecture](docs/ARCHITECTURE.md), [educational standards](docs/EDUCATIONAL_PRINCIPLES.md), and [development workflow](docs/DEVELOPMENT.md).
