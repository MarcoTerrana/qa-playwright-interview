import { test, expect } from '../../src/fixtures/energyFixtures';
import type { ApiError, Invoice } from '../../src/models/energy.models';

test('autenticazione API restituisce il cliente atteso', async ({ request }) => {
  const response = await request.post('/api/session', {
    data: {
      email: process.env.ENERGY_EMAIL ?? 'cliente@energy.test',
      password: process.env.ENERGY_PASSWORD ?? 'Energy2025!',
    },
  });

  expect(response.status()).toBe(200);
  await expect(response).toBeOK();
  expect(await response.json()).toEqual({
    customer: { id: 'CUS-1001', name: 'Mario Rossi' },
  });
});

test('credenziali errate non autenticano il cliente', async ({ request }) => {
  const response = await request.post('/api/session', {
    data: { email: 'cliente@energy.test', password: 'errata' },
  });

  expect(response.status()).toBe(401);
  expect(await response.json()).toEqual({ message: 'Credenziali non valide' });
});

test('il filtro API restituisce fatture pagate', async ({ billingApi }) => {
  const response = await billingApi.listInvoices('pagata');

  await expect(response).toBeOK();
  const invoices = await response.json() as Invoice[];
  expect(invoices).toEqual(expect.arrayContaining([
    expect.objectContaining({ id: 'INV-2025-002', status: 'pagata' }),
  ]));
  expect(invoices.every((invoice) => invoice.status === 'pagata')).toBe(true);
});

test('il pagamento cambia lo stato e un secondo pagamento è rifiutato', async ({ billingApi }) => {
  const payment = await billingApi.payInvoice('INV-2025-003');
  expect(payment.status()).toBe(200);
  expect(await payment.json()).toEqual({ id: 'INV-2025-003', status: 'pagata' });

  const duplicatePayment = await billingApi.payInvoice('INV-2025-003');
  expect(duplicatePayment.status()).toBe(409);
  expect(await duplicatePayment.json()).toEqual({ message: 'Fattura già pagata' });
});

test('una fattura inesistente restituisce 404', async ({ billingApi }) => {
  const response = await billingApi.payInvoice('INV-inesistente');

  expect(response.status()).toBe(404);
  const body = await response.json() as ApiError;
  expect(body.message).toBe('Fattura non trovata');
});

test.fixme('challenge API: verificare payload e status di un secondo pagamento', async ({ billingApi }) => {
  // Verifica il rifiuto della fattura già pagata INV-2025-002 e il payload d'errore.
  const response = await billingApi.payInvoice('INV-2025-002');
  expect(response.status()).toBe(409);
});
