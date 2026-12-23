import type { ReactNode } from 'react';
import { format } from '../components/education';
import { evaluate, predict } from '../core/regression';
import type { Observation, Parameters } from '../core/regression';

type Domain = [number, number];
const left = 76;
const right = 602;
const top = 14;
const bottom = 244;

function extent(values: readonly number[]): Domain {
  let low = Infinity;
  let high = -Infinity;
  for (const value of values) {
    low = Math.min(low, value);
    high = Math.max(high, value);
  }
  const pad = low === high ? Math.max(Math.abs(low) / 10, 0.5) : (high / 2 - low / 2) * 0.14;
  return [Math.max(-Number.MAX_VALUE, low - pad), Math.min(Number.MAX_VALUE, high + pad)];
}

function position(value: number, [low, high]: Domain) {
  return (value / 2 - low / 2) / (high / 2 - low / 2);
}

function Plot({ title, xLabel, yLabel, xDomain, yDomain, children, caption }: {
  title: string; xLabel: string; yLabel: string; xDomain: Domain; yDomain: Domain;
  children: (x: (value: number) => number, y: (value: number) => number) => ReactNode;
  caption?: ReactNode;
}) {
  const x = (value: number) => left + position(value, xDomain) * (right - left);
  const y = (value: number) => bottom - position(value, yDomain) * (bottom - top);
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  return <figure className="plot">
    <svg viewBox="0 0 640 290" role="img" aria-label={`${title}. Horizontal axis: ${xLabel}. Vertical axis: ${yLabel}.`}>
      {ticks.map((fraction) => {
        const xPosition = left + fraction * (right - left);
        const yPosition = bottom - fraction * (bottom - top);
        return <g key={fraction} className="grid-lines">
          <path d={`M${xPosition},${top}V${bottom} M${left},${yPosition}H${right}`} />
          <text x={xPosition} y={bottom + 19} textAnchor="middle">{format(xDomain[0] * (1 - fraction) + xDomain[1] * fraction)}</text>
          <text x={left - 8} y={yPosition + 4} textAnchor="end">{format(yDomain[0] * (1 - fraction) + yDomain[1] * fraction)}</text>
        </g>;
      })}
      <path className="axes" d={`M${left},${top}V${bottom}H${right}`} />
      {children(x, y)}
      <text className="axis-label" x={(left + right) / 2} y={285} textAnchor="middle">{xLabel}</text>
      <text className="axis-label" transform="translate(12 130) rotate(-90)" textAnchor="middle">{yLabel}</text>
    </svg>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

export function Scatter({ data, line, reference, probe, residuals = false }: {
  data: readonly Observation[]; line?: Parameters; reference?: Parameters; probe?: Observation; residuals?: boolean;
}) {
  const xDomain = extent([...data.map(({ x }) => x), ...(probe ? [probe.x] : [])]);
  // At extreme weights the padded bounds may overflow although all observed
  // predictions still fit. Draw between the observed/probed endpoints instead.
  const lineXs = [...data.map(({ x }) => x), ...(probe ? [probe.x] : [])];
  let ends = [Math.min(...lineXs), Math.max(...lineXs)];
  if (ends[0] === ends[1]) ends = xDomain;
  const segment = (parameters?: Parameters) => {
    if (!parameters) return [];
    try { return ends.map((x) => ({ x, y: predict(x, parameters) })); }
    catch { return []; }
  };
  const current = segment(line);
  const comparison = segment(reference);
  const yDomain = extent([...data, ...current, ...comparison, ...(probe ? [probe] : [])].map(({ y }) => y));
  return <Plot title="Observed and predicted values" xLabel="Input feature · x" yLabel="Target · y"
    xDomain={xDomain} yDomain={yDomain}
    caption={<><span className="legend observed">Observations</span>
      {line && <span className="legend current">Current model</span>}
      {reference && <span className="legend reference">Least-squares line</span>}
      {line && residuals && <span className="legend residual">Residuals</span>}
      {probe && <span className="legend probe">Prediction probe</span>}</>}>
    {(x, y) => <>
      {line && residuals && current.length > 0 && data.map((point, index) =>
        <line key={index} className="residual-line" x1={x(point.x)} x2={x(point.x)}
          y1={y(point.y)} y2={y(predict(point.x, line))} />)}
      {[comparison, current].map((points, index) => points.length === 2 &&
        <polyline key={index} className={index ? 'signal' : 'comparison'}
          points={points.map((point) => `${x(point.x)},${y(point.y)}`).join(' ')} />)}
      {data.map((point, index) => <circle key={index} className="observation"
        cx={x(point.x)} cy={y(point.y)} r="4.3"><title>{`x = ${format(point.x)}, y = ${format(point.y)}`}</title></circle>)}
      {probe && <rect className="probe-mark" x={x(probe.x) - 5} y={y(probe.y) - 5} width="10" height="10" />}
    </>}
  </Plot>;
}

export type HistoryPoint = { parameters: Parameters; mse: number };

export function LossHistory({ history }: { history: readonly HistoryPoint[] }) {
  const last = history.length - 1;
  const maximum = Math.max(...history.map(({ mse }) => mse));
  return <Plot title="Training loss over time" xLabel="Completed update" yLabel="Training MSE"
    xDomain={[0, Math.max(1, last)]} yDomain={[0, maximum === 0 ? 1 : Math.max(Number.MIN_VALUE * 16, maximum)]}
    caption={<>Start: {format(history[0].mse)} · Update {last}: {format(history[last].mse)}</>}>
    {(x, y) => <>
      <polyline className="signal" points={history.map(({ mse }, index) => `${x(index)},${y(mse)}`).join(' ')} />
      <circle className="probe-mark" cx={x(last)} cy={y(history[last].mse)} r="5" />
    </>}
  </Plot>;
}

export function Landscape({ data, history, reference }: {
  data: readonly Observation[]; history: readonly HistoryPoint[]; reference: Parameters | null;
}) {
  const parameters = [...history.map((point) => point.parameters), ...(reference ? [reference] : [])];
  const xDomain = extent(parameters.map(({ weight }) => weight));
  const yDomain = extent(parameters.map(({ bias }) => bias));
  const resolution = 26;
  const interpolate = ([low, high]: Domain, fraction: number) => low * (1 - fraction) + high * fraction;
  const cells = Array.from({ length: resolution ** 2 }, (_, index) => {
    const column = index % resolution;
    const row = Math.floor(index / resolution);
    let mse: number | null;
    try {
      mse = evaluate(data, {
        weight: interpolate(xDomain, (column + 0.5) / resolution),
        bias: interpolate(yDomain, (row + 0.5) / resolution),
      }).mse;
    } catch { mse = null; }
    return { column, row, mse };
  });
  const logMax = cells.reduce((max, cell) => Math.max(max, Math.log1p(cell.mse ?? 0)), 0);
  return <Plot title="Sampled loss landscape and parameter trajectory" xLabel="Weight · w" yLabel="Bias · b"
    xDomain={xDomain} yDomain={yDomain}
    caption="Cells sample log(1 + training MSE) at their centers; darker means higher, gray means overflow. The line follows the actual updates in order; the square marks the last state. Each view rescales to the path.">
    {(x, y) => <>
      {cells.map(({ column, row, mse }, index) => <rect key={index}
        x={left + column * (right - left) / resolution}
        y={bottom - (row + 1) * (bottom - top) / resolution}
        width={(right - left) / resolution + 0.2} height={(bottom - top) / resolution + 0.2}
        fill={mse === null ? '#a4a4a4' : '#234fce'}
        opacity={mse === null ? 0.9 : 0.08 + 0.62 * Math.log1p(mse) / (logMax || 1)} />)}
      <polyline className="trajectory" points={history.map(({ parameters }) => `${x(parameters.weight)},${y(parameters.bias)}`).join(' ')} />
      <rect className="probe-mark" width="9" height="9"
        x={x(parameters[history.length - 1].weight) - 4.5} y={y(parameters[history.length - 1].bias) - 4.5} />
    </>}
  </Plot>;
}
