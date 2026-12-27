
const environments = require('./environments.js');

const environmentName = process.env.TEST_ENV || 'local';

const activeEnvironment = environments[environmentName];

if (!activeEnvironment) {
  throw new Error(`Invalid TEST_ENV: ${environmentName}`);
}

const testConfig = {
  baseURL: activeEnvironment.baseURL,

  timeout: Number(process.env.TEST_TIMEOUT) || 30000,

  expectTimeout: Number(process.env.EXPECT_TIMEOUT) || 5000
};

module.exports = testConfig;
