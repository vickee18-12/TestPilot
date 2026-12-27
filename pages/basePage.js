const logger = require('../utils/logger');

class BasePage {
  constructor(page) {
    this.page = page;
  }


  async navigate(path = '/') {
    logger.info(`Navigating to: ${path}`);

    try {
      await this.page.goto(path);
    } catch (error) {
      logger.error(`Navigation failed: ${path}`, error.message);
      throw error;
    }
  }


  async click(locator) {
    await locator.click();
  }

  async fill(locator, value) {
    await locator.fill(value);
  }

  async getText(locator) {
    return await locator.textContent();
  }

  async isVisible(locator) {
    return await locator.isVisible();
  }
}

module.exports = BasePage;
