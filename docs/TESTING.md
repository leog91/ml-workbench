# Testing

Run `bun run typecheck`, `bun run lint`, `bun run test`, `bun run test:ui`
and `bun run build`. Install Chromium once with
`bunx playwright install chromium --only-shell` (on Linux, Playwright can also
install required system packages with `--with-deps`).

- **Vitest:** known statistics and losses, population/sample conventions,
  correlation signs and undefined cases, negative/invalid inputs and overflow,
  deterministic generation and replay, analytical gradients, parameter changes,
  convergence and agreement with least squares.
- **Gradient checking:** perturb one parameter at a time by \(\pm10^{-5}\),
  compute the central difference of MSE, and compare it with the analytical
  derivative at non-optimal parameters.
- **Floating point:** use exact equality for exact representations, deterministic
  replay and categorical states. Use numerical tolerances for arithmetic
  results (typically around \(10^{-8}\) for convergence or finite differences;
  tighter for small worked examples). Do not increase tolerances to excuse
  a different loss definition.
- **Playwright:** Chromium exercises navigation, KaTeX and glossary focus,
  mobile statistics, editing data, training controls, step inspection,
  overflow recovery and experiment replay. Tests use an isolated Vite server
  on port 4173. Inspect changes visually as well; tests do not certify every
  viewport, browser or assistive technology combination.

Future tests should cover forward/backward paths, gradient checks,
dimensions and shapes, reproducibility, training behavior and serialization
when introduced.
