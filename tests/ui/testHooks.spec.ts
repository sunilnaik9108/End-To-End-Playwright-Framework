
import { test, expect } from '@playwright/test';

test.describe('Test Hooks Demo', () => {

    test.beforeAll(async () => {
        console.log('Before All: Executed once');
    });

    test.beforeEach(async ({ page }) => {
        console.log('Before Each: Navigating to login page');
        await page.goto('/');
    });


    test.afterEach(async ({ page }) => {
        console.log('After Each: Test execution completed');
    });


    test.afterAll(async () => {
        console.log('After All: All tests completed');
    });



    test('HOOK_001 - Verify login page', async ({ page }) => {
        await expect(page).toHaveURL(/saucedemo/);
    });

    test('HOOK_002 - Verify page title', async ({ page }) => {
        await expect(page).toHaveTitle('Swag Labs');
    });

    test('HOOK_003 - Verify login button', async ({ page }) => {
        await expect(page.locator('#login-button')).toBeVisible();
    });

});
