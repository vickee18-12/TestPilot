
const { test, expect } = require('../../fixtures/baseFixture');

const searchData = require('../../test-data/searchData.json');

test.describe('TestPilot - Product Search Module', () => {

  test('TC_SEARCH_001 - Verify Products page is displayed', async ({ productsPage }) => {

    await productsPage.navigateToProducts();

    await expect(productsPage.allProductsHeading).toBeVisible();

    await expect(productsPage.productInformation.first()).toBeVisible();

  });

  test('TC_SEARCH_002 - Verify search field is displayed', async ({ productsPage }) => {

    await productsPage.navigateToProducts();

    await expect(productsPage.searchInput).toBeVisible();

    await expect(productsPage.searchButton).toBeVisible();

  });

  test('TC_SEARCH_003 - Verify search with an existing product', async ({ productsPage }) => {

    await productsPage.navigateToProducts();

    await productsPage.searchProduct(searchData.validSearch.productName);

    await expect(productsPage.searchedProductsHeading).toBeVisible();

    await expect(productsPage.productInformation.first())
      .toContainText(searchData.validSearch.productName);

    const resultCount = await productsPage.getSearchResultCount();

    expect(resultCount).toBeGreaterThan(0);

  });

  test('TC_SEARCH_004 - Verify search with a non-existing product', async ({ productsPage }) => {

    await productsPage.navigateToProducts();

    await productsPage.searchProduct(searchData.invalidSearch.productName);

    await expect(productsPage.searchedProductsHeading).toBeVisible();

    const resultCount = await productsPage.getSearchResultCount();

    expect(resultCount).toBe(0);

  });

});
