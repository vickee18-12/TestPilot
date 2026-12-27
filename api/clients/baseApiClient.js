const logger = require('../../utils/logger');

class BaseApiClient {

  constructor(request) {
    this.request = request;
  }

  async get(endpoint, options = {}) {
    logger.info(`API GET: ${endpoint}`);

    try {
      const response = await this.request.get(endpoint, options);
      logger.info(`API GET response: ${endpoint} - Status ${response.status()}`);
      return response;
    } catch (error) {
      logger.error(`API GET failed: ${endpoint}`, error.message);
      throw error;
    }
  }

  async post(endpoint, options = {}) {
    logger.info(`API POST: ${endpoint}`);

    try {
      const response = await this.request.post(endpoint, options);
      logger.info(`API POST response: ${endpoint} - Status ${response.status()}`);
      return response;
    } catch (error) {
      logger.error(`API POST failed: ${endpoint}`, error.message);
      throw error;
    }
  }

  async put(endpoint, options = {}) {
    logger.info(`API PUT: ${endpoint}`);

    try {
      const response = await this.request.put(endpoint, options);
      logger.info(`API PUT response: ${endpoint} - Status ${response.status()}`);
      return response;
    } catch (error) {
      logger.error(`API PUT failed: ${endpoint}`, error.message);
      throw error;
    }
  }

  async delete(endpoint, options = {}) {
    logger.info(`API DELETE: ${endpoint}`);

    try {
      const response = await this.request.delete(endpoint, options);
      logger.info(`API DELETE response: ${endpoint} - Status ${response.status()}`);
      return response;
    } catch (error) {
      logger.error(`API DELETE failed: ${endpoint}`, error.message);
      throw error;
    }
  }

}

module.exports = BaseApiClient;
