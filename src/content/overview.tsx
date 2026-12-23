import { Link } from '@tanstack/react-router';
import { Chapter } from '../components/education';
import { makeDataset } from '../datasets/presets';
import { ordinaryLeastSquares } from '../core/regression';
import { Scatter } from '../visualizations/plots';
import { chapters, phases } from './navigation';

const demo = makeDataset('noisy', 42);
const fit = ordinaryLeastSquares(demo);

export function Overview() {
  return <article>
    <header className="hero">
      <div>
        <p className="eyebrow"><span className="blue-square" /> An interactive textbook & laboratory</p>
        <h1>Machine learning<br />from first principles<span className="hero-dot">.</span></h1>
        <p className="lead">Start with a line. Follow the mathematics from a single prediction to the process that learns its parameters.</p>
        <div className="actions">
          <Link className="button primary" to="/models">Start learning <span aria-hidden="true">↗</span></Link>
          <Link className="button" to="/regression">Open regression lab</Link>
        </div>
      </div>
      <div className="hero-figure">
        <div className="figure-heading"><span>FIG. 01</span><strong>Observations & fitted line</strong></div>
        <Scatter data={demo} reference={fit ?? undefined} />
        <p className="figure-note">Computed using 13 synthetic observations · seed 42</p>
      </div>
    </header>
    <section className="curriculum-list">
      <div className="section-heading"><div><p className="eyebrow">01—06 / Available now</p><h2>Learning sequence</h2></div>
        <Link to="/roadmap">Full roadmap <span aria-hidden="true">↗</span></Link></div>
      <ol className="chapter-list">{chapters.map(({ to, title, number, description }) =>
        <li key={to}><Link to={to}><span className="chapter-number">{number}</span><strong>{title}</strong>
          <span className="description">{description}</span><span className="row-arrow" aria-hidden="true">↗</span></Link></li>)}</ol>
    </section>
    <section className="reading project-note">
      <p className="eyebrow">Working method</p><h2>Understand. Implement. Experiment. Compare.</h2>
      <p>Read the equation, inspect the code that runs it, and change one variable at a time.
        The <Link to="/roadmap">learning roadmap</Link> follows this process from basic statistics to a small transformer language model.</p>
    </section>
  </article>;
}

export function RoadmapPage() {
  return <Chapter index="Reference / Curriculum" title="Learning roadmap"
    lead="From describing a dataset to implementing, training and explaining a small transformer-based language model.">
    <ol className="phase-list">{phases.map(([title, description, state], index) =>
      <li key={title}><span className="chapter-number">{String(index + 1).padStart(2, '0')}</span>
        <div><h2>{title}</h2><p>{description}</p></div><span className="phase-state">{state}</span></li>)}</ol>
    <p className="chapter-next"><Link to="/">Browse available chapters →</Link></p>
  </Chapter>;
}
