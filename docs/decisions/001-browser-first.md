# ADR 001: A single browser application with a pure TypeScript core

**Status:** Accepted during initialization.

**Context:** The first milestone must expose scalar mathematics and support small
interactive experiments without additional infrastructure.

**Decision:** Use strict TypeScript for both computation and UI, with one
Vite/React application, TanStack Router, KaTeX, SVG, Bun and Vitest. Keep numerical
functions independent of React. Use typed lesson components with shared
educational primitives and Vite raw imports of actual source for inspection.

**Alternatives:** MDX offers an author-friendly format but adds a content pipeline
before there is enough prose to justify one. A Python backend would add runtime
and serialization friction; ML libraries hide the operations this milestone
teaches. A monorepo or model abstraction would optimize for unproven reuse.

**Consequences:** One installation and static deployment; computation stays
inspectable and testable. Lessons are authored in TSX, charts target small
datasets, and longer training yields to the browser between batches. Evaluate
workers, content tooling or separate packages when concrete needs arise.
