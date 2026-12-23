
const { test, expect } = require('@playwright/test');

const ProductsPage = require('../../pages/productPage');

const searchData = require('../../test-data/searchData.json');

test.describe('TestPilot - Product Search Module', () => {

  test('TC_SEARCH_001 - Verify Products page is displayed', async ({ page }) => {

    const productsPage = new ProductsPage(page);

    await productsPage.navigateToProducts();

    await expect(productsPage.allProductsHeading).toBeVisible();

    await expect(productsPage.productInformation.first()).toBeVisible();
  });


  test('TC_SEARCH_002 - Verify search field is displayed', async ({ page }) => {

    const productsPage = new ProductsPage(page);

    await productsPage.navigateToProducts();

    await expect(productsPage.searchInput).toBeVisible();

    await expect(productsPage.searchButton).toBeVisible();
  });


  test('TC_SEARCH_003 - Verify search with an existing product', async ({ page }) => {

    const productsPage = new ProductsPage(page);

    await productsPage.navigateToProducts();

    await productsPage.searchProduct(searchData.validSearch.productName);

    await expect(productsPage.searchedProductsHeading).toBeVisible();

    await expect(productsPage.productInformation.first()).toBeVisible();

    await expect(productsPage.productInformation.first())
      .toContainText(searchData.validSearch.productName);

    const resultCount = await productsPage.getSearchResultCount();

    expect(resultCount).toBeGreaterThan(0);

    console.log(`Search returned ${resultCount} matching product entries.`);
  });


  test('TC_SEARCH_004 - Verify search with a non-existing product', async ({ page }) => {

    const productsPage = new ProductsPage(page);

    await productsPage.navigateToProducts();

    await productsPage.searchProduct(searchData.invalidSearch.productName);

    await expect(productsPage.searchedProductsHeading).toBeVisible();

    const resultCount = await productsPage.getSearchResultCount();

    expect(resultCount).toBe(0);
  });

});
