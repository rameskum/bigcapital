import { transformInvoiceToPdfTemplate } from '../utils';
import { SaleInvoiceTaxEntryTransformer } from './SaleInvoiceTaxEntry.transformer';

/**
 * Transforms the tax lines of an invoice the same way the invoice query does.
 */
const transformTaxes = (isInclusiveTax = false) => {
  const transformer = new SaleInvoiceTaxEntryTransformer();
  transformer.setContext({} as any);
  transformer.setOptions({
    subtotal: 3200,
    isInclusiveTax,
    currencyCode: 'CAD',
  });
  // MySQL returns decimal columns as strings.
  return transformer.work([
    {
      id: 1,
      rate: '13.00',
      taxRate: { name: 'HST', code: 'HST', rate: '13.00' },
    },
  ]);
};

describe('SaleInvoiceTaxEntryTransformer', () => {
  it('labels the tax line with its name and rate', () => {
    const [tax] = transformTaxes();

    expect(tax.name).toBe('HST');
    expect(tax.label).toBe('HST (13%)');
    expect(tax.taxRateAmount).toBe(416);
  });

  it('prints the tax rate next to the tax name on the invoice PDF', () => {
    const { taxes } = transformInvoiceToPdfTemplate({
      entries: [],
      taxes: transformTaxes(),
      customer: {},
    } as any);

    expect(taxes).toEqual([{ label: 'HST (13%)', amount: '416.00' }]);
  });
});
