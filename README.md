# QA Web Test Automation – Junior Project

This project simulates the daily work of a **Junior QA / Test Automation Engineer**.

## What is tested
- User authentication (login success and failure)
- Shopping cart functionality
- Checkout flow
- Input validation (negative test case)

## Why these tests
The selected scenarios cover:
- Critical business flows (login, checkout)
- Common user errors (missing required fields)
- Regression-prone areas (cart badge, form validation)

## Tech stack
- Playwright
- TypeScript
- Node.js
- GitHub Actions (CI)

## Project structure
tests/
e2e/ # End-to-end test scenarios
helpers/ # Shared helper functions
testData.ts # Centralized test data
docs/
test-cases/ # Manual test cases
bug-reports/ # Bug report examples


## How to run locally
```bash
npm install
npm test
npm run test:report
CI
Tests are executed automatically on every push using GitHub Actions.
Playwright HTML report is uploaded as an artifact.

What I learned
How to design maintainable E2E tests using helpers

When to automate vs. keep tests manual

Writing negative test cases based on user risk

Using Playwright reports and traces for debugging

Use of AI tools
AI was used as a development assistant for:

Drafting test structures

Improving readability

Validating approaches

All test logic and decisions are based on my own understanding.