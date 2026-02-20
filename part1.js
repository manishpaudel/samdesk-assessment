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
 * Counts safe reports using Part One rules
 * @param {string[]} reports - array of report strings
 * @returns {number} safe report count
 */
const countSafeReports = (reports) => {
  let safeCount = 0;

  for (const report of reports) {
    const levels = report.split(' ').map(Number);
    if (isReportSafe(levels)) safeCount++;
  }

  return safeCount;
};

const result = countSafeReports(reports);
console.log(`Part 1 — Safe reports: ${result}`);