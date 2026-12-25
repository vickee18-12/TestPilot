
const BaseApiClient = require('../clients/baseApiClient');

class UserService extends BaseApiClient {

  constructor(request) {
    super(request);
  }

  async getAllProducts() {
    return await this.get('/api/productsList');
  }

  async getAllBrands() {
    return await this.get('/api/brandsList');
  }

  async searchProducts(productName) {
    return await this.post('/api/searchProduct', {
      form: {
        search_product: productName
      }
    });
  }

  async verifyLogin(email, password) {
    return await this.post('/api/verifyLogin', {
      form: {
        email,
        password
      }
    });
  }

}

module.exports = UserService;
