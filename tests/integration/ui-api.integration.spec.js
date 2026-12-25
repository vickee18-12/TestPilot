
const { test, expect } = require('../../fixtures/baseFixture');

test.describe('TestForge - UI and API Integration', () => {

  test('TC_INT_001 - Verify API search product is displayed in UI',
    async ({ userService, productsPage }) => {

      const searchTerm = 'top';

      // Step 1: Search through API
      const apiResponse = await userService.searchProducts(searchTerm);

      expect(apiResponse.status()).toBe(200);

      const apiBody = await apiResponse.json();

      expect(apiBody.responseCode).toBe(200);

      expect(apiBody.products.length).toBeGreaterThan(0);

      // Get the first product returned by API
      const apiProductName = apiBody.products[0].name;

      console.log(`API returned product: ${apiProductName}`);

      // Step 2: Search through UI
      await productsPage.navigateToProducts();

      await productsPage.searchProduct(searchTerm);

      await expect(productsPage.searchedProductsHeading).toBeVisible();

      // Step 3: Compare API result with UI result
      const matchingProduct = productsPage.productInformation.filter({
        hasText: apiProductName
      });

      await expect(matchingProduct).toBeVisible();

      console.log('API and UI product data successfully matched.');

    });

});
