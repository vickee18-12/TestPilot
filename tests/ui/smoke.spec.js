
const { test, expect } = require('@playwright/test');

test('TestForge should execute a basic browser test', async ({ page }) => {
  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>TestForge Smoke Test</title>
      </head>
      <body>
        <h1>Welcome to TestForge</h1>
        <p>Playwright framework is working.</p>
      </body>
    </html>
  `);

  await expect(page).toHaveTitle('TestForge Smoke Test');

  await expect(
    page.getByRole('heading', { name: 'Welcome to TestForge' })
  ).toBeVisible();
});
