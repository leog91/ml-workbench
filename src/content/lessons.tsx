import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Chapter, format, Metrics, Source, Term } from '../components/education';
import { MathText } from '../components/math-text';
import { Field, NumberField } from '../components/fields';
import { losses } from '../core/losses';
import { predict } from '../core/regression';
import { covariance, mean, pearson, standardDeviation, variance } from '../core/statistics';
import { makeDataset } from '../datasets/presets';
import type { Dataset } from '../datasets/presets';
import { defaultRun, experiments } from '../experiments/catalog';
import { DatasetControls, DataRows } from '../playgrounds/dataset-controls';
import { RegressionLab } from '../playgrounds/regression-lab';
import { Scatter } from '../visualizations/plots';
import statisticsCode from '../core/statistics.ts?raw';
import regressionCode from '../core/regression.ts?raw';
import lossCode from '../core/losses.ts?raw';
import gradientCode from '../core/gradient-descent.ts?raw';

const leastSquaresReference = 'https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm';
const gradientReference = 'https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent';
const demoData = makeDataset('linear', 42);

export function ModelsLesson() {
  const [weight, setWeight] = useState(1);
  const [bias, setBias] = useState(0);
  const [x, setX] = useState(2);
  const parameters = { weight, bias };
  const prediction = predict(x, parameters);
  return <Chapter index="01 / Foundations" title="What is a model?"
    lead="A model is a simplified representation that maps what you know to something you want to estimate. Start with a function whose behavior fits on one line.">
    <section className="reading">
      <h2>Write the rule, learn the numbers</h2>
      <p>Imagine predicting travel time from distance. You can handcode “use 3 minutes per kilometer, plus 5 minutes.”
        Or you can choose the same mathematical form and use past trips to fit the numbers. You still write the
        training algorithm; the data determines which values it chooses.</p>
      <MathText tex={String.raw`\hat y = wx+b`} block />
      <p>The <Term id="feature">feature</Term> x is distance; the <Term id="label">label</Term> y is the recorded travel time.
        The <Term id="prediction">prediction</Term> ŷ is the model's estimate. w is the <Term id="weight">weight</Term> (change in predicted output
        per unit of input), and b is the bias (prediction at x = 0). At x = 2, w = 3 and b = 5, the prediction is 11 minutes.</p>
    </section>
    <section className="lab">
      <div className="lab-heading"><h2>Manual inference</h2><span className="live-tag">LIVE CALCULATION</span></div>
      <div className="fields">
        <NumberField label="Weight · w" value={weight} onChange={setWeight} min={-1000} max={1000} />
        <NumberField label="Bias · b" value={bias} onChange={setBias} min={-1000} max={1000} />
        <NumberField label="Input · x" value={x} onChange={setX} min={-1000} max={1000} />
      </div>
      <Metrics entries={[['Prediction · ŷ', format(prediction)]]} />
      <Scatter data={demoData} line={parameters} probe={{ x, y: prediction }} />
      <p className="muted">Points are synthetic targets on y = 1.8x + 1. The square is your calculated prediction. Try w = 0, then hold x fixed and move b. Which changes affect every input equally?</p>
    </section>
    <section className="reading">
      <h2>Training and inference</h2>
      <p><Term id="training">Training</Term> chooses <Term id="parameter">parameters</Term> from data. A learning rate is a
        {' '}<Term id="hyperparameter">hyperparameter</Term>: it controls the fitting procedure rather than appearing in the prediction equation.
        {' '}<Term id="inference">Inference</Term> uses the fitted values with an input, even when its label is unknown. A two-parameter
        regression is supervised ML when its parameters are learned from labeled examples.</p>
      <p>Supervised learning uses targets; unsupervised learning looks for structure without provided labels; reinforcement
        learning uses rewards from interaction. AI is a broader umbrella that includes rule-based approaches, while deep
        learning fits multilayer neural networks. Statistics and classical ML share tools such as regression; neural networks
        compose learned transformations, and language models use learned structure to predict tokens. Strong training fit
        alone does not demonstrate <Term id="generalization">generalization</Term>.</p>
    </section>
    <Source file="src/core/regression.ts" code={regressionCode}><p><code>predict</code> evaluates the equation used in the playground. It works independently of how the weight and bias were selected.</p></Source>
    <p className="chapter-next"><Link to="/statistics">Next: Statistics & correlation →</Link></p>
  </Chapter>;
}

