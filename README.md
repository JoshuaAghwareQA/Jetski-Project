# Jetski Admin QA Automation

## Project Overview

This project contains an automated end-to-end test suite for the Jetski Admin Web Application using Cypress.

The automation covers the major administrative modules of the application and validates core business workflows, UI elements, navigation, form validations, and user interactions.

---

## Tech Stack

- Cypress 15
- JavaScript
- Node.js
- Git & GitHub
- GitHub Actions (CI)

---

## Modules Covered

- Authentication (Login)
- Dashboard
- Members
- Payments
- Orders
- Menu
- Bookings & Events
- Marketing Ads
- Notifications
- Settings

---

## Test Coverage

The test suite validates:

- Navigation between modules
- Page rendering
- Form validation
- CRUD-related workflows
- Search functionality
- Detail pages
- Button states
- UI visibility
- Data display
- Input field validation
- User interaction flows

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

---

## Running Tests

Open Cypress

```bash
npm run cy:open
```

Run all tests in headless mode

```bash
npm test
```

---

## Project Structure

```
cypress/
 ├── e2e/
 ├── fixtures/
 ├── support/
 ├── screenshots/
 └── downloads/

.github/
 └── workflows/

README.md
package.json
cypress.config.js
```

---

## Continuous Integration

This project is configured with GitHub Actions to automatically execute the Cypress test suite whenever code is pushed to the repository or a pull request is created.

---

## Author

Joshua Aghware

Software Quality Assurance Engineer