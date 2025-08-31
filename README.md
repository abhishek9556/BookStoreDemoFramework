# Bookstore API Playwright Test Framework

## Overview

This project is an API automation framework for testing the Bookstore API using [Playwright](https://playwright.dev/).  
It covers both positive and negative test scenarios, supports multiple environments, and provides detailed reporting for each API interaction.

---

## Folder Structure

```
bookstore-api-tests/
├── src/
│   ├── config/           # Environment configs (dev, staging, prod)
│   ├── tests/
│   │   ├── positive/     # Positive API test cases
│   │   └── negative/     # Negative API test cases
│   └── utils/            # Utilities (auth, payload generator, reporting)
├── .github/workflows/    # CI configuration
├── playwright.config.ts  # Playwright configuration
├── package.json
└── .gitignore
```

---

## Environment Configuration

- Store environment-specific data (baseUrl, username, password) in `src/config/dev.env.ts`, `staging.env.ts`, etc.
- The framework uses these configs to run tests against different environments.

---

## Utilities

- **Authentication:**  
  `getAccessToken` logs in and retrieves a bearer token for API requests.
- **Payload Generator:**  
  `getBookPayload` dynamically generates book payloads for both positive and negative tests.
- **Reporting:**  
  `attachApiDetails` attaches request and response details to the Playwright HTML report for easy debugging.

---

## Positive Test Scenarios

The following positive tests are implemented in `src/tests/positive/books.spec.ts`:

1. **Create Book:**

   - Sends a POST request to `/books` with a valid payload and token.
   - Verifies status 200, response payload matches request, and checks important headers.

2. **Get Book by ID:**

   - Sends a GET request to `/books/{id}` for the created book.
   - Verifies status 200 and correct book ID in response.

3. **Update Book:**

   - Sends a PUT request to `/books/{id}` with updated data.
   - Verifies status 200 and updated fields in response.

4. **Get All Books:**

   - Sends a GET request to `/books`.
   - Verifies status 200 and that at least one book exists.

5. **Delete Book:**
   - Sends a DELETE request to `/books/{id}`.
   - Verifies status 200 and success message.
   - Confirms deletion by checking that a subsequent GET by ID returns 404.

---

## Negative Test Scenarios

Negative tests are implemented in `src/tests/negative/books-negative.spec.ts` and cover:

- Creating a book with missing or invalid fields.
- Creating a book without authorization.
- Accessing, updating, or deleting a book with an invalid ID.

---

## Running the Tests

**Install dependencies:**

```sh
npm ci
```

**Run all tests:**

```sh
npx playwright test
```

**Run tests for a specific environment:**

```sh
ENV=dev npx playwright test
```

_(On Windows: `set ENV=dev && npx playwright test`)_

---

## Continuous Integration

- On every commit to `main`, all tests are triggered via GitHub Actions.
- The Playwright HTML report is uploaded as an artifact for review.

---

## Reporting

- All API request and response details are attached to the Playwright HTML report for each test.
- Reports are ignored in `.gitignore` and not committed to the repository.

### Example Report

![Playwright HTML Report](./report.png)

---

## Best Practices Followed

- **Environment-driven config** for flexibility.
- **Utility-based** approach for DRY code.
- **Rich reporting** for easy debugging.
- **CI integration** for reliability.
- **Separation of positive and negative tests** for clarity and maintainability.

---

## Author

Abhishek Choudhary
