const { test, expect } = require('../../fixtures/baseFixture');

test.describe('TestForge - Product API Tests', () => {

  test('TC_API_001 - Verify all products API', async ({ userService }) => {

    const response = await userService.getAllProducts();

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.responseCode).toBe(200);

    expect(Array.isArray(responseBody.products)).toBeTruthy();

    expect(responseBody.products.length).toBeGreaterThan(0);

    console.log(`Total products returned: ${responseBody.products.length}`);

  });


  test('TC_API_002 - Verify all brands API', async ({ userService }) => {

    const response = await userService.getAllBrands();

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.responseCode).toBe(200);

    expect(Array.isArray(responseBody.brands)).toBeTruthy();

    expect(responseBody.brands.length).toBeGreaterThan(0);

  });


  test('TC_API_003 - Verify product search API', async ({ userService }) => {

    const response = await userService.searchProducts('top');

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.responseCode).toBe(200);

    expect(Array.isArray(responseBody.products)).toBeTruthy();

    expect(responseBody.products.length).toBeGreaterThan(0);

    console.log(`Search API returned ${responseBody.products.length} products`);

  });



  test('TC_API_004 - Verify search API without search parameter', async ({ userService }) => {

    const response = await userService.post('/api/searchProduct');

    const responseBody = await response.json();

    console.log('HTTP Status:', response.status());

    console.log(
      'API Response:',
      JSON.stringify(responseBody, null, 2)
    );

  });

});
