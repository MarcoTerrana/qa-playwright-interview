export type InvoiceStatus = 'da pagare' | 'pagata';

export interface Invoice {
  id: string;
  period: string;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
}

export interface Meter {
  id: string;
  type: 'luce' | 'gas';
  address: string;
  consumptionKwh: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
}

export interface ApiError {
  message: string;
}
