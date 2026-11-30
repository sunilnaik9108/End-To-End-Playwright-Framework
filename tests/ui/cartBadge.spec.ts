import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { credentials } from '../../test-data/credentials';
import { CartPage } from '../../pages/CartPage';

test('CART_BADGE_001 - Verify cart badge is hidden when cart is empty @smoke @regression', async ({ page }) => {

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

    // Verify cart badge is hidden
    await expect(inventoryPage.cartBadge).toBeHidden();
});

test('CART_BADGE_002 - Verify cart badge count after adding one product @smoke @regression', async ({ page }) => {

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

    // Add Backpack to cart
    await inventoryPage.addBackpackToCart();

    // Verify cart badge count
    await expect(inventoryPage.cartBadge).toHaveText('1');
});

test('CART_BADGE_003 - Verify cart badge count after adding multiple products @smoke @regression', async ({ page }) => {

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

    // Add three products to cart
    await inventoryPage.addBackpackToCart();
    await inventoryPage.bikeLightAddToCartButton.click();
    await inventoryPage.boltTShirtAddToCartButton.click();

    // Verify cart badge count
    await expect(inventoryPage.cartBadge).toHaveText('3');
});

test('CART_BADGE_004 - Verify cart badge count after removing a product @smoke @regression', async ({ page }) => {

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

    // Add three products
    await inventoryPage.addBackpackToCart();
    await inventoryPage.bikeLightAddToCartButton.click();
    await inventoryPage.boltTShirtAddToCartButton.click();

    // Verify initial badge count
    await expect(inventoryPage.cartBadge).toHaveText('3');

    // Remove Bike Light
    await inventoryPage.removeBikeLightFromInventory();

    // Verify updated badge count
    await expect(inventoryPage.cartBadge).toHaveText('2');
});

test('CART_BADGE_005 - Verify cart contains the correct products @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // Login
    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add two products
    await inventoryPage.addBackpackToCart();
    await inventoryPage.bikeLightAddToCartButton.click();

    // Verify cart badge
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // Open cart
    await inventoryPage.openCart();

    // Verify cart items
    await expect(cartPage.cartItems).toHaveCount(2);

    // Verify product names
    const cartItemNames = await cartPage.getCartItemNames();

    expect(cartItemNames).toEqual([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ]);
});

