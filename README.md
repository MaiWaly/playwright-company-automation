# Playwright E2E Tests: Company Management

End-to-end test automation for the "Add Company" flow of a web-based company management system, built with **Playwright (JavaScript)** and the **Page Object Model** pattern.

## Test Coverage

| ID | Scenario |
|----|----------|
| TC01 | Add a company successfully |
| TC02 | Saving is blocked when the company name is empty |
| TC03 | Add a company with VAT enabled |
| TC04 | Add a similar-office company |
| TC05 | Cancel button closes the modal without saving |
| TC06 | Edit a company's name and notes |
| TC07 | Cancelling an edit leaves the company unchanged |

## Project Structure

```
├── fixtures/          # Custom Playwright fixtures
├── pages/             # Page Objects (+ components/ for modals)
├── test-data/         # Test data builders
├── tests/
│   ├── setup/         # Login once, reuse the session
│   └── companies/     # Test specs
├── utils/             # Helpers
└── .github/workflows/ # CI pipeline (GitHub Actions)
```

## Setup

```bash
npm ci
npx playwright install chromium
```

Copy `.env.example` to `.env` and fill in your values:

```
BASE_URL=
USERNAME_VALUE=
USER_PASSWORD=
```

## Run

```bash
npm test              # headless
npm run test:headed   # with browser visible
npm run test:ui       # Playwright UI mode
npm run report        # open the last HTML report
```

## CI

Tests run automatically on every push and pull request via GitHub Actions. Credentials are stored as repository secrets.