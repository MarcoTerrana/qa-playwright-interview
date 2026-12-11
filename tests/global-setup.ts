import { request, type FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig): Promise<void> {
  const baseURL = config.projects[0].use.baseURL;
  if (typeof baseURL !== 'string') {
    throw new Error('Playwright baseURL must be configured for the Energy demo server');
  }

  const context = await request.newContext({ baseURL });
  try {
    const response = await context.post('/__test/reset');
    if (!response.ok()) {
      throw new Error(`Could not reset demo data (HTTP ${response.status()})`);
    }
  } finally {
    await context.dispose();
  }
}

export default globalSetup;
