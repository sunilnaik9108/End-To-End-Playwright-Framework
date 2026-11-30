
import { test as base } from '@playwright/test';
import { APIHelper } from '../utils/APIHelper';
import { API_CONFIG } from '../test-data/apiConfig';

// Define custom fixture type
type APIFixtures = {
    apiHelper: APIHelper;
};

// Create custom API fixture
export const test = base.extend<APIFixtures>({

    request: async ({ playwright }, use) => {

        const request = await playwright.request.newContext({
            timeout: API_CONFIG.timeout,
            extraHTTPHeaders: API_CONFIG.headers
        });

        await use(request);

        await request.dispose();
    },

    apiHelper: async ({ request }, use) => {

        const apiHelper = new APIHelper(request);

        await use(apiHelper);

    }

});

// Export expect
export { expect } from '@playwright/test';
