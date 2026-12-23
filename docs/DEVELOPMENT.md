# Development workflow

Use the [README commands](../README.md#run-locally). Keep `bun.lock` in sync when
changing dependencies and verify with `bun install --frozen-lockfile` on a clean
installation. `bun run dev` serves source; `bun run preview` serves `dist/` after a
build. Prefer small increments that can be checked through normal UI entry points.

1. Read [AGENTS.md](../AGENTS.md), [status](PROJECT_STATUS.md), the [roadmap](../ROADMAP.md),
   the active milestone and relevant decisions. Inspect corresponding source.
2. Implement core behavior with explicit terminology and immutable inputs. Add
   numerical or interaction tests for behavior that could regress.
3. Keep the lesson formula, implementation, current calculations and chart
   consistent. Run the [validation commands](TESTING.md) and inspect the UI.
4. Update the canonical document for each affected area. Record major decisions,
   verified outcomes and limitations; update the status and milestone.

## Extending the workbench

- **Lesson:** add a route under the shell in `src/main.tsx`, add the chapter
  to `src/content/navigation.ts`, use `Chapter`, `MathText`, `Term`, and `Source`,
  and teach prerequisites, mathematics, a worked example, an experiment and
  limitations. Add verified references and check keyboard and mobile behavior.
- **Model:** implement a pure module under `src/core/`, define input and output
  shapes and numerical edge cases, and test known outputs and relevant invariants.
  Add a playground only after the model is independently usable.
- **Experiment:** define initial configuration and instructions in
  `src/experiments/catalog.ts`. Record the hypothesis, method, results and
  limitations for significant runs in `docs/experiments/`.

Use English throughout. Keep attribution and dependency notices intact. Document
project changes in `CHANGELOG.md` at the level readers need. Publishing, pushing
and license selection require the repository owner’s approval.
