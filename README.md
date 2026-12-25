# E-Commerce Automation Framework

## Project Overview

This project is an automated testing framework developed using Playwright and TypeScript.

The framework follows the Page Object Model (POM) design pattern and uses custom fixtures to improve test reusability and maintainability.

It also supports data-driven testing using JSON test data and includes multiple reporting options to generate detailed test execution reports.

## Key Features

- **Page Object Model (POM):** Separates page locators and actions from test scripts.
- **Custom Fixtures:** Provides reusable page objects and test dependencies.
- **Data-Driven Testing:** Uses JSON files to manage test data and execute multiple test scenarios.
- **Faker Integration:** Includes utility functions for generating random test data.
- **Multiple Reporting:** Supports HTML, Allure, JSON, and JUnit reports.
- **Screenshot on Failure:** Captures screenshots when a test fails.
- **Trace and Video:** Configured for debugging test execution and failures.
- **Environment Configuration:** Uses environment variables to manage application configuration.

## Technologies Used

- **Playwright:** Browser automation and end-to-end testing.
- **TypeScript:** Programming language used to develop test scripts.
- **Node.js:** JavaScript runtime environment.
- **Faker:** Generates random test data.
- **Allure:** Generates detailed test execution reports.
- **Git:** Version control.

## Project Structure

```text
My-Ecommerce-Framework/
│
├── api/
│   ├── apiEndpoints.ts
│   ├── apiHelper.ts
│   └── apiRequest.ts
│
├── fixtures/
│   └── baseFixture.ts
│
├── pages/
│   ├── homePage.ts
│   └── loginPage.ts
│
├── test/
│   └── loginTest.spec.ts
│
├── test-data/
│   └── loginData.json
│
├── utils/
│   └── testDataGenerator.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

**Note:** The API folder currently contains placeholder files for future API framework implementation.

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Project Directory

```bash
cd My-Ecommerce-Framework
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory and configure the application URL:

```env
WEBSITE_URL=<your-application-url>
```

### 5. Install Playwright Browsers

```bash
npx playwright install chromium
```

## Test Execution

### Run All Tests

```bash
npx playwright test
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Run a Specific Test File

```bash
npx playwright test test/loginTest.spec.ts
```

## Test Reports

This framework supports multiple reporting formats.

### 1. HTML Report

```bash
npx playwright show-report
```

### 2. Allure Report

Generate the Allure report:

```bash
npx allure generate ./allure-results
```

Open the report:

```bash
npx allure open ./allure-report
```

### 3. JSON Report

The JSON report is generated at:

```text
reports/json/result.json
```

### 4. JUnit Report

The JUnit report is generated at:

```text
reports/junit/result.xml
```

## Author

Developed as a practical project to demonstrate skills in software testing and test automation using Playwright and TypeScript.