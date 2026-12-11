import { test, expect } from '../../src/fixtures/energyFixtures';

test('challenge UI: il valore della fattura resta leggibile dopo aver aperto la modale', async ({
  page,
  authenticatedSupplies,
}, testInfo) => {
  await page.getByRole('button', { name: 'Apri avviso' }).click();

  const invoiceAmount = authenticatedSupplies.invoiceAmount('INV-2025-001');
  await page.screenshot({
    path: testInfo.outputPath('modal-overlay.png'),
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

  expect(valueIsReadable, 'la modale copre il valore della fattura').toBe(true);
  await expect(invoiceAmount).toHaveText('68,42 €');
});
