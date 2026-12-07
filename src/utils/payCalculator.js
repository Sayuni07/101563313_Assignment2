// Pure calculation logic, kept separate from the UI so it is easy to test and explain.

export const REGULAR_HOURS_LIMIT = 40;
export const OVERTIME_MULTIPLIER = 1.5;

/**
 * Converts a text field value into a number.
 * Returns null when the field is empty or is not a valid number.
 */
export function parseNumber(text) {
  if (text === null || text === undefined) return null;
  const trimmed = String(text).trim();
  if (trimmed === '') return null;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
}

/**
 * Validates the three inputs.
 * Returns an object of error messages; an empty object means the input is valid.
 * Tax rate is entered as a percentage (e.g. 13 for 13%).
 */
export function validateInputs(hoursText, rateText, taxText) {
  const errors = {};
  const hours = parseNumber(hoursText);
  const rate = parseNumber(rateText);
  const tax = parseNumber(taxText);

  if (hours === null) errors.hours = 'Enter the number of hours worked.';
  else if (hours < 0) errors.hours = 'Hours cannot be negative.';

  if (rate === null) errors.rate = 'Enter a valid hourly rate.';
  else if (rate < 0) errors.rate = 'Hourly rate cannot be negative.';

  if (tax === null) errors.tax = 'Enter a valid tax rate.';
  else if (tax < 0 || tax > 100) errors.tax = 'Tax rate must be between 0 and 100.';

  return errors;
}

/**
 * Calculates pay using the assignment rules:
 *  - hours <= 40: pay = hours x rate, overtime = 0
 *  - hours > 40:  pay = 40 x rate, overtime = (hours - 40) x rate x 1.5
 *  - total = pay + overtime
 *  - tax = pay x tax_rate
 * taxRatePercent is a percentage (13 means 13%).
 */
export function calculatePay(hours, hourlyRate, taxRatePercent) {
  let pay;
  let overtimePay;

  if (hours <= REGULAR_HOURS_LIMIT) {
    pay = hours * hourlyRate;
    overtimePay = 0;
  } else {
    pay = REGULAR_HOURS_LIMIT * hourlyRate;
    overtimePay = (hours - REGULAR_HOURS_LIMIT) * hourlyRate * OVERTIME_MULTIPLIER;
  }

  const totalPay = pay + overtimePay;
  const tax = pay * (taxRatePercent / 100);

  return { pay, overtimePay, totalPay, tax };
}

export function formatMoney(value) {
  return '$' + value.toFixed(2);
}
