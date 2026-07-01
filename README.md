# Project: Prove It Works

An implementation of a multi-functional application containing a standard math calculator and a full-featured Mortgage Calculator. This project is built using React and compiled with Webpack, following a strict Test-Driven Development (TDD) methodology.

## Project Objectives

* **Test-Driven Development:** Practiced the "Red-Green-Refactor" development cycle.
* **Comprehensive Unit Testing:** Hand-wrote assertions for individual functional calculations using Mocha and Chai.
* **End-to-End Testing:** Covered critical browser user flows and visual UI layouts using Playwright.
* **Full Automation:** Wired comprehensive pre-test automation scripts to handle builds dynamically before executing verification checks.

---

## Features

* **Standard Calculator Module:** Handles standard `add`, `subtract`, `multiply`, and `divide` arithmetic operations behind an isolated ES6 class.
* **Mortgage Calculator Module:** Accurately processes custom loan packages based on four core user criteria (Principal, Interest Rate, Loan Term, and Payment Frequency Period).
* **Interactive React UI Components:** A sleek browser-based UI containing reactive user inputs, dropdown selectors, and calculated numeric outputs.

---

## Testing Framework & Coverage

The test matrix consists of **20 tests** split cleanly between low-level structural assertions and visual browser validations.

### 1. Unit Tests (Mocha & Chai)
* **Calculator Suite (8 Tests):** Ensures every math method exists and computes answers accurately.
* **Mortgage Suite (4 Tests):** Validates class instantiation, function structural visibility, value production, and accurate calculations against fixed mathematical benchmarks.

### 2. End-to-End Tests (Playwright)
* **UI Elements Integrity (7 Tests):** Verifies correct header rendering, presence of specific named interactive input boxes (`principal`, `interestRate`, `loanTerm`), dropdown availability, option ranges, and submit configurations.
* **Integration Simulation (1 Test):** Runs a headless Chromium instance, populates values into form inputs, clicks calculate, and tests the page's structural DOM update for correct output tracking.

---

## Getting Started

### Prerequisites
Ensure you have Node.js installed on your local environment.

### Installation
Clone the repository and install the development dependencies:
```bash
npm install