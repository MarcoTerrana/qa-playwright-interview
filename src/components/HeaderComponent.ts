import type { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly brand: Locator;

  constructor(page: Page) {
    this.brand = page.getByRole('banner').getByText('Energy', { exact: true });
  }
}
