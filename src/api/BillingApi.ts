import type { APIResponse } from '@playwright/test';
import type { InvoiceStatus } from '../models/energy.models';
import { BaseApiClient } from './BaseApiClient';

export class BillingApi extends BaseApiClient {
  listInvoices(status?: InvoiceStatus): Promise<APIResponse> {
    return this.get('/api/invoices', status ? { status } : undefined);
  }

  payInvoice(invoiceId: string): Promise<APIResponse> {
    return this.post(`/api/invoices/${encodeURIComponent(invoiceId)}/pay`);
  }
}
