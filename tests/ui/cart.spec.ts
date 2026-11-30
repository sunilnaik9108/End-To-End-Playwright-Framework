import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { credentials } from '../../test-data/credentials';
import { CheckoutPage } from '../../pages/CheckoutPage';
test('CART_001 – Verify Cart page is displayed @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // Navigate to Login page
    await loginPage.navigateToLoginPage();

    // Login with standard user
    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Open Cart page
    await inventoryPage.openCart();

    // Verify Cart page heading
    await expect(cartPage.cartTitle).toBeVisible();

    // Verify Cart URL
    await expect(page).toHaveURL(/cart\.html/);
});


test('CART_002 – Verify empty cart @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Open Cart without adding any products
    await inventoryPage.openCart();

    // Verify Cart page heading
    await expect(cartPage.cartTitle).toBeVisible();

    // Verify cart contains zero products
    await expect(cartPage.cartItems).toHaveCount(0);

    // Verify no product names are displayed
    await expect(cartPage.cartItemNames).toHaveCount(0);
});


test('CART_003 – Verify multiple products in cart @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add three products to cart
    await inventoryPage.backpackAddToCartButton.click();
    await inventoryPage.bikeLightAddToCartButton.click();
    await inventoryPage.boltTShirtAddToCartButton.click();

    // Verify cart badge displays 3
    await expect(inventoryPage.cartBadge).toHaveText('3');

    // Open Cart page
    await inventoryPage.openCart();

    // Verify cart contains 3 products
    await expect(cartPage.cartItems).toHaveCount(3);

    // Verify product names
    await expect(cartPage.cartItemNames).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt'
    ]);

    // Verify product prices
    await expect(cartPage.cartItemPrices).toHaveText([
        '$29.99',
        '$9.99',
        '$15.99'
    ]);

    // Verify product quantities
    await expect(cartPage.cartItemQuantities).toHaveText([
        '1',
        '1',
        '1'
    ]);
});

test('CART_004 – Verify product removal from cart @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add three products to cart
    await inventoryPage.backpackAddToCartButton.click();
    await inventoryPage.bikeLightAddToCartButton.click();
    await inventoryPage.boltTShirtAddToCartButton.click();

    // Verify cart badge displays 3
    await expect(inventoryPage.cartBadge).toHaveText('3');

    // Open Cart page
    await inventoryPage.openCart();

    // Remove Bike Light from cart
    await cartPage.removeBikeLightFromCart();

    // Verify cart contains 2 products
    await expect(cartPage.cartItems).toHaveCount(2);

    // Verify remaining product names
    await expect(cartPage.cartItemNames).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bolt T-Shirt'
    ]);

    // Verify cart badge displays 2
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // Verify removed product is no longer displayed
    await expect(cartPage.bikeLightRemoveButton).toHaveCount(0);
});

test('CART_005 – Verify Continue Shopping from cart @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add two products to cart
    await inventoryPage.backpackAddToCartButton.click();
    await inventoryPage.bikeLightAddToCartButton.click();

    // Open Cart page
    await inventoryPage.openCart();

    // Verify two products in cart
    await expect(cartPage.cartItems).toHaveCount(2);

    // Click Continue Shopping
    await cartPage.continueShopping();

    // Verify navigation to Inventory page
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(page).toHaveURL(/inventory\.html/);

    // Verify products remain in cart
    await expect(inventoryPage.cartBadge).toHaveText('2');
});

test('CART_006 – Verify cart data after page refresh @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add two products to cart
    await inventoryPage.backpackAddToCartButton.click();
    await inventoryPage.bikeLightAddToCartButton.click();

    // Open Cart page
    await inventoryPage.openCart();

    // Verify products before refresh
    await expect(cartPage.cartItems).toHaveCount(2);

    // Refresh the browser
    await page.reload();

    // Verify Cart page after refresh
    await expect(cartPage.cartTitle).toBeVisible();

    // Verify products remain after refresh
    await expect(cartPage.cartItems).toHaveCount(2);

    // Verify product names
    await expect(cartPage.cartItemNames).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ]);

    // Verify product prices
    await expect(cartPage.cartItemPrices).toHaveText([
        '$29.99',
        '$9.99'
    ]);
});

