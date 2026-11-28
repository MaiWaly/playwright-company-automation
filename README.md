# Playwright E2E Tests: Company Management

[![Playwright Tests](https://github.com/MaiWaly/playwright-company-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/MaiWaly/playwright-company-automation/actions/workflows/playwright.yml)

End-to-end test automation for the **Companies**, **Truck Owners** and **Cards** flows of a web-based company management system, built with **Playwright (JavaScript)** and the **Page Object Model** pattern.

## What This Project Demonstrates

- **Maintainable structure:** Page Object Model with reusable modal components and custom Playwright fixtures.
- **Login once:** a setup project authenticates and saves the session, so specs start already signed in.
- **Fast, isolated test data:** data is created through the backend API in a worker-scoped fixture, with unique names generated on every run.
- **Business-rule assertions:** expected card values are computed in the tests from the pricing rules, not copied from what the UI shows.
- **Robust table checks:** records are located with the table filters instead of relying on pagination order.
- **Traceable reports:** each test attaches the data it used to the HTML report.
- **CI:** runs on GitHub Actions on every push and pull request and publishes the report as an artifact.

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
| CD02 | Saving is blocked when required fields are empty |
| CD03 | Card value = weight × owner price after percentage discount |
| CD04 | Switching the discount type (percent / fixed) recalculates the card value |
| CD05 | Cancel closes the modal without saving and resets the form |

## Project Structure

```
├── fixtures/
│   └── index.js            # Custom fixtures: page objects + cardPrereqs (API-created test data)
├── pages/                  # Page Objects
│   ├── BasePage.js, LoginPage.js
│   ├── CompaniesPage.js, TruckOwnersPage.js, CardsPage.js
│   └── components/         # Modals
│       ├── CompanyModal.js, TruckOwnerModal.js
│       └── CardModal.js, PricingModal.js
├── test-data/              # Test data builders (unique names/phones per run)
│   ├── companies.js, truckOwners.js
│   └── cards.js, pricing.js
├── tests/
│   ├── setup/              # Login once, reuse the session (.auth/user.json)
│   ├── companies/          # TC01-TC07
│   ├── truck-owners/       # TO01-TO06
│   └── cards/              # CD01-CD05
├── utils/
│   ├── helpers.js          # uniqueName(), uniquePhone(), uniquePermit(), todayISO()
│   ├── api.js              # Backend API helpers used to set up test data
│   └── report.js           # attachTestData(): attaches the test data to the HTML report
├── .github/workflows/      # CI pipeline (GitHub Actions)
└── playwright.config.js
```

## Design Decisions

- **Page Object Model:** locators live in page/component classes, so specs read like user steps and UI changes are fixed in one place.
- **Login once:** a setup project logs in and saves the session to `.auth/user.json`; specs reuse it.
- **Test data isolation:** card tests don't depend on pre-existing data. A worker-scoped fixture (`cardPrereqs`) creates a uniquely named company, its pricing, and a truck owner through the backend API once per worker (fast, and decoupled from the UI), so the suite runs on an empty environment. Created records are tagged as automation data, since the app has no delete feature.
- **Shared data is read-only:** tests in a worker share the same company and owner and only read from them; a test that needs to modify data creates its own.
- **Expected values come from business rules, not from the UI:** card calculations are computed in the test from the pricing data (e.g. `weight × owner price × (1 − discount%)`), so a calculation bug in the app fails the test instead of being copied into it.
- **Tables are searched with filters:** the tables grow and are sorted newest-first, so the specs locate records by filtering (permit number / name) rather than navigating to a specific page.

## Test Data & Reporting

- **Data builders** in `test-data/` generate unique values on every run (names, phone numbers, permit numbers), so tests never collide.
- **Setup via API:** `utils/api.js` creates the company, its pricing and the truck owner through the backend API (fixture `cardPrereqs`), using the session token saved by the login setup.
- **Test data in the report:** every test that uses data attaches it as a `test-data` JSON attachment (`utils/report.js`). Open a test in the HTML report (`npm run report`) to see exactly which records it created, which makes failures easy to trace in the app.

### Report examples

![HTML report overview](docs/full-report.png)

Each test carries the data it used as an attachment:

![Add card test with its test-data attachment](docs/add-card-test.png)

![Add truck owner test with its test-data attachment](docs/add-truck-owner-test.png)

## Prerequisites

- Node.js 20 or later
- Access to the application under test and a test account

## Setup

```bash
npm ci
npx playwright install chromium
```

Copy `.env.example` to `.env` and fill in your values:

| Variable | Description |
|----------|-------------|
| `BASE_URL` | Web application URL |
| `API_URL` | Backend API base URL (used for test data setup) |
| `USERNAME_VALUE` | Test account username |
| `USER_PASSWORD` | Test account password |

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

Tests run automatically on every push and pull request to `main` (and can be triggered manually) via GitHub Actions. The HTML report is uploaded as a workflow artifact and kept for 14 days. The environment values above are stored as repository secrets: `BASE_URL`, `API_URL`, `USERNAME_VALUE`, `USER_PASSWORD`.

## Known Limitations & Next Steps

- The application has no delete feature, so test records accumulate. They are tagged as automation data to make them easy to identify.
- The company specs still locate rows by navigating to the last page; they should be moved to the table filter like the card and truck-owner specs.
- Test data for companies and truck owners is created through the UI in their own specs; moving it to the API would make them faster.
- Spec titles for companies and truck owners are in Arabic; translating them to English is planned.