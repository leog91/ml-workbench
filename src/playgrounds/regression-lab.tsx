import { useEffect, useMemo, useState } from 'react';
import { format, Metrics } from '../components/education';
import { NumberField } from '../components/fields';
import { evaluate, ordinaryLeastSquares, predict } from '../core/regression';
import type { Observation, Parameters } from '../core/regression';
import { gradientStep } from '../core/gradient-descent';
import { pearson } from '../core/statistics';
import { makeDataset } from '../datasets/presets';
import { defaultRun } from '../experiments/catalog';
import type { RunConfig } from '../experiments/catalog';
import { advanceTraining, startTraining } from '../experiments/training';
import { Landscape, LossHistory, Scatter } from '../visualizations/plots';
import { DataRows, DatasetControls, DatasetEditor } from './dataset-controls';

export function StepTrace({ trace, step, preview }: {
  trace: ReturnType<typeof gradientStep>; step: number; preview: boolean;
}) {
  const { current, learningRate, before, gradient, next, after } = trace;
  return <section className="work-section">
    <p className="eyebrow">{preview ? 'Calculated preview · not yet applied' : 'Last completed update'} · {step}</p>
    <h3>One complete training step</h3>
    <p>Start with w = {format(current.weight)}, b = {format(current.bias)}.
      For each observation, predict, subtract the observed target, and square that result. The table shows both forward passes.</p>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Training step calculations">
      <table>
        <thead><tr><th scope="col">x</th><th scope="col">y</th><th scope="col">Before ŷ</th><th scope="col">Residual e</th>
          <th scope="col">e²</th><th scope="col">2ex / n</th><th scope="col">2e / n</th><th scope="col">After ŷ</th><th scope="col">After e²</th></tr></thead>
        <tbody>{before.rows.map((row, index) => <tr key={index}>
          {[row.x, row.y, row.prediction, row.residual, row.residual ** 2,
            (row.residual * row.x / before.rows.length) * 2, row.residual / before.rows.length * 2,
            after.rows[index].prediction, after.rows[index].residual ** 2].map((value, column) =>
            <td key={column}>{format(value)}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <ol className="step-explanation">
      <li><strong>Aggregate:</strong> average the before e² column. MSE = {format(before.mse)}.</li>
      <li><strong>Differentiate:</strong> sum the weight and bias contribution columns. ∂L/∂w = {format(gradient.weight)}, ∂L/∂b = {format(gradient.bias)}.</li>
      <li><strong>Update:</strong> w ← {format(current.weight)} − {format(learningRate)} × ({format(gradient.weight)}) = {format(next.weight)};
        b ← {format(current.bias)} − {format(learningRate)} × ({format(gradient.bias)}) = {format(next.bias)}.</li>
      <li><strong>Evaluate again:</strong> average the after e² column. New MSE = {format(after.mse)}.</li>
    </ol>
    <p className="muted">Values are rounded for display. Both updates use the same starting parameters.</p>
  </section>;
}

export function RegressionLab({ initial = defaultRun, inspect = false }: { initial?: RunConfig; inspect?: boolean }) {
  const [config, setConfig] = useState(initial);
  const [data, setData] = useState(() => makeDataset(initial.dataset, initial.seed, initial.noise));
  const [custom, setCustom] = useState(false);
  const [run, setRun] = useState(() => startTraining(data));
  const [running, setRunning] = useState(false);
  const [referenceVisible, setReferenceVisible] = useState(true);
  const [residuals, setResiduals] = useState(true);
  const [probeX, setProbeX] = useState(1);
  const [manualError, setManualError] = useState('');
  const [editorVersion, setEditorVersion] = useState(0);
  const iteration = run.history.length - 1;
  const remaining = Math.max(0, config.iterations - iteration);
  const reference = useMemo(() => ordinaryLeastSquares(data), [data]);
  const referenceMse = useMemo(() => reference && evaluate(data, reference).mse, [data, reference]);
  const correlation = useMemo(() => pearson(data.map(({ x }) => x), data.map(({ y }) => y)), [data]);

  useEffect(() => {
    if (!running || !remaining || run.error) return;
    // At most eight updates per tick, leaving time for painting and input.
    const timer = window.setTimeout(() => {
      const count = Math.min(8, remaining);
      const next = advanceTraining(data, run, config.rate, count);
      setRun(next);
      if (next.error || count === remaining) setRunning(false);
    }, 30);
    return () => window.clearTimeout(timer);
  }, [config.rate, data, remaining, run, running]);

  function reset(nextData = data, parameters?: Parameters) {
    setRun(startTraining(nextData, parameters));
    setRunning(false);
    setManualError('');
  }

  function loadPreset(settings: Partial<RunConfig>) {
    const next = { ...config, ...settings };
    const nextData = makeDataset(next.dataset, next.seed, next.noise);
    setConfig(next);
    setData(nextData);
    setCustom(false);
    setEditorVersion((version) => version + 1);
    reset(nextData);
  }

  function editParameters(parameters: Parameters) {
    try { reset(data, parameters); }
    catch (error) {
      if (!(error instanceof RangeError)) throw error;
      setManualError(`Parameter change not applied: ${error.message}`);
    }
  }

  let probe: Observation | undefined;
  try { probe = { x: probeX, y: predict(probeX, run.parameters) }; }
  catch (error) { if (!(error instanceof RangeError)) throw error; }
  const { mse, mae, rmse, rows } = run.evaluation;
  const startMse = run.history[0].mse;
  const growth = startMse === 0 ? mse > 0 : mse / startMse > 1.01;
  let trace = run.trace;
  if (inspect && !trace && !run.error) {
    try { trace = gradientStep(data, run.parameters, config.rate); }
    catch (error) { if (!(error instanceof RangeError)) throw error; }
  }

  return <div className="lab">
    <div className="lab-heading"><h2>{inspect ? 'Step inspector' : 'Regression workbench'}</h2><span className="live-tag">LIVE CALCULATION</span></div>
    <DatasetControls {...config} onDataset={(dataset) => loadPreset({ dataset })}
      onSeed={(seed) => loadPreset({ seed })} onNoise={(noise) => loadPreset({ noise })} disabled={running} />
    {custom && <p className="notice">Custom data active. Changing the preset settings replaces the edited data.</p>}
    <DatasetEditor key={editorVersion} data={data} disabled={running} onApply={(nextData) => {
      setData(nextData);
      setCustom(true);
      reset(nextData);
    }} />
    {custom && <button className="restore" disabled={running} onClick={() => loadPreset({})}>Restore preset data</button>}
    <div className="work-section">
      <div className="fields">
        <NumberField label="Weight · w" value={run.parameters.weight} disabled={running}
          onChange={(weight) => editParameters({ ...run.parameters, weight })} />
        <NumberField label="Bias · b" value={run.parameters.bias} disabled={running}
          onChange={(bias) => editParameters({ ...run.parameters, bias })} />
        <NumberField label="Learning rate · η" value={config.rate} min={Number.MIN_VALUE} disabled={running}
          onChange={(rate) => { setConfig({ ...config, rate }); setRun({ ...run, error: '' }); }} />
        <NumberField label="Iteration budget" value={config.iterations} min={1} max={2000} integer disabled={running}
          onChange={(iterations) => setConfig({ ...config, iterations })} />
      </div>
      {manualError && <p className="notice" role="alert">{manualError}</p>}
      <p className="muted">Editing w or b starts a new loss history. The budget counts updates from that starting point.</p>
      <div className="actions">
        <button className="primary" disabled={!running && (!remaining || Boolean(run.error))}
          onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Run training'}</button>
        <button disabled={running || !remaining || Boolean(run.error)}
          onClick={() => setRun(advanceTraining(data, run, config.rate, 1))}>Single step</button>
        <button onClick={() => reset()}>Reset model</button>
        <span className="run-status" role="status">{run.error ? 'Stopped' : running ? 'Training' : remaining ? 'Paused' : 'Budget reached'} · {iteration}/{config.iterations}</span>
      </div>
      {run.error && <p className="notice" role="alert">Training stopped: {run.error} The attempted update exceeded the numerical range.
        The last finite state is shown. Reduce the learning rate or reset the model.</p>}
      {!run.error && growth && <p className="notice">Loss is above its starting value. Watch for repeated overshooting; try a smaller learning rate or rescale x.</p>}
    </div>
    <Metrics entries={[
      ['Iteration', iteration], ['MSE', format(mse)], ['MAE', format(mae)], ['RMSE', format(rmse)],
      ['Pearson r', format(correlation)],
    ]} />
    {reference && referenceVisible
      ? <p className="reference-readout">Least squares · w = {format(reference.weight)} · b = {format(reference.bias)} · MSE = {format(referenceMse)}</p>
      : !reference && <p className="notice">No unique least-squares line: all x values are equal, so many weight/bias combinations give the same training predictions.</p>}
    {inspect && (trace
      ? <StepTrace trace={trace} step={run.trace ? iteration : iteration + 1} preview={!run.trace} />
      : <p className="notice">A complete step is unavailable at these settings. Try a smaller learning rate or reset.</p>)}
    <div className="work-section">
      <h3>Fit and residuals</h3>
      <div className="plot-controls">
        <label><input type="checkbox" checked={residuals} onChange={(event) => setResiduals(event.currentTarget.checked)} /> Show residuals</label>
        <label><input type="checkbox" checked={referenceVisible} disabled={!reference}
          onChange={(event) => setReferenceVisible(event.currentTarget.checked)} /> Show least-squares reference</label>
      </div>
      <Scatter data={data} line={run.parameters} reference={referenceVisible ? reference ?? undefined : undefined} probe={probe} residuals={residuals} />
      <div className="probe-fields">
        <NumberField label="Prediction input · x" value={probeX} min={-1e6} max={1e6} onChange={setProbeX} />
        <p>Predicted ŷ = <strong>{probe ? format(probe.y) : 'Outside numerical range'}</strong></p>
      </div>
      <DataRows data={data} />
      <details className="disclosure">
        <summary>Inspect current residuals and loss contributions</summary>
        <div className="table-scroll" role="region" aria-label="Current residuals and loss contributions" tabIndex={0}>
          <table><thead><tr><th scope="col">x</th><th scope="col">y</th><th scope="col">ŷ</th><th scope="col">e</th>
            <th scope="col">Share of MSE</th><th scope="col">Share of MAE</th></tr></thead>
            <tbody>{rows.map(({ x, y, prediction, residual }, index) => <tr key={index}>
              {[x, y, prediction, residual].map((value, column) => <td key={column}>{format(value)}</td>)}
              <td>{mse ? `${format(residual ** 2 / rows.length / mse * 100)}%` : '—'}</td>
              <td>{mae ? `${format(Math.abs(residual) / rows.length / mae * 100)}%` : '—'}</td>
            </tr>)}</tbody></table>
        </div>
        <p className="muted">A zero total has no per-row percentage share.</p>
      </details>
    </div>
    <div className="work-section">
      <h3>Convergence history</h3>
      <LossHistory history={run.history} />
      {inspect && <details className="disclosure">
        <summary>Explore the loss landscape and update trajectory</summary>
        <Landscape data={data} history={run.history} reference={reference} />
      </details>}
    </div>
  </div>;
}
