import { test, expect } from '../../src/fixtures/energyFixtures';
import { formatCurrency } from '../../src/utils/currency.utils';

test('il cliente accede e visualizza forniture e fatture', async ({ authenticatedSupplies }) => {
  await expect(authenticatedSupplies.header.brand).toBeVisible();
  await expect(authenticatedSupplies.heading).toContainText('Mario Rossi');
  await expect(authenticatedSupplies.meterItems).toHaveCount(2);
  await expect(authenticatedSupplies.invoiceRows).toHaveCount(3);
  await expect(authenticatedSupplies.invoiceStatus('INV-2025-001')).toHaveText('da pagare');
  await expect(authenticatedSupplies.invoiceAmount('INV-2025-001')).toHaveText(formatCurrency(68.42));
});

test('il cliente paga una fattura e lo stato viene aggiornato', async ({ authenticatedSupplies }) => {
  await authenticatedSupplies.payInvoice('INV-2025-001');

  await expect(authenticatedSupplies.message).toHaveText('Pagamento completato');
  await expect(authenticatedSupplies.invoiceStatus('INV-2025-001')).toHaveText('pagata');
  await expect(authenticatedSupplies.invoicePaymentButton('INV-2025-001')).toHaveCount(0);
});

test('il cliente vede il messaggio di errore con credenziali non valide', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.signIn(
    process.env.ENERGY_EMAIL ?? 'cliente@energy.test',
    'password-errata',
  );

  await expect(loginPage.errorMessage).toHaveText('Credenziali non valide');
});

test.fixme('challenge UI: filtrare le fatture pagate e verificare righe e assenza di azioni', async ({
  authenticatedSupplies,
}) => {
  await authenticatedSupplies.filterInvoices('pagata');

  // Completa le asserzioni usando i metodi POM per stato e azione di pagamento.
  await expect(authenticatedSupplies.invoiceRows).not.toHaveCount(0);
});
