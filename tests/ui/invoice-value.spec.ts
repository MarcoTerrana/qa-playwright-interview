import { test, expect } from '../../src/fixtures/energyFixtures';

test('il cliente verifica il valore della fattura', async ({
  page,
  authenticatedSupplies,
}, testInfo) => {
  await page.getByRole('button', { name: 'Aggiorna lista' }).click();

  const invoiceAmount = authenticatedSupplies.invoiceAmount('INV-2025-001');
  await page.screenshot({
    path: testInfo.outputPath('invoice-value.png'),
    fullPage: true,
  });

  const valueIsReadable = await invoiceAmount.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const topElement = document.elementFromPoint(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
    );
    return topElement === element || element.contains(topElement);
  });
  await expect(valueIsReadable).toBe(true);
});
