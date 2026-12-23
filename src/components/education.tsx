import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';

export function Chapter({ index, title, lead, children }: {
  index: string; title: string; lead: string; children: ReactNode;
}) {
  return <article>
    <header className="page-heading">
      <p className="eyebrow">{index}</p>
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
    </header>
    {children}
  </article>;
}

export function Source({ file, code, children }: { file: string; code: string; children?: ReactNode }) {
  return <details className="disclosure">
    <summary>Inspect implementation <code>{file}</code></summary>
    {children}
    <pre tabIndex={0}><code>{code}</code></pre>
  </details>;
}

export function Term({ id, children }: { id: string; children: ReactNode }) {
  return <Link to="/glossary" hash={id} className="term">{children}</Link>;
}

export function format(value: number | null | undefined): string {
  if (value == null) return 'Undefined';
  if (value === 0) return '0';
  const magnitude = Math.abs(value);
  if (magnitude < 0.001 || magnitude >= 10000) return value.toExponential(3);
  return Number(value.toPrecision(5)).toString();
}

export function Metrics({ entries }: { entries: [string, string | number][] }) {
  return <dl className="metrics">{entries.map(([label, value]) => <div key={label}>
    <dt>{label}</dt><dd>{value}</dd>
  </div>)}</dl>;
}
