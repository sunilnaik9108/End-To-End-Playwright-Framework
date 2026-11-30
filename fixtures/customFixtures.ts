
import { test as base, Page } from '@playwright/test';

type CustomFixtures = {
    customPage: Page;
    loggedInPage: Page;

    standardUserPage: Page;
    problemUserPage: Page;
    performanceUserPage: Page;
};

export const test = base.extend<CustomFixtures>({

    // Custom page fixture
    customPage: async ({ page }, use) => {

        console.log('Custom page fixture setup started');

        await page.goto('/');

        try {
            await use(page);
        } finally {
            console.log('Custom page fixture teardown completed');
        }
    },

    // Existing login fixture
    loggedInPage: async ({ page }, use) => {

        console.log('Login fixture setup started');

        await page.goto('/');

        await page.getByTestId('username').fill('standard_user');
        await page.getByTestId('password').fill('secret_sauce');
        await page.getByTestId('login-button').click();

        await page.waitForURL('**/inventory.html');

        try {
            await use(page);
        } finally {
            console.log('Login fixture teardown completed');
        }
    },

    // Standard user authentication fixture
    standardUserPage: async ({ browser }, use) => {

        const context = await browser.newContext({
            storageState: 'playwright/.auth/standard-user.json'
        });

        const page = await context.newPage();

        try {
            await use(page);
        } finally {
            await context.close();
        }
    },

    // Problem user authentication fixture
    problemUserPage: async ({ browser }, use) => {

        const context = await browser.newContext({
            storageState: 'playwright/.auth/problem-user.json'
        });

        const page = await context.newPage();

        try {
            await use(page);
        } finally {
            await context.close();
        }
    },

    // Performance user authentication fixture
    performanceUserPage: async ({ browser }, use) => {

        const context = await browser.newContext({
            storageState: 'playwright/.auth/performance-user.json'
        });

        const page = await context.newPage();

        try {
            await use(page);
        } finally {
            await context.close();
        }
    }

});

export { expect } from '@playwright/test';
