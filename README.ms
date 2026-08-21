# Playwright TypeScript Automation Exercise

## Overview

This project is an end-to-end test automation framework built with Playwright and TypeScript for the [Automation Exercise](https://www.automationexercise.com/) web application.

The project is designed to automate and validate different user flows across the application, including user registration, product browsing, shopping cart, checkout, and other e-commerce scenarios.

The framework demonstrates a maintainable approach to UI test automation using the Page Object Model, Playwright fixtures, reusable components, test data management, TypeScript interfaces, assertions, and test cleanup.

The test suite will be progressively expanded as new application flows and scenarios are automated.

---

## Tech Stack

- **Language:** TypeScript
- **Test Framework:** Playwright Test
- **Automation Tool:** Playwright
- **Package Manager:** npm
- **Code Formatting:** Prettier
- **CI/CD:** GitHub Actions
- **Version Control:** Git / GitHub

---

## Project Structure

```text
├── .github/
│   └── workflows/          # GitHub Actions workflows
├── .vscode/                # Project-specific VS Code settings
├── data/                   # Test data
├── fixtures/               # Custom Playwright fixtures
├── pages/                  # Page Objects
│   └── components/         # Reusable UI components
├── tests/                  # Test scenarios
├── types/                  # TypeScript interfaces
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts    # Playwright configuration
└── tsconfig.json           # TypeScript configuration
```

---

## Framework Design

The framework follows a **Page Object Model (POM)** approach to separate test logic from UI interactions and improve maintainability.

### Page Objects

Page-specific locators and interactions are encapsulated in dedicated Page Objects.

Current Page Objects include:

- `HomePage`
- `AuthPage`
- `SignUpPage`
- `AccountCreatedPage`

### Reusable Components

Reusable UI elements that are shared across different pages are represented as components.

For example, the application header is implemented as a reusable `Header` component.

### Playwright Fixtures

Custom Playwright fixtures are used to manage Page Object and component instances and reduce repetitive setup code across tests.

### Test Data

Test data is separated from test logic and organized by application flow.

Registration scenarios currently use dedicated data sets for:

- Mandatory registration fields
- Complete registration fields

### TypeScript

TypeScript interfaces are used to define the structure of test data and improve type safety.

### Test Cleanup

The test suite uses `afterEach` cleanup to delete the account created during the test when the user is authenticated.

This helps keep test data isolated and allows registration tests to be executed repeatedly without conflicts caused by an already registered email address.

---

## Test Coverage

### User Registration

Current automated scenarios include:

- Successful registration using mandatory fields.
- Successful registration using all available registration fields.
- Validation of successful account creation.
- Account cleanup after each test.

### Upcoming Scenarios

The test suite will be expanded to cover additional e-commerce flows, including:

- Product browsing
- Product details
- Shopping cart
- Checkout
- Order placement
- Other user and e-commerce flows

---

## Running the Tests

### Install dependencies

```bash
npm ci
```

### Install Playwright browsers

```bash
npx playwright install
```

### Run the test suite

```bash
npm test
```

### Run tests with the browser visible

```bash
npm run test:headed
```

### Run tests in debug mode

```bash
npm run test:debug
```

### View the Playwright HTML report

After running the tests:

```bash
npx playwright show-report
```

---

## CI/CD

The project uses **GitHub Actions** to automatically execute the Playwright test suite.

The workflow runs on:

- Pushes to `main`
- Pull requests targeting `main`

The CI pipeline:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs project dependencies using `npm ci`.
4. Installs Playwright browsers and required dependencies.
5. Executes the Playwright test suite.
6. Uploads the Playwright HTML report as a workflow artifact.

Environment-specific configuration such as `BASE_URL` is managed outside the source code using GitHub repository configuration.

---

## Future Improvements

Potential improvements as the project evolves include:

- Expand test coverage across additional application flows.
- Add negative test scenarios.
- Add shopping cart and checkout automation.
- Add API test coverage.
- Introduce dynamic test data generation.
- Expand reusable Playwright fixtures.
- Add cross-browser execution to CI.
- Improve test reporting and test organization.

---

## Author

Elena Correa