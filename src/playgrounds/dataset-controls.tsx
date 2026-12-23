import { useState } from 'react';
import { Field, NumberField } from '../components/fields';
import { datasetLabels, parseDataset } from '../datasets/presets';
import type { Dataset } from '../datasets/presets';
import type { Observation } from '../core/regression';

export function DatasetControls({ dataset, seed, noise, onDataset, onSeed, onNoise, disabled }: {
  dataset: Dataset; seed: number; noise: number; disabled?: boolean;
  onDataset: (dataset: Dataset) => void; onSeed: (seed: number) => void; onNoise: (noise: number) => void;
}) {
  const noisy = dataset === 'noisy' || dataset === 'negative' || dataset === 'weak';
  return <div className="fields">
    <Field label="Dataset preset"><select value={dataset} disabled={disabled}
      onChange={(event) => onDataset(event.currentTarget.value as Dataset)}>
      {Object.entries(datasetLabels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
    </select></Field>
    <NumberField label="Seed" value={seed} min={0} max={0xffff_ffff} integer onChange={onSeed} disabled={disabled || !noisy} />
    <NumberField label="Noise amplitude" value={noise} min={0} max={10} onChange={onNoise} disabled={disabled || !noisy} />
  </div>;
}

export function DataRows({ data }: { data: readonly Observation[] }) {
  return <details className="disclosure">
    <summary>Inspect paired observations · {data.length} rows</summary>
    <div className="table-scroll"><table>
      <thead><tr><th scope="col">Row</th><th scope="col">Feature x</th><th scope="col">Target y</th></tr></thead>
      <tbody>{data.map(({ x, y }, index) => <tr key={index}><th scope="row">{index + 1}</th><td>{x}</td><td>{y}</td></tr>)}</tbody>
    </table></div>
  </details>;
}

export function DatasetEditor({ data, onApply, disabled }: {
  data: readonly Observation[]; onApply: (data: Observation[]) => void; disabled: boolean;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState('');
  const text = draft ?? data.map(({ x, y }) => `${x}, ${y}`).join('\n');
  return <details className="disclosure">
    <summary>Edit dataset</summary>
    <p>One <code>x, y</code> pair per line, no header. Applying new data starts a fresh run.</p>
    <Field label="Training data rows"><textarea rows={7} value={text} disabled={disabled}
      onChange={(event) => { setDraft(event.currentTarget.value); setError(''); }} /></Field>
    <div className="actions">
      <button disabled={disabled} onClick={() => {
        try {
          onApply(parseDataset(text));
          setDraft(null);
          setError('');
        } catch (problem) {
          if (!(problem instanceof RangeError)) throw problem;
          setError(problem.message);
        }
      }}>Apply dataset</button>
      <button disabled={disabled || draft === null} onClick={() => { setDraft(null); setError(''); }}>Discard edits</button>
    </div>
    {error && <p role="alert" className="notice">{error}</p>}
  </details>;
}