export function StatisticsLesson() {
  const [dataset, setDataset] = useState<Dataset>('noisy');
  const [seed, setSeed] = useState(42);
  const [noise, setNoise] = useState(1);
  const [convention, setConvention] = useState<'population' | 'sample'>('population');
  const data = makeDataset(dataset, seed, noise);
  const xs = data.map(({ x }) => x);
  const ys = data.map(({ y }) => y);
  const r = pearson(xs, ys);
  return <Chapter index="02 / Foundations" title="Statistics & correlation"
    lead="Summarize how two variables move together, then look at what the summary leaves out.">
    <section className="reading">
      <h2>Center, spread and joint movement</h2>
      <MathText block tex={String.raw`\bar{x}=\frac{1}{n}\sum_i x_i,\quad \operatorname{Var}(x)=\frac{1}{n}\sum_i(x_i-\bar{x})^2`} />
      <p>n is the number of observations; i indexes one row. The mean is the center of mass. Variance averages squared
        distances from that center; standard deviation takes its square root, restoring the original units. If these
        observations are a sample from a population, using n − 1 instead of n gives the usual unbiased variance estimator
        under independent, identically distributed sampling. It does not make the square root unbiased.</p>
      <MathText block tex={String.raw`\operatorname{Cov}(x,y)=\frac{1}{n}\sum_i(x_i-\bar{x})(y_i-\bar{y}),\quad r=\frac{\operatorname{Cov}(x,y)}{\sigma_x\sigma_y}`} />
      <p><Term id="covariance">Covariance</Term> averages products of paired deviations. σ denotes population standard deviation.
        {' '}<Term id="correlation">Pearson r</Term> divides by both spreads: the unitless result is between −1 and 1 in exact
        arithmetic. Using sample covariance and sample deviations gives the same r because the divisor cancels.</p>
      <p><strong>Worked example:</strong> x = [1, 2, 3], y = [2, 4, 6]. The centered x values are [−1, 0, 1]; x variance
        is 2/3 (population) or 1 (sample). Population covariance is 4/3, and dividing by the product of the standard
        deviations gives r = +1.</p>
    </section>
    <section className="lab">
      <div className="lab-heading"><h2>Association explorer</h2><span className="live-tag">LIVE CALCULATION</span></div>
      <DatasetControls {...{ dataset, seed, noise }} onDataset={setDataset} onSeed={setSeed} onNoise={setNoise} />
      <div className="fields">
        <Field label="Variance and covariance divisor"><select value={convention}
          onChange={(event) => setConvention(event.currentTarget.value === 'sample' ? 'sample' : 'population')}>
          <option value="population">Population · n</option><option value="sample">Sample · n − 1</option>
        </select></Field>
      </div>
      <Metrics entries={[
        ['Pearson r', format(r)], ['Covariance', format(covariance(xs, ys, convention))],
        ['Mean x', format(mean(xs))], ['Mean y', format(mean(ys))],
        ['Variance x', format(variance(xs, convention))], ['Variance y', format(variance(ys, convention))],
        ['Std. dev. x', format(standardDeviation(xs, convention))], ['Std. dev. y', format(standardDeviation(ys, convention))],
      ]} />
      {r === null && <p className="notice" role="status">Pearson r is undefined: a variable has zero spread, so its standard deviation cannot be used as a divisor.</p>}
      <Scatter data={data} />
      <DataRows data={data} />
    </section>
    <section className="reading">
      <h2>Association has limits</h2>
      <p>Compare the positive and negative trends, then increase noise. Try the quadratic preset: points at ±x have the
        same y, so their covariance contributions cancel even though y depends entirely on x. Zero linear correlation
        does not imply independence. Compare Perfect line with Line with an outlier to see how one observation affects r.</p>
      <p>In the weak-trend preset, opposite inputs share the same seeded jitter. The jitter adds spread without adding
        linear covariance. Reduce its amplitude to reveal the shallow underlying line.</p>
      <p>Correlation is symmetric and does not establish causation; shared causes or sampling effects can create association.
        Regression instead assigns roles to x and y to estimate an outcome. Neither a correlation coefficient nor a fitted
        line establishes a mechanism. See <a href="https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q.htm">NIST’s guide to scatterplots</a>.</p>
    </section>
    <Source file="src/core/statistics.ts" code={statisticsCode}><p>The first pass computes the means; a second pass centers the observations. Constant features make r undefined rather than zero.</p></Source>
    <p className="chapter-next"><Link to="/regression">Next: Linear regression →</Link></p>
  </Chapter>;
}

