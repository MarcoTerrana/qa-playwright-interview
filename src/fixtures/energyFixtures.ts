import { test as base, expect } from '@playwright/test';
import { BillingApi } from '../api/BillingApi';
import { LoginPage } from '../pages/LoginPage';
import { SuppliesPage } from '../pages/SuppliesPage';

type EnergyFixtures = {
  loginPage: LoginPage;
  suppliesPage: SuppliesPage;
  billingApi: BillingApi;
  authenticatedSupplies: SuppliesPage;
};

export const test = base.extend<EnergyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  suppliesPage: async ({ page }, use) => {
    await use(new SuppliesPage(page));
  },
  billingApi: async ({ request }, use) => {
    await use(new BillingApi(request));
  },
  authenticatedSupplies: async ({ loginPage, suppliesPage }, use) => {
    await loginPage.open();
    await loginPage.signIn(
      process.env.ENERGY_EMAIL ?? 'cliente@energy.test',
      process.env.ENERGY_PASSWORD ?? 'Energy2025!',
    );
    await expect(suppliesPage.heading).toBeVisible();
    await use(suppliesPage);
  },
});

export { expect };
