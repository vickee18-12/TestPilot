
const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/loginPage');
const loginData = require('../../test-data/loginData.json');

test.describe('TestPilot - Login Module', () => {

  test('TC_LOGIN_001 - Verify login page elements', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLogin();

    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('TC_LOGIN_002 - Verify login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLogin();

    await loginPage.login(
      loginData.invalidUser.email,
      loginData.invalidUser.password
    );

    await expect(
      page.getByText(loginData.expectedLoginError, { exact: true })
    ).toBeVisible();
  });

  test('TC_LOGIN_003 - Verify login with valid credentials', async ({ page }) => {

    test.skip(
      !process.env.TEST_USER_EMAIL || !process.env.TEST_USER_PASSWORD,
      'Valid login credentials are not configured in .env'
    );

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLogin();

    await loginPage.login(
      process.env.TEST_USER_EMAIL,
      process.env.TEST_USER_PASSWORD
    );

    await expect(
      page.getByText('Logged in as')
    ).toBeVisible();

    await expect(
      page.getByRole('link', { name: 'Logout' })
    ).toBeVisible();
  });

});
