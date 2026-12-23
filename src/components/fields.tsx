import { useState } from 'react';
import type { ReactNode } from 'react';

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="field"><span>{label}</span>{children}</label>;
}

export function NumberField({ label, value, onChange, min, max, integer = false, disabled }: {
  label: string; value: number; onChange: (value: number) => void; min?: number; max?: number;
  integer?: boolean; disabled?: boolean;
}) {
  // Keep the text being edited distinct from the last committed computation.
  const [draft, setDraft] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  return <Field label={label}>
    <input type="text" inputMode={integer ? 'numeric' : 'decimal'} disabled={disabled}
      value={draft ?? String(value)} aria-invalid={invalid}
      onChange={(event) => {
        const text = event.currentTarget.value;
        const number = Number(text);
        const valid = text.trim() !== '' && Number.isFinite(number)
          && (!integer || Number.isInteger(number))
          && (min === undefined || number >= min) && (max === undefined || number <= max);
        setDraft(text);
        setInvalid(!valid);
        if (valid) onChange(number);
      }}
      onBlur={() => { setDraft(null); setInvalid(false); }} />
    {invalid && <small role="status">Last valid value kept. Enter {integer ? 'an integer' : 'a finite number'}
      {min !== undefined ? ` ≥ ${min}` : ''}{max !== undefined ? ` and ≤ ${max}` : ''}.</small>}
  </Field>;
}
