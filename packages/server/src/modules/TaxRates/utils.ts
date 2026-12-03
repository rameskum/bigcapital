/**
 * Get inclusive tax amount.
 * @param {number} amount
 * @param {number} taxRate
 * @returns {number}
 */
export const getInclusiveTaxAmount = (amount: number, taxRate: number) => {
  return (amount * taxRate) / (100 + taxRate);
};

/**
 * Get exclusive tax amount.
 * @param {number} amount
 * @param {number} taxRate
 * @returns {number}
 */
export const getExlusiveTaxAmount = (amount: number, taxRate: number) => {
  return (amount * taxRate) / 100;
};

/**
 * Formats a tax rate as a percentage without needless trailing zeros,
 * e.g. 13 -> "13%", 4.7 -> "4.7%", 4.75 -> "4.75%".
 * @param {number | string} taxRate - The rate, a number or a database decimal string.
 * @returns {string}
 */
export const formatTaxRatePercentage = (taxRate: number | string): string => {
  return `${Number(Number(taxRate).toFixed(4))}%`;
};

/**
 * Builds the printed label of a tax line, e.g. "HST (13%)".
 * @param {string} name - The tax rate name.
 * @param {number | string} taxRate - The tax rate.
 * @returns {string}
 */
export const getTaxRateLabel = (
  name: string,
  taxRate: number | string,
): string => {
  return `${name} (${formatTaxRatePercentage(taxRate)})`;
};
