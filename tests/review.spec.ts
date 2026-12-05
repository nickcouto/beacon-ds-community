import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const reviewer = '/iframe.html?id=examples-gallery-labels--reviewer&viewMode=story';
const editor = '/iframe.html?id=examples-gallery-labels--editor&viewMode=story';

test('records changes against the selected request and shows the result to its editor', async ({ page }) => {
  await page.goto(reviewer);
  const panel = page.getByRole('region', { name: 'Credit the two printmakers' });

  await panel.getByLabel('Decision').selectOption('changes-requested');
  await panel.getByLabel('Changes needed').fill('   ');
  await panel.getByRole('button', { name: 'Record decision' }).click();
  await expect(panel.getByRole('alert')).toContainText('Describe the change');
  await expect(panel.getByRole('button', { name: 'Record decision' })).toBeFocused();

  await panel.getByLabel('Changes needed').fill('Add both printmakers before the studio credit.');
  await panel.getByRole('button', { name: 'Record decision' }).click();
  await expect(panel.getByRole('heading', { name: 'Decision recorded: Changes requested' })).toBeFocused();
  await expect(panel.getByText('Add both printmakers before the studio credit.')).toBeVisible();
  await expect(panel.getByText(/Source: Gallery label handbook/)).toBeVisible();

  await page.getByRole('radio', { name: 'Editor' }).check();
  await page.getByRole('button', { name: /Check the display material/ }).click();
  await expect(page.getByText('Waiting for a reviewer’s decision.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Record decision' })).toHaveCount(0);
  const reviewedRequest = page.getByRole('button', { name: /Credit the two printmakers/ });
  await reviewedRequest.press('Enter');
  await expect(reviewedRequest).toBeFocused();
  await expect(panel.locator('[data-state="changes-requested"]')).toContainText('Changes requested');
});

test('uses native keyboard selection and records an approval without an optional note', async ({ page }) => {
  await page.goto(editor);
  await expect(page.getByRole('radio', { name: 'Editor' })).toBeChecked();
  await expect(page.getByRole('button', { name: 'Record decision' })).toHaveCount(0);

  await page.getByRole('radio', { name: 'Editor' }).press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Reviewer' })).toBeChecked();
  const request = page.getByRole('button', { name: /Check the display material/ });
  await request.press('Enter');
  await expect(request).toHaveAttribute('aria-pressed', 'true');
  const panel = page.getByRole('region', { name: 'Check the display material' });
  await panel.getByRole('button', { name: 'Record decision' }).press('Enter');
  await expect(panel.getByRole('heading', { name: 'Decision recorded: Approved' })).toBeFocused();
  await expect(panel.locator('[data-state="approved"]')).toContainText('Approved');
});

test('applies the initial role from Storybook Controls', async ({ page }) => {
  await page.goto('/?path=/story/examples-gallery-labels--reviewer');
  const preview = page.frameLocator('#storybook-preview-iframe');
  await expect(preview.getByRole('radio', { name: 'Reviewer', exact: true })).toBeChecked();

  const controls = page.getByRole('tabpanel', { name: 'Controls' });
  await controls.getByRole('radio', { name: 'editor', exact: true }).check();
  await expect(preview.getByRole('radio', { name: 'Editor', exact: true })).toBeChecked();
  await expect(preview.getByText('Waiting for a reviewer’s decision.')).toBeVisible();

  await controls.getByRole('radio', { name: 'reviewer', exact: true }).check();
  await expect(preview.getByRole('radio', { name: 'Reviewer', exact: true })).toBeChecked();
  await expect(preview.getByRole('button', { name: 'Record decision' })).toBeVisible();
});

for (const mode of ['light', 'dark']) {
  for (const width of [320, 1280]) {
    test(`fits and passes automated accessibility checks at ${width}px in ${mode} mode`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${reviewer}&globals=mode:${mode}`);
      await expect(page.locator('.beacon-surface')).toHaveAttribute('data-beacon-mode', mode);
      await expect(page.getByRole('heading', { level: 1, name: 'Gallery label review' })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      for (const label of ['Decision', 'Note (optional)']) {
        const contrast = await page.getByLabel(label, { exact: true }).evaluate(control => {
          function luminance(color: string) {
            const [red = NaN, green = NaN, blue = NaN] = (color.match(/\d+/g) ?? []).slice(0, 3)
              .map(value => Number(value) / 255)
              .map(channel => channel <= 0.04045
                ? channel / 12.92
                : ((channel + 0.055) / 1.055) ** 2.4);
            return red * 0.2126 + green * 0.7152 + blue * 0.0722;
          }

          const border = luminance(getComputedStyle(control).borderTopColor);
          const surface = luminance(getComputedStyle(control.closest('.beacon-review')!).backgroundColor);
          return (Math.max(border, surface) + 0.05) / (Math.min(border, surface) + 0.05);
        });
        expect(contrast, `${label} border versus the panel`).toBeGreaterThanOrEqual(3);
      }
      const results = await new AxeBuilder({ page })
        .include('#storybook-root')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
}
