import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { credentials } from '../../test-data/credentials';
import { CartPage } from '../../pages/CartPage';

test('INVENTORY_001 - Verify Products page is displayed @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Login with valid credentials
    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify Products heading
    await expect(inventoryPage.productsHeading).toBeVisible();
});

test('INVENTORY_002 - Verify all products are displayed @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    await expect(inventoryPage.productItems).toHaveCount(6);
});


test('INVENTORY_003 – Verify product names @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify all 6 products are displayed
    await expect(inventoryPage.productItems).toHaveCount(6);

    // Verify all product names
    await expect(inventoryPage.productNames).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)'
    ]);
});



test('INVENTORY_004 – Verify product prices @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify all 6 products are displayed
    await expect(inventoryPage.productItems).toHaveCount(6);

    // Verify all product prices in display order
    await expect(inventoryPage.productPrices).toHaveText([
        '$29.99',
        '$9.99',
        '$15.99',
        '$49.99',
        '$7.99',
        '$15.99'
    ]);
});



test('INVENTORY_005 – Verify product images @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify all 6 products are displayed
    await expect(inventoryPage.productItems).toHaveCount(6);

    // Verify all 6 product images are visible
    await expect(inventoryPage.productImages).toHaveCount(6);
    // Verify each of the 6 product images is visible
    for (let i = 0; i < 6; i++) {
        await expect(inventoryPage.productImages.nth(i)).toBeVisible();
}

    // Verify each image is loaded successfully
    const imageCount = await inventoryPage.productImages.count();

    for (let i = 0; i < imageCount; i++) {
        const image = inventoryPage.productImages.nth(i);

        await expect.poll(async () => {
            return await image.evaluate((img: HTMLImageElement) => {
                return img.complete && img.naturalWidth > 0;
            });
        }).toBe(true);
    }
});



test('INVENTORY_006 – Add product to cart @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add Sauce Labs Backpack to cart
    await inventoryPage.backpackAddToCartButton.click();

    // Verify cart badge displays 1
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Verify button changes to Remove
    await expect(inventoryPage.backpackRemoveButton).toBeVisible();
});

test('INVENTORY_007 – Remove product from cart @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // First add product to cart
    await inventoryPage.backpackAddToCartButton.click();

    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Remove product from cart
    await inventoryPage.removeBackpackFromCart();

    // Verify cart badge is no longer visible
    await expect(inventoryPage.cartBadge).toBeHidden();

    // Verify Add to Cart button is visible again
    await expect(inventoryPage.backpackAddToCartButton).toBeVisible();
});

test('INVENTORY_008 – Verify product sorting @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify all products are displayed
    await expect(inventoryPage.productItems).toHaveCount(6);

    // 1. Sort Name (A to Z)
    await inventoryPage.sortProducts('Name (A to Z)');

    await expect(inventoryPage.productNames).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)'
    ]);

    // 2. Sort Name (Z to A)
    await inventoryPage.sortProducts('Name (Z to A)');

    await expect(inventoryPage.productNames).toHaveText([
        'Test.allTheThings() T-Shirt (Red)',
        'Sauce Labs Onesie',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Bike Light',
        'Sauce Labs Backpack'
    ]);

    // 3. Sort Price (low to high)
    await inventoryPage.sortProducts('Price (low to high)');

    await expect(inventoryPage.productPrices).toHaveText([
        '$7.99',
        '$9.99',
        '$15.99',
        '$15.99',
        '$29.99',
        '$49.99'
    ]);

    // 4. Sort Price (high to low)
    await inventoryPage.sortProducts('Price (high to low)');

    await expect(inventoryPage.productPrices).toHaveText([
        '$49.99',
        '$29.99',
        '$15.99',
        '$15.99',
        '$9.99',
        '$7.99'
    ]);
});



test('INVENTORY_009 – Verify cart icon navigation @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify Inventory page
    await expect(inventoryPage.productsHeading).toBeVisible();

    // Click cart icon
    await inventoryPage.openCart();

    // Verify Cart page heading
    await expect(cartPage.cartTitle).toBeVisible();

    // Verify cart URL
    await expect(page).toHaveURL(/cart\.html/);
});



test('INVENTORY_010 – Verify cart product details @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add Sauce Labs Backpack
    await inventoryPage.backpackAddToCartButton.click();

    // Open Cart page
    await inventoryPage.openCart();

    // Verify Cart page heading
    await expect(cartPage.cartTitle).toBeVisible();

    // Verify product count
    await expect(cartPage.cartItems).toHaveCount(1);

    // Verify product name
    await expect(cartPage.cartItemNames).toHaveText('Sauce Labs Backpack');

    // Verify product price
    await expect(cartPage.cartItemPrices).toHaveText('$29.99');

    // Verify product quantity
    await expect(cartPage.cartItemQuantities).toHaveText('1');
});

test('INVENTORY_011 – Continue Shopping functionality @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add Sauce Labs Backpack to cart
    await inventoryPage.backpackAddToCartButton.click();

    // Open Cart page
    await inventoryPage.openCart();

    // Verify Cart page
    await expect(cartPage.cartTitle).toBeVisible();

    // Click Continue Shopping
    await cartPage.continueShopping();

    // Verify navigation back to Inventory page
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(page).toHaveURL(/inventory\.html/);

    // Verify products are displayed
    await expect(inventoryPage.productItems).toHaveCount(6);

    // Verify cart still contains the added product
    await expect(inventoryPage.cartBadge).toHaveText('1');
});