export function RegressionLesson() {
  return <Chapter index="03 / Classical machine learning" title="Linear regression"
    lead="Fit a straight line to paired observations. Compare choosing its parameters by hand, solving for them directly, and learning them one update at a time.">
    <section className="reading">
      <h2>From predictions to a fitting criterion</h2>
      <MathText block tex={String.raw`\hat y_i=wx_i+b,\qquad e_i=\hat y_i-y_i,\qquad L=\frac{1}{n}\sum_i e_i^2`} />
      <p>For each of n observations, the weight w multiplies feature x and the bias b shifts the result. e is the signed
        {' '}<Term id="residual">residual</Term>; zero means the prediction meets the target. For example, w = 2, b = 1 and
        x = 3 predict 7. If y = 6, the residual is +1. A small <Term id="mse">MSE</Term> means small squared residuals on average.</p>
    </section>
    <RegressionLab />
    <section className="reading">
      <h2>Three ways to choose parameters</h2>
      <p>Manual selection lets you see what each parameter changes. <Term id="ols">Ordinary least squares</Term> directly
        computes the minimum using the training data's joint and individual spread:</p>
      <MathText block tex={String.raw`w^*=\frac{\operatorname{Cov}(x,y)}{\operatorname{Var}(x)},\qquad b^*=\bar y-w^*\bar x`} />
      <p>The star denotes a minimizing value. Setting the bias derivative to zero makes the fitted line pass through
        (x̄, ȳ); substituting that bias in the weight derivative gives the covariance-to-variance ratio.
        If all x values are identical, the slope is not identifiable. Gradient descent instead makes repeated local
        updates to both parameters and can be adapted to many objectives without an analytical solution.</p>
      <p>Try a quadratic or an outlier preset and compare training MSE to the residual pattern. A line cannot represent
        arbitrary curvature, squared loss is sensitive to outliers, and extrapolation and held-out accuracy require
        separate evaluation. See the <a href={leastSquaresReference}>NIST least-squares handbook</a>.</p>
    </section>
    <Source file="src/core/regression.ts" code={regressionCode}><p><code>evaluate</code> builds the same prediction and residual rows that drive the displayed loss and step inspector. <code>ordinaryLeastSquares</code> uses centered statistics.</p></Source>
    <p className="chapter-next"><Link to="/loss">Next: Loss functions →</Link></p>
  </Chapter>;
}

export function LossLesson() {
  const [outlier, setOutlier] = useState(3);
  const residuals = [0, -1, 2, outlier];
  const values = losses(residuals);
  return <Chapter index="04 / Classical machine learning" title="Loss functions"
    lead="A residual is one mistake. A loss combines many mistakes into a number the optimizer can compare across parameter settings.">
    <section className="reading">
      <h2>Three summaries, two distinct objectives</h2>
      <MathText block tex={String.raw`\mathrm{MSE}=\frac{1}{n}\sum_i e_i^2,\quad \mathrm{MAE}=\frac{1}{n}\sum_i |e_i|,\quad \mathrm{RMSE}=\sqrt{\mathrm{MSE}}`} />
      <p>e is prediction minus observed target, and n is the number of residuals. Absolute values and squares both
        prevent positive and negative errors from canceling. With residuals −1 and +3, MAE is 2, MSE is 5, and
        RMSE is √5 ≈ 2.236. MSE is in squared target units; MAE and RMSE are in target units.</p>
    </section>
    <section className="lab">
      <div className="lab-heading"><h2>Change one mistake</h2><span className="live-tag">LIVE CALCULATION</span></div>
      <NumberField label="Fourth residual" value={outlier} min={-30} max={30} onChange={setOutlier} />
      <Metrics entries={[['MAE', format(values.mae)], ['MSE', format(values.mse)], ['RMSE', format(values.rmse)]]} />
      <p>Bars show each residual's share of the total absolute or squared error on a common 0–100% scale.</p>
      <div className="table-scroll"><table className="loss-bars">
        <thead><tr><th scope="col">Residual e</th><th scope="col">Absolute error share</th><th scope="col">Squared error share</th></tr></thead>
        <tbody>{residuals.map((error, index) => <tr key={index}><th scope="row">{format(error)}</th>
          {[Math.abs(error) / residuals.length / values.mae, error ** 2 / residuals.length / values.mse].map((share, column) =>
            <td key={column}><meter min={0} max={1} value={share} aria-label={`${column ? 'Squared' : 'Absolute'} error share for row ${index + 1}`} /> {format(share * 100)}%</td>)}
        </tr>)}</tbody>
      </table></div>
    </section>
    <section className="reading">
      <h2>What changing the objective does</h2>
      <p>Double a large residual and its absolute penalty doubles, while its squared penalty quadruples. Squared error
        can pull a model toward unusual observations. For an intercept-only model, minimizing MSE gives the mean while
        minimizing MAE gives a median. RMSE has the same minimizing parameters as MSE because the square root is
        increasing. This app optimizes MSE only; MAE and RMSE are comparison metrics.</p>
      <p>Try the same magnitude with opposite signs above. Then compare a real fitted model in the <Link to="/experiments">experiment library</Link>
        or read the <a href={leastSquaresReference}>NIST discussion of least-squares limitations</a>.</p>
    </section>
    <Source file="src/core/losses.ts" code={lossCode}><p>All three metrics use exactly the same residuals. There is no one-half factor in the MSE.</p></Source>
    <p className="chapter-next"><Link to="/gradient">Next: Gradient descent →</Link></p>
  </Chapter>;
}

