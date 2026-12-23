
const { test, expect } = require('@playwright/test');

test('TestPilot should execute a basic browser test', async ({ page }) => {
  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>TestPilot Smoke Test</title>
      </head>
      <body>
        <h1>Welcome to TestPilot</h1>
        <p>Playwright framework is working.</p>
      </body>
    </html>
  `);

  await expect(page).toHaveTitle('TestPilot Smoke Test');

  await expect(
    page.getByRole('heading', { name: 'Welcome to TestPilot' })
  ).toBeVisible();
});
