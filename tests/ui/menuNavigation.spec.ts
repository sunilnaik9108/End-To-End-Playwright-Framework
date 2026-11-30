import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { credentials } from '../../test-data/credentials';

test('MENU_001 - Verify opening and closing side menu @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify Inventory page
    await expect(inventoryPage.productsHeading).toBeVisible();

    // Open side menu
    await inventoryPage.openMenu();

    // Verify menu options are visible
    await expect(inventoryPage.logoutLink).toBeVisible();
    await expect(inventoryPage.allItemsLink).toBeVisible();

    // Close side menu
    await inventoryPage.closeMenu();

    // Verify menu is closed
    await expect(inventoryPage.logoutLink).toBeHidden();
});

test('MENU_002 - Verify All Items navigation @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify Inventory page
    await expect(inventoryPage.productsHeading).toBeVisible();

    // Open side menu
    await inventoryPage.openMenu();

    // Click All Items
    await inventoryPage.clickAllItems();

    // Verify Inventory page is displayed
    await expect(inventoryPage.productsHeading).toBeVisible();

    // Verify all 6 products are displayed
    await expect(inventoryPage.productItems).toHaveCount(6);
});

test('MENU_003 - Verify About navigation @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify Inventory page
    await expect(inventoryPage.productsHeading).toBeVisible();

    // Open side menu
    await inventoryPage.openMenu();

    // Click About
    await inventoryPage.clickAbout();

    // Verify navigation to Sauce Labs website
    await expect(page).toHaveURL(/saucelabs\.com/);
});

test('MENU_004 - Verify Logout from side menu @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify Inventory page
    await expect(inventoryPage.productsHeading).toBeVisible();

    // Logout from side menu
    await inventoryPage.logout();

    // Verify redirection to login page
    await expect(page).toHaveURL(/saucedemo\.com/);
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
});