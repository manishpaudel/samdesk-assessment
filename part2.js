const isReportSafe = require("./isReportSafe");

const reports = [
  '7 6 4 2 1',
  '1 2 7 8 9',
  '9 7 6 2 1',
  '1 3 2 4 5',
  '8 6 4 4 1',
  '1 3 6 7 9',
];

/**
 * Part Two: Check if a report is safe after removing one level
 * @param {string} report - a string of numbers separated by spaces
 * @returns {boolean}
 */
const isReportSafeWithDampener = (report) => {
  const levels = report.split(' ').map(Number);

  // Already safe
  if (isReportSafe(levels)) return true;

  // Try removing each level once
  for (let i = 0; i < levels.length; i++) {
    // Remove current level keeping other intact
    const modifiedLevels = levels.filter((_, index) => index !== i);
    if (isReportSafe(modifiedLevels)) return true;
  }

  return false;
};

/**
 * Counts safe reports with the Problem Dampener
 * @param {string[]} reports
 * @returns {number} safe count
 */
const countSafeReportsWithDampener = (reports) => {
  let safeCount = 0;

  for (const report of reports) {
    if (isReportSafeWithDampener(report)) safeCount++;
  }

  return safeCount;
};

const result = countSafeReportsWithDampener(reports);
console.log(`Part 2 — Safe reports with Dampener: ${result}`);