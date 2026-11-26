# Playwright E2E Tests: Company Management

End-to-end test automation for the **Companies**, **Truck Owners** and **Cards** flows of a web-based company management system, built with **Playwright (JavaScript)** and the **Page Object Model** pattern.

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
| TO01 | Add a truck owner successfully |
| TO02 | Saving is blocked when the name is empty |
| TO03 | Saving is blocked when the phone is empty |
| TO04 | Add a truck owner as a similar-office client |
| TO05 | Cancel button closes the modal without saving |
| TO06 | Invalid phone number is rejected |
| CD01 | Add a card with valid data and verify it appears in the table |

## Project Structure

```
├── fixtures/          # Custom Playwright fixtures
├── pages/             # Page Objects (+ components/ for modals)
├── test-data/         # Test data builders
├── tests/
│   ├── setup/         # Login once, reuse the session
│   ├── companies/     # Company specs
│   ├── truck-owners/  # Truck owner specs
│   └── cards/         # Card specs
├── utils/             # Helpers
└── .github/workflows/ # CI pipeline (GitHub Actions)
```

## Design Decisions

- **Page Object Model:** locators live in page/component classes, so specs read like user steps and UI changes are fixed in one place.
- **Login once:** a setup project logs in and saves the session to `.auth/user.json`; specs reuse it.
- **Test data isolation:** card tests don't depend on pre-existing data. A worker-scoped fixture (`cardPrereqs`) creates a uniquely named company, sets its pricing, and creates a truck owner once per worker, so the suite runs on an empty environment. Unique names and phone numbers are generated per run, since the app has no delete feature.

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

Run a single file or test:

```bash
npm test -- tests/cards/add-card.spec.js
npm test -- -g "CD01"
```

## CI

Tests run automatically on every push and pull request via GitHub Actions. Credentials are stored as repository secrets.