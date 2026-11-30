import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { credentials } from '../../test-data/credentials';

test('SORT_001 - Verify products sorted by Name A to Z @smoke @regression', async ({ page }) => {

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

    // Select Name (A to Z)
    await inventoryPage.sortProducts('Name (A to Z)');

    // Verify selected sorting option
    await expect(inventoryPage.sortDropdown).toHaveValue('az');

    // Get product names after sorting
    const productNames = await inventoryPage.productNames.allTextContents();

    // Verify products are sorted alphabetically
    const sortedProductNames = [...productNames].sort((a, b) =>
        a.localeCompare(b)
    );

    expect(productNames).toEqual(sortedProductNames);
});

test('SORT_002 - Verify products sorted by Name Z to A @smoke @regression', async ({ page }) => {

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

    // Select Name (Z to A)
    await inventoryPage.sortProducts('Name (Z to A)');

    // Get product names after sorting
    const productNames = await inventoryPage.productNames.allTextContents();

    // Verify products are sorted in reverse alphabetical order
    const sortedProductNames = [...productNames].sort((a, b) =>
        b.localeCompare(a)
    );

    expect(productNames).toEqual(sortedProductNames);
});

test('SORT_003 - Verify products sorted by Price Low to High and High to Low @smoke @regression', async ({ page }) => {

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

    // Select Price (low to high)
    await inventoryPage.sortProducts('Price (low to high)');

    // Get product prices
    const lowToHighPrices = await inventoryPage.productPrices.allTextContents();

    // Convert prices from string to numbers
    const actualLowToHigh = lowToHighPrices.map(price =>
        Number(price.replace('$', ''))
    );

    // Verify low to high order
    const expectedLowToHigh = [...actualLowToHigh].sort((a, b) => a - b);

    expect(actualLowToHigh).toEqual(expectedLowToHigh);

    // Select Price (high to low)
    await inventoryPage.sortProducts('Price (high to low)');

    // Get product prices
    const highToLowPrices = await inventoryPage.productPrices.allTextContents();

    // Convert prices from string to numbers
    const actualHighToLow = highToLowPrices.map(price =>
        Number(price.replace('$', ''))
    );

    // Verify high to low order
    const expectedHighToLow = [...actualHighToLow].sort((a, b) => b - a);

    expect(actualHighToLow).toEqual(expectedHighToLow);
});