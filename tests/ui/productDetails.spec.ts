
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { credentials } from '../../test-data/credentials';

test('PRODUCT_DETAILS_001 - Verify navigation to Product Details page @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Login with valid credentials
    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Open Sauce Labs Backpack details
    await inventoryPage.openProductDetails('Sauce Labs Backpack');

    // Verify Product Details page
    await expect(productDetailsPage.productName)
        .toHaveText('Sauce Labs Backpack');

    // Verify product details are displayed
    await expect(productDetailsPage.productDescription).toBeVisible();
    await expect(productDetailsPage.productPrice).toBeVisible();
    await expect(productDetailsPage.productImage).toBeVisible();

});

test('PRODUCT_DETAILS_002 - Verify Add to Cart from Product Details page @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Open product details
    await inventoryPage.openProductDetails('Sauce Labs Backpack');

    // Add product to cart
    await productDetailsPage.addToCart();

    // Verify button changes to Remove
    await productDetailsPage.verifyRemoveButtonVisible();

    // Verify cart badge count
    await expect(productDetailsPage.cartBadge).toHaveText('1');
});

test('PRODUCT_DETAILS_003 - Verify Remove from Product Details page @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // Login
    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Open Backpack details
    await inventoryPage.openProductDetails('Sauce Labs Backpack');

    // Add product to cart
    await productDetailsPage.addToCart();

    // Verify cart badge
    await expect(productDetailsPage.cartBadge).toHaveText('1');

    // Remove product from cart
    await productDetailsPage.removeFromCart();

    // Verify Add to Cart button is displayed again
    await expect(productDetailsPage.addToCartButton).toBeVisible();

    // Verify cart badge disappears
    await expect(productDetailsPage.cartBadge).toHaveCount(0);
});

test('PRODUCT_DETAILS_004 - Verify Back to Products navigation @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // Login
    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Open product details
    await inventoryPage.openProductDetails('Sauce Labs Backpack');

    // Navigate back to Products
    await productDetailsPage.backToProducts();

    // Verify Inventory page
    await expect(inventoryPage.productsHeading).toBeVisible();

    // Verify product list
    await expect(inventoryPage.productItems).toHaveCount(6);

    // Verify Backpack is displayed
    await expect(
        inventoryPage.productNames.filter({ hasText: 'Sauce Labs Backpack' })
    ).toBeVisible();
});