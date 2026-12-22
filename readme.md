# TestPilot – Enterprise Playwright Automation Framework

A scalable, reusable and maintainable test automation framework built using Playwright and JavaScript.

## Project Overview

TestPilot demonstrates modern automation engineering practices through UI automation, API testing, reusable framework components, cross-browser execution, reporting and CI/CD integration.

## Technology Stack

- Playwright
- JavaScript
- Node.js
- Playwright Test Runner
- Page Object Model
- Git and GitHub
- GitHub Actions
- Jenkins
- OpenAI API (optional)

## Initial Features

- Playwright configuration
- Chromium browser execution
- Basic browser smoke test
- Environment variable configuration
- Playwright HTML reporting
- Failure screenshot and trace configuration

## Prerequisites

- Node.js 22 or newer
- npm
- Git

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

Create your local environment file:

```bash
cp .env.example .env
```

## Execute Tests

Run all tests:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Open the HTML report:

```bash
npm run report
```

## Project Architecture

The framework follows a modular architecture with separate layers for tests, page objects, fixtures, utilities, API services and configuration.

## AI Integration

Optional AI-powered failure analysis will be introduced in a later development phase.

The framework will continue to operate without an OpenAI API key.

## Development Status

Day 1 – Repository initialization and Playwright setup.

Additional framework capabilities will be implemented incrementally.

## License

MIT License.