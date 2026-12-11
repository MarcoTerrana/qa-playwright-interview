import type { Locator, Page } from '@playwright/test';
import type { InvoiceStatus } from '../models/energy.models';
import { BasePage } from './BasePage';

export class SuppliesPage extends BasePage {
  readonly heading: Locator;
  readonly meterItems: Locator;
  readonly invoiceStatusFilter: Locator;
  readonly invoiceRows: Locator;
  readonly message: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /Benvenuto/ });
    this.meterItems = page.locator('#meter-list li');
    this.invoiceStatusFilter = page.getByLabel('Filtra per stato');
    this.invoiceRows = page.locator('#invoice-list tr');
    this.message = page.getByRole('status');
  }

  async filterInvoices(status: 'tutte' | InvoiceStatus): Promise<void> {
    await this.invoiceStatusFilter.selectOption(status);
  }

  async payInvoice(invoiceId: string): Promise<void> {
    await this.invoicePaymentButton(invoiceId).click();
  }

  invoiceRow(invoiceId: string): Locator {
    return this.page.getByRole('row').filter({ hasText: invoiceId });
  }

  invoiceStatus(invoiceId: string): Locator {
    return this.invoiceRow(invoiceId).getByRole('cell').nth(4);
  }

  invoiceAmount(invoiceId: string): Locator {
    return this.invoiceRow(invoiceId).getByRole('cell').nth(2);
  }

  invoicePaymentButton(invoiceId: string): Locator {
    return this.invoiceRow(invoiceId).getByRole('button', { name: `Paga ${invoiceId}` });
  }
}
