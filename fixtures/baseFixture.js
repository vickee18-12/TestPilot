
const { test: base, expect } = require('@playwright/test');

const LoginPage = require('../pages/loginPage.js');
const UserService = require('../api/services/userService');
const ProductsPage = require('../pages/productPage.js');

const test = base.extend({

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
    await use(productsPage);
  },

  userService: async ({ request }, use) => {
    const userService = new UserService(request);
    await use(userService);
  }

});

module.exports = {
  test,
  expect
};