test('CART_007 – Verify cart data after logout and login @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // Login with standard user
    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add two products to cart
    await inventoryPage.backpackAddToCartButton.click();
    await inventoryPage.bikeLightAddToCartButton.click();

    // Verify cart badge displays 2
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // Logout
    await inventoryPage.logout();

    // Verify login page is displayed
    await expect(loginPage.loginButton).toBeVisible();

    // Login again with the same user
    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Verify cart badge after login
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // Open Cart page
    await inventoryPage.openCart();

    // Verify products remain in cart
    await expect(cartPage.cartItems).toHaveCount(2);

    // Verify product names
    await expect(cartPage.cartItemNames).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ]);
});

test('CART_008 – Verify cart item quantity @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add three products to cart
    await inventoryPage.backpackAddToCartButton.click();
    await inventoryPage.bikeLightAddToCartButton.click();
    await inventoryPage.boltTShirtAddToCartButton.click();

    // Open Cart page
    await inventoryPage.openCart();

    // Verify three products are displayed
    await expect(cartPage.cartItems).toHaveCount(3);

    // Verify each product quantity is 1
    await expect(cartPage.cartItemQuantities).toHaveText([
        '1',
        '1',
        '1'
    ]);

    // Verify cart badge displays 3
    await expect(inventoryPage.cartBadge).toHaveText('3');
});

test('CART_009 – Verify cart product prices @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add three products to cart
    await inventoryPage.backpackAddToCartButton.click();
    await inventoryPage.bikeLightAddToCartButton.click();
    await inventoryPage.boltTShirtAddToCartButton.click();

    // Open Cart page
    await inventoryPage.openCart();

    // Verify three products are displayed
    await expect(cartPage.cartItems).toHaveCount(3);

    // Verify individual product prices
    await expect(cartPage.cartItemPrices).toHaveText([
        '$29.99',
        '$9.99',
        '$15.99'
    ]);
});


test('CART_010 – Verify checkout subtotal, tax and final total @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add three products to cart
    await inventoryPage.backpackAddToCartButton.click();
    await inventoryPage.bikeLightAddToCartButton.click();
    await inventoryPage.boltTShirtAddToCartButton.click();

    // Open Cart page
    await inventoryPage.openCart();

    // Proceed to Checkout
    await cartPage.proceedToCheckout();

    // Enter checkout information
    await checkoutPage.enterCustomerInformation(
        'Sunil',
        'Naik',
        '560068'
    );

    // Continue to Checkout Overview
    await checkoutPage.continueCheckout();

    // Verify Checkout Overview page
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Verify item subtotal
    await expect(checkoutPage.itemTotal).toHaveText('Item total: $55.97');

    // Verify tax
    await expect(checkoutPage.tax).toHaveText('Tax: $4.48');

    // Verify final total
    await expect(checkoutPage.total).toHaveText('Total: $60.45');
});


test('CART_011 – Verify successful checkout @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login with standard user
    await loginPage.navigateToLoginPage();

    await loginPage.login(
        credentials.standardUser.username,
        credentials.standardUser.password
    );

    // Add two products to cart
    await inventoryPage.backpackAddToCartButton.click();
    await inventoryPage.bikeLightAddToCartButton.click();

    // Open Cart page
    await inventoryPage.openCart();

    // Proceed to Checkout
    await cartPage.proceedToCheckout();

    // Enter customer information
    await checkoutPage.enterCustomerInformation(
        'Sunil',
        'Naik',
        '560068'
    );

    // Continue to Checkout Overview
    await checkoutPage.continueCheckout();

    // Verify Checkout Overview page
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Verify two products in checkout overview
    await expect(checkoutPage.checkoutItems).toHaveCount(2);

    // Finish checkout
    await checkoutPage.finishCheckout();

    // Verify order confirmation page
    await expect(page).toHaveURL(/checkout-complete\.html/);

    // Verify confirmation message
    await expect(checkoutPage.confirmationMessage).toHaveText('Thank you for your order!');

    // Verify Back Home button
    await expect(checkoutPage.backHomeButton).toBeVisible();

    // Return to Inventory page
    await checkoutPage.backToHome();

    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(page).toHaveURL(/inventory\.html/);
});
