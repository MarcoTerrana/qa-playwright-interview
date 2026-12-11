import { test, expect } from '../../src/fixtures/energyFixtures';
import type { ApiError } from '../../src/models/energy.models';

test('una fattura già pagata resta coerente tra API e area clienti', async ({
  billingApi,
  authenticatedSupplies,
}) => {
  const response = await billingApi.payInvoice('INV-2025-002');

  expect(response.status()).toBe(409);
  const body = await response.json() as ApiError;
  expect(body.message).toBe('Fattura già pagata');
  await expect(authenticatedSupplies.invoiceStatus('INV-2025-002')).toHaveText('pagata');
  await expect(authenticatedSupplies.invoicePaymentButton('INV-2025-002')).toHaveCount(0);
});
