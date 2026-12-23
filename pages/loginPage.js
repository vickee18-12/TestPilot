
const BasePage = require('./basePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.loginHeading = page.locator('h2:has-text("Login to your account")', {
      exact: true
    });

    this.emailInput = page.locator('[action="/login"] [name="email"]');

    this.passwordInput = page.locator('[action="/login"] [name="password"]');

    this.loginButton = page.locator('button:has-text("Login")');

  }

  async navigateToLogin() {
    await this.navigate('/login');
  }

  async login(email, password) {
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  async isLoginPageDisplayed() {
    return await this.isVisible(this.loginHeading);
  }

  async getLoginError() {
    return await this.getText(this.loginError);
  }
}

module.exports = LoginPage;
