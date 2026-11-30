
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('FIXTURE_003 - Authenticate user and save storage state', async ({ page }) => {

    // Navigate to SauceDemo
    await page.goto('/');

    // Enter credentials
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');

    // Click login
    await page.getByTestId('login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory\.html/);

    // Save authenticated browser state
    await page.context().storageState({ path: authFile });

});
