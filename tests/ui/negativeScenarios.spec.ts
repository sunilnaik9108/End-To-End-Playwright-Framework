import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('NEGATIVE_001 - Verify login with invalid username @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Enter invalid username and valid password
    await loginPage.login(
        'invalid_user',
        'secret_sauce'
    );

    // Verify error message
    await expect(loginPage.errorMessage).toBeVisible();

    // Verify error message text
    await expect(loginPage.errorMessage).toContainText(
        'Username and password do not match'
    );

    // Verify user remains on login page
    await expect(loginPage.loginButton).toBeVisible();
});

test('NEGATIVE_002 - Verify login with invalid password @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Enter valid username and invalid password
    await loginPage.login(
        'standard_user',
        'wrong_password'
    );

    // Verify error message
    await expect(loginPage.errorMessage).toBeVisible();

    // Verify error message text
    await expect(loginPage.errorMessage).toContainText(
        'Username and password do not match'
    );

    // Verify user remains on login page
    await expect(loginPage.loginButton).toBeVisible();
});

test('NEGATIVE_003 - Verify login with empty username and password @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Click login without entering credentials
    await loginPage.login('', '');

    // Verify error message
    await expect(loginPage.errorMessage).toBeVisible();

    // Verify error message text
    await expect(loginPage.errorMessage).toContainText(
        'Username is required'
    );

    // Verify user remains on login page
    await expect(loginPage.loginButton).toBeVisible();
});

test('NEGATIVE_004 - Verify locked-out user cannot log in @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Login with locked-out user credentials
    await loginPage.login('locked_out_user', 'secret_sauce');

    // Verify error message is visible
    await expect(loginPage.errorMessage).toBeVisible();

    // Verify locked-out error message
    await expect(loginPage.errorMessage).toContainText(
        'Sorry, this user has been locked out.'
    );

    // Verify user remains on login page
    await expect(loginPage.loginButton).toBeVisible();
});