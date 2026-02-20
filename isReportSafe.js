/**
 * Determines if a report is safe based on:
 * 1. Strictly increasing OR strictly decreasing
 * 2. Adjacent differences between 1 and 3
 * @param {number[]} levels - array of numbers
 * @returns {boolean}
 */
const isReportSafe = (levels) => {
  let increasing = true;
  let decreasing = true;

  for (let i = 1; i < levels.length; i++) {
    const current = levels[i];
    const previous = levels[i - 1];
    const diff = current - previous;
    const absDiff = Math.abs(diff);

    if (absDiff < 1 || absDiff > 3) {
      return false;
    }

    if (current <= previous) increasing = false;
    if (current >= previous) decreasing = false;
  }

  return increasing || decreasing;
};

module.exports = isReportSafe;