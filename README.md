# BEON Playwright Exercises

Playwright tests for the Restful-Booker API lifecycle and the SauceDemo shopping flow for the interview process with BEON Tech. API and browser tests share a TypeScript Playwright project but have separate specs, fixtures, test data, page objects, locator definitions, and API helpers.

## Prerequisites

- Node.js 20 or newer
- npm

## Install and run

```powershell
npm install
npx playwright install chromium
npm test
```

Run one layer at a time:

```powershell
npm run test:api
npm run test:ui
```

Use `npm run test:headed` to run the browser suite with one worker in headed mode.
Actions are paced using Playwright's `slowMo`, while test code waits for locators to become visible/enabled.
Set `PLAYWRIGHT_SLOW_MO_MS` to customize the pacing when running headed mode directly; it is disabled by default.

## Structure

- `tests/api` contains authentication and booking lifecycle API specs.
- `tests/ui` contains login and checkout browser specs.
- `fixtures` provides isolated API/UI fixtures and test data.
- `pages` contains the UI Page Object Model and user actions.
- `locators` keeps selectors separate from page behavior.
- `helpers` contains the Restful-Booker client and response validation.

Playwright's HTML report is written to `playwright-report`; open it with `npm run report`.