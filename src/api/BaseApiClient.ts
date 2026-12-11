import type { APIRequestContext, APIResponse } from '@playwright/test';

export class BaseApiClient {
  constructor(protected readonly request: APIRequestContext) {}

  protected get(path: string, params?: Record<string, string>): Promise<APIResponse> {
    return this.request.get(path, { params });
  }

  protected post(path: string): Promise<APIResponse> {
    return this.request.post(path);
  }
}