export function GradientLesson() {
  return <Chapter index="05 / Classical machine learning" title="Gradient descent"
    lead="Follow one full-batch update. Calculate the direction in which the loss increases fastest, then take a step in the opposite direction.">
    <section className="reading">
      <h2>Read the local slope</h2>
      <p>A derivative is a local rate of change. A partial derivative varies one parameter while holding the other
        fixed. A <Term id="gradient">gradient</Term> gathers those partial derivatives into a vector. To differentiate
        squared error, the chain rule multiplies 2e by x for the weight and by 1 for the bias.</p>
      <MathText block tex={String.raw`\frac{\partial L}{\partial w}=\frac{2}{n}\sum_i e_i x_i,\qquad \frac{\partial L}{\partial b}=\frac{2}{n}\sum_i e_i`} />
      <MathText block tex={String.raw`(w,b)_{\mathrm{next}}=(w,b)-\eta\nabla L`} />
      <p>L is MSE, ∇L is its gradient, and η is the positive learning rate. For one illustrative row x = 2, y = 4,
        starting at (0, 0) gives e = −4 and MSE = 16. The gradient is (−16, −8); η = 0.1 gives (1.6, 0.8), which
        predicts 4 and gives loss 0 on that row. Many pairs fit one row; that example has no unique line.</p>
    </section>
    <RegressionLab inspect initial={{ ...defaultRun, dataset: 'linear', iterations: 50 }} />
    <section className="reading">
      <h2>Why steps succeed or fail</h2>
      <p>The gradient points uphill, so subtracting it reduces the loss for a sufficiently small step away from a
        stationary point. Large steps can overshoot and increase loss; tiny steps may make almost no progress.
        Changing units changes the objective's curvature in parameter coordinates. Try the scaled preset at the same
        rate, then reduce the rate and compare.</p>
      <p>A step is one parameter update; an <Term id="epoch">epoch</Term> is one pass through the training dataset.
        They coincide here because every step uses the full dataset. Mini-batch training can take several steps per
        epoch. Neural networks reuse the same update idea, with the chain rule propagated through many more operations.
        See <a href={gradientReference}>Google's crash course on gradient descent</a>.</p>
    </section>
    <Source file="src/core/gradient-descent.ts" code={gradientCode}><p><code>mseGradient</code> averages the row contributions; <code>gradientStep</code> computes both updates before evaluating the new parameters.</p></Source>
    <p className="chapter-next"><Link to="/experiments">Next: Reproducible experiments →</Link></p>
  </Chapter>;
}

export function ExperimentsLesson() {
  const [index, setIndex] = useState(0);
  const [replay, setReplay] = useState(0);
  const experiment = experiments[index];
  const config = { ...defaultRun, ...experiment.config };
  return <Chapter index="06 / Laboratory" title="Reproducible experiments"
    lead="Start with a fixed configuration, make a prediction about what will happen, and compare it with your own run.">
    <section className="experiment-intro">
      <Field label="Built-in experiment"><select value={index} onChange={(event) => setIndex(Number(event.currentTarget.value))}>
        {experiments.map(({ title }, item) => <option key={title} value={item}>{String(item + 1).padStart(2, '0')} · {title}</option>)}
      </select></Field>
      <h2>{experiment.title}</h2>
      <dl className="experiment-notes">
        <div><dt>Hypothesis / expected behavior</dt><dd>{experiment.hypothesis}</dd></div>
        <div><dt>How to test it</dt><dd>{experiment.method}</dd></div>
        <div><dt>Interpretation and limitations</dt><dd>{experiment.interpretation} These are small synthetic training datasets; results do not estimate held-out accuracy.</dd></div>
        <div><dt>Follow-up</dt><dd>{experiment.followUp}</dd></div>
      </dl>
      <p>Presets start at w = 0, b = 0; the configuration below defines the data, rate and budget.
        The workbench displays results from your run.</p>
      <div className="actions"><button onClick={() => setReplay(replay + 1)}>Restore experiment settings</button></div>
    </section>
    <RegressionLab key={`${index}:${replay}`} initial={config} />
  </Chapter>;
}
