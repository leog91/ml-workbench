import { expect, test } from '@playwright/test';

test('navigates from the overview to rendered math and a focused glossary definition', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Start learning' }).click();
  await expect(page.getByRole('heading', { name: 'What is a model?' })).toBeVisible();
  await expect(page.locator('.katex math')).toHaveCount(1);
  await page.getByRole('link', { name: 'feature', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Glossary' })).toBeVisible();
  await expect(page.locator('#feature')).toBeFocused();
});

test('computes statistics and handles zero variance on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/');
  await page.getByText('Curriculum navigation').click();
  await page.getByRole('link', { name: '02 Statistics & correlation', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Statistics & correlation' })).toBeVisible();
  await page.getByLabel('Dataset preset').selectOption('negative');
  const pearson = page.locator('.metrics div').filter({ hasText: 'Pearson r' }).locator('dd');
  await expect(pearson).toHaveText(/^-/);
  await page.getByLabel('Dataset preset').selectOption('constant');
  await expect(pearson).toHaveText('Undefined');
  await expect(page.getByText('a variable has zero spread', { exact: false })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('uses edited data for manual predictions and the complete gradient step', async ({ page }) => {
  await page.goto('/#/gradient');
  await page.getByText('Edit dataset', { exact: true }).click();
  await page.getByLabel('Training data rows').fill('1,\n2,5');
  await page.getByRole('button', { name: 'Apply dataset' }).click();
  await expect(page.getByRole('alert')).toContainText('Row 1');
  await page.getByLabel('Training data rows').fill('1,3\n2,5');
  await page.getByRole('button', { name: 'Apply dataset' }).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  await expect(page.getByText('Calculated preview · not yet applied', { exact: false })).toBeVisible();
  const mse = page.locator('.metrics dt').getByText('MSE', { exact: true });
  await expect(mse.locator('..').locator('dd')).toHaveText('17');
  await page.getByRole('button', { name: 'Single step' }).click();
  await expect(page.getByText('Last completed update', { exact: false })).toBeVisible();
  await expect(mse.locator('..').locator('dd')).toHaveText('1.685');
  await expect(page.getByRole('region', { name: 'Training step calculations' }).getByText('3.4', { exact: true })).toBeVisible();
  await page.getByText('Explore the loss landscape and update trajectory').click();
  await expect(page.getByRole('img', { name: /Sampled loss landscape/ })).toBeVisible();
  await page.getByRole('button', { name: 'Reset model' }).click();
  await page.getByLabel('Weight · w', { exact: true }).fill('2');
  await page.getByLabel('Bias · b', { exact: true }).fill('1');
  await page.getByLabel('Prediction input · x').fill('3');
  await expect(page.getByText('Predicted ŷ = 7')).toBeVisible();
  await expect(mse.locator('..').locator('dd')).toHaveText('0');
});

test('pauses training, finishes the budget, and recovers from overflow', async ({ page }) => {
  await page.goto('/#/regression');
  await page.getByLabel('Iteration budget').fill('2000');
  await page.getByRole('button', { name: 'Run training' }).click();
  await expect(page.getByText(/Training · [1-9]\d*\/2000/)).toBeVisible();
  await page.getByRole('button', { name: 'Pause' }).click();
  const status = page.locator('.run-status');
  const paused = await status.innerText();
  await expect(status).toHaveText(/^Paused/);
  const completed = Number(paused.match(/\d+/)?.[0]);
  await page.getByLabel('Iteration budget').fill(String(completed + 2));
  await expect(status).toHaveText(`Paused · ${completed}/${completed + 2}`);
  await page.getByRole('button', { name: 'Run training' }).click();
  await expect(status).toHaveText(`Budget reached · ${completed + 2}/${completed + 2}`);
  await page.getByRole('button', { name: 'Reset model' }).click();
  await page.getByLabel('Learning rate · η').fill('1e300');
  await page.getByRole('button', { name: 'Single step' }).click();
  await expect(page.getByRole('alert')).toContainText('last finite state');
  await page.getByLabel('Learning rate · η').fill('0.1');
  await page.getByRole('button', { name: 'Single step' }).click();
  await expect(status).toHaveText(`Paused · 1/${completed + 2}`);
});

test('loads and replays a built-in experiment', async ({ page }) => {
  await page.goto('/#/experiments');
  const presets = page.getByLabel('Built-in experiment');
  await presets.selectOption({ label: '06 · Overshoot the minimum' });
  await expect(page.getByLabel('Learning rate · η')).toHaveValue('1');
  await page.getByRole('button', { name: 'Run training' }).click();
  await expect(page.locator('.run-status')).toHaveText('Budget reached · 24/24');
  await expect(page.getByText('Loss is above its starting value', { exact: false })).toBeVisible();
  const loss = page.locator('.metrics dt').getByText('MSE', { exact: true }).locator('..').locator('dd');
  const first = await loss.innerText();
  await page.getByLabel('Learning rate · η').fill('0.01');
  await page.getByRole('button', { name: 'Restore experiment settings' }).click();
  await expect(page.getByLabel('Learning rate · η')).toHaveValue('1');
  await expect(page.locator('.run-status')).toHaveText('Paused · 0/24');
  await page.getByRole('button', { name: 'Run training' }).click();
  await expect(page.locator('.run-status')).toHaveText('Budget reached · 24/24');
  await expect(loss).toHaveText(first);
});

test('computes loss comparisons from the edited residual', async ({ page }) => {
  await page.goto('/#/loss');
  await page.getByLabel('Fourth residual').fill('0');
  const metrics = page.locator('.metrics');
  await expect(metrics.getByText('1.25', { exact: true })).toBeVisible();
  await expect(metrics.getByText('0.75', { exact: true })).toBeVisible();
  await expect(page.getByRole('meter', { name: 'Squared error share for row 3' })).toHaveJSProperty('value', 0.8);
});
