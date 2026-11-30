
import { test, expect } from '@playwright/test';

test('AUTH_SESSION_001 - Verify unauthenticated user cannot access inventory', async ({ page }) => {

    // Navigate directly to protected inventory page
    await page.goto('/inventory.html');

    // Verify application redirects user to login page
    await expect(page).toHaveURL(/saucedemo\.com\/$/);

    // Verify login form is visible
    await expect(page.getByTestId('login-button')).toBeVisible();

    // Verify username field is visible
    await expect(page.getByTestId('username')).toBeVisible();

});


test('AUTH_SESSION_002 - Verify invalid session cannot access inventory', async ({ browser }) => {

    // Create browser context with an invalid session cookie
    const context = await browser.newContext({
        storageState: {
            cookies: [
                {
                    name: 'session- expired',
                    value: 'invalid-session-token',
                    domain: 'www.saucedemo.com',
                    path: '/',
                    expires: -1,
                    httpOnly: true,
                    secure: true,
                    sameSite: 'Lax'
                }
            ],
            origins: []
        }
    });

    const page = await context.newPage();

    try {

        // Navigate to protected inventory page
        await page.goto('/inventory.html');

        // Verify user is redirected to login
        await expect(page).toHaveURL(/saucedemo\.com\/$/);

        // Verify login button is visible
        await expect(page.getByTestId('login-button')).toBeVisible();

    } finally {
        await context.close();
    }

});


test('AUTH_SESSION_003 - Verify logged out user cannot access inventory', async ({ page }) => {

    // Login
    await page.goto('/');

    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    await expect(page).toHaveURL(/inventory\.html/);

    // Open menu
    await page.locator('#react-burger-menu-btn').click();

    // Logout
    await page.locator('#logout_sidebar_link').click();

    // Verify login page
    await expect(page.getByTestId('login-button')).toBeVisible();

    // Try accessing inventory again
    await page.goto('/inventory.html');

    // Verify redirect to login
    await expect(page).toHaveURL(/saucedemo\.com\/$/);

    await expect(page.getByTestId('login-button')).toBeVisible();

});
