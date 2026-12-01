import { test as base, expect } from '@playwright/test';
import { RestfulBookerClient } from '../helpers/restful-booker.client';

interface ApiFixtures {
  booker: RestfulBookerClient;
}

export const test = base.extend<ApiFixtures>({
  booker: async ({ request }, use) => {
    await use(new RestfulBookerClient(request));
  },
});

export { expect };
