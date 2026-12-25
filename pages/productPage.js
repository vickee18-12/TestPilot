
const BasePage = require('./basePage');

class ProductsPage extends BasePage {

  constructor(page) {
    super(page);

    // Page headings
    this.allProductsHeading = page.getByRole('heading', {
      name: 'All Products',
      exact: true
    });

    this.productNames = page.locator(
      '.features_items .productinfo p'
    );

    this.searchedProductsHeading = page.getByRole('heading', {
      name: 'Searched Products',
      exact: true
    });

    // Search elements
    this.searchInput = page.locator('#search_product');

    this.searchButton = page.locator('#submit_search');

    // Product information
    this.productInformation = page.locator(
      '.features_items .productinfo'
    );
  }

  async navigateToProducts() {
    await this.navigate('/products');
  }

  async searchProduct(productName) {
    await this.fill(this.searchInput, productName);
    await this.click(this.searchButton);
  }

  async isProductsPageDisplayed() {
    return await this.isVisible(this.allProductsHeading);
  }

  async isSearchFieldDisplayed() {
    return await this.isVisible(this.searchInput);
  }

  async getSearchResultCount() {
    return await this.productInformation.count();
  }

}

module.exports = ProductsPage;
