import katex from 'katex';
import 'katex/dist/katex.min.css';

/** Render trusted, static lesson formulas with HTML and accessible MathML. */
export function MathText({ tex, block = false }: { tex: string; block?: boolean }) {
  const html = katex.renderToString(tex, { displayMode: block, output: 'htmlAndMathml' });
  if (block) return <div className="formula" dangerouslySetInnerHTML={{ __html: html }} />;
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
