# TestPilot – Playwright Automation Framework

A modular, scalable and maintainable test automation framework built using **Playwright, JavaScript and Node.js**.

TestPilot demonstrates practical automation engineering practices, including UI automation, API testing, UI/API integration, cross-browser execution, reusable framework components, test reporting and CI/CD integration.

## Features

- Page Object Model (POM) architecture.
- Reusable Playwright fixtures.
- UI automation and API testing.
- UI/API integration testing.
- Chromium, Firefox and WebKit support.
- Configurable parallel execution and retries.
- Environment-based configuration.
- Centralized logging.
- Externalized test data.
- Failure screenshots, traces and videos.
- HTML, JSON and JUnit reports.
- GitHub Actions CI pipeline.
- Jenkins CI pipeline.

## Technology Stack

- JavaScript
- Node.js 24
- Playwright Test
- Page Object Model
- Git and GitHub
- GitHub Actions
- Jenkins

## Prerequisites

- Node.js 24 or compatible supported version.
- npm.
- Git.

## Installation

Clone the repository:

```bash
git clone https://github.com/vickee18-12/TestPilot.git
cd TestPilot
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

Create a local environment file using the example:

```powershell
Copy-Item .env.example .env
```

Configure the environment variables in `.env` as required.

## Environment Configuration

| Variable | Description | Default |
|---|---|---|
| BASE_URL | Application base URL | https://automationexercise.com |
| TEST_ENV | Execution environment | local |
| TEST_USER_EMAIL | Login test email | Empty |
| TEST_USER_PASSWORD | Login test password | Empty |
| TEST_TIMEOUT | Test timeout in milliseconds | 30000 |
| EXPECT_TIMEOUT | Assertion timeout in milliseconds | 5000 |
| LOG_LEVEL | Logging level | info |
| WORKERS | Number of parallel workers | 1 |

**Important:** The `.env` file contains local configuration and credentials. Never commit it to the repository.

## Test Execution

Run the complete test suite:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Launch Playwright UI mode:

```bash
npm run test:ui
```

Run tests using individual browsers:

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

Override the worker count in PowerShell:

```powershell
$env:WORKERS=2
npm test
```

Open the HTML report:

```bash
npm run report
```

## Project Structure

```text
TestPilot/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── api/
│   ├── clients/
│   │   └── baseApiClient.js
│   └── services/
│       └── userService.js
├── config/
│   ├── environments.js
│   └── testConfig.js
├── fixtures/
│   └── baseFixture.js
├── pages/
│   ├── basePage.js
│   ├── loginPage.js
│   └── productPage.js
├── test-data/
│   ├── loginData.json
│   └── searchData.json
├── tests/
│   ├── api/
│   ├── integration/
│   └── ui/
├── utils/
│   └── logger.js
├── reports/
├── test-results/
├── Jenkinsfile
├── playwright.config.js
├── package.json
└── readme.md
```

## Architecture Overview

The framework follows a modular architecture:

- **Tests:** Contains UI, API and integration test scenarios.
- **Pages:** Implements reusable page objects and browser interactions.
- **Fixtures:** Provides reusable test-scoped dependencies.
- **API:** Separates API request handling from service-level operations.
- **Config:** Manages environment-specific settings and execution configuration.
- **Test Data:** Stores external test data in JSON files.
- **Utils:** Contains shared utilities such as centralized logging.

## Reporting and Debugging

TestPilot generates multiple reporting formats:

- HTML report for interactive test analysis.
- JSON report for structured execution results.
- JUnit XML report for CI integration.

On test failures, Playwright is configured to capture:

- Screenshots.
- Execution traces.
- Videos.

These artifacts help investigate failures and understand test execution behavior.

## CI/CD Integration

### GitHub Actions

The repository includes a GitHub Actions workflow that:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs dependencies.
4. Installs Playwright browsers.
5. Executes the test suite.
6. Uploads reports and failure artifacts.

### Jenkins

The project also includes a `Jenkinsfile` for executing the Playwright suite through a Jenkins Pipeline.

The pipeline installs dependencies, installs browsers, executes tests, publishes JUnit results and archives test artifacts.

## Application Under Test

[Automation Exercise](https://automationexercise.com/)

## Development Status

The seven-day framework development plan is complete. The repository includes UI automation, API testing, integration testing, cross-browser execution, reporting and CI/CD pipelines.

Further improvements can be introduced as separate enhancements.

## License

MIT License.