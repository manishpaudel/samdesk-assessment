# Advent of Code — Red-Nosed Reactor Safety Assessment

## Overview

This project solves the **Red-Nosed Reactor Safety problem** from Advent of Code.  
The reactor generates multiple reports of numeric levels, and the task is to identify which reports are **safe** based on the following rules:

### Part One Rules

1. Levels in a report must be **strictly increasing** or **strictly decreasing**.
2. Adjacent levels must differ by **1 to 3** inclusive.

**Goal:** Count the number of safe reports.

### Part Two Rules (Problem Dampener)

- Same rules as Part One, but now the **reactor allows a single “bad” level to be ignored**.
- If removing **one level** from an unsafe report makes it safe, the report counts as safe.

**Goal:** Count safe reports considering the Problem Dampener.

---

## File Structure

.\
├── part1.js # Part One solution\
├── part2.js # Part Two solution\
├── isReportSafe.js # Reusable safety check functions\
├── getData.js # Contains input data and getFormattedData() parser\
└── README.md # This file

---

## Description of Each File

### 1. `isReportSafe.js`

- Exports `isReportSafe(levels: number[])`
- Checks if a given array of levels is safe according to Part One rules.
- Used by both Part One and Part Two logic.
- Keeps the core validation logic **modular and reusable**.

---

### 2. `getData.js`

- Contains the full puzzle input copied from Advent of Code.
- Parses the data into an array of strings (one per report).
- Exports the function `getFormattedData()` which returns the parsed array for easy import.

---

### 3. `part1.js`

- Imports `isReportSafe` and `getFormattedData`.
- Iterates through all reports and counts those that are safe **without removing any levels**.
- Outputs the number of safe reports for Part One.

---

### 4. `part2.js`

- Imports `isReportSafe` and `getFormattedData`.
- Adds logic for the **Problem Dampener**:
  - For each report, attempts removing **one level at a time** to see if the report becomes safe.
- Counts all reports safe with or without the removal.
- Outputs the number of safe reports for Part Two.

---

## How to Run

1. Make sure you are using **Node.js v12+** (CommonJS supported).
2. Install dependencies if needed (no external packages are required).
3. Run Part One:

```bash
node part1.js
```

4. Run Part Two:

```bash
node part2.js
```

You should see outputs similar to:

```
Part 1 — Safe reports: 123
Part 2 — Safe reports with Dampener: 456
```

## Example Usage

```JavaScript
const isReportSafe = require('./isReportSafe.js');
import getFormattedData = require('./getData.js');

const reports = await getFormattedData();
const safeReports = reports.filter(report => isReportSafe(report.split(' ').map(Number)));
console.log(`Safe reports: ${safeReports.length}`);
```

## Key Features

- **Modular**: Core safety logic separated in isReportSafe.js.

- **Readable**: Clear naming, and structured functions.

- **Reusable**: Both Part One and Part Two solutions reuse the same validation logic.

## Author Notes

- Used functional and declarative style for clarity.

- Ensured edge cases (equal numbers, differences > 3) are handled.

- The “Problem Dampener” logic is implemented efficiently with Array.filter to simulate removing one level.
