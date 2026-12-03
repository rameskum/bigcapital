import { formatTaxRatePercentage, getTaxRateLabel } from './utils';

describe('formatTaxRatePercentage', () => {
  it.each([
    [13, '13%'],
    ['13.00', '13%'],
    [4.7, '4.7%'],
    ['4.70', '4.7%'],
    [4.75, '4.75%'],
    [0, '0%'],
  ])('formats %p as %p', (rate, expected) => {
    expect(formatTaxRatePercentage(rate)).toBe(expected);
  });
});

describe('getTaxRateLabel', () => {
  it('appends the rate to the tax name', () => {
    expect(getTaxRateLabel('HST', '13.00')).toBe('HST (13%)');
  });
});
