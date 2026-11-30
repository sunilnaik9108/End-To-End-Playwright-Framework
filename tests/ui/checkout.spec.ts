
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test('CHECKOUT_001 - Verify checkout button navigation @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigateToLoginPage();

    await expect(loginPage.usernameInput).toBeVisible();

    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addBackpackToCart();

    await inventoryPage.openCart();

    await cartPage.proceedToCheckout();

    await expect(checkoutPage.firstNameInput).toBeVisible();

    await expect(checkoutPage.lastNameInput).toBeVisible();

    await expect(checkoutPage.postalCodeInput).toBeVisible();

    await expect(page).toHaveURL(/checkout-step-one.html/);

});


test('CHECKOUT_002 - Verify checkout information page @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add product to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Verify checkout page heading
    await expect(page.getByText('Checkout: Your Information')).toBeVisible();

    // Verify customer information fields
    await expect(checkoutPage.firstNameInput).toBeVisible();
    await expect(checkoutPage.lastNameInput).toBeVisible();
    await expect(checkoutPage.postalCodeInput).toBeVisible();

    // Verify buttons
    await expect(checkoutPage.continueButton).toBeVisible();
    await expect(checkoutPage.cancelButton).toBeVisible();

});


test('CHECKOUT_003 - Verify successful customer information submission @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add product to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Enter customer information
    await checkoutPage.enterCustomerInformation(
        'Sunil',
        'Naik',
        '500001'
    );

    // Continue checkout
    await checkoutPage.continueCheckout();

    // Verify checkout overview page
    await expect(page).toHaveURL(/checkout-step-two.html/);

    await expect(checkoutPage.checkoutOverviewTitle).toBeVisible();

    // Verify product is displayed
    await expect(checkoutPage.checkoutItems).toHaveCount(1);

});


test('CHECKOUT_004 - Verify validation when First Name is empty @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add product to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Enter customer information with empty First Name
    await checkoutPage.enterCustomerInformation(
        '',
        'Naik',
        '500001'
    );

    // Continue checkout
    await checkoutPage.continueCheckout();

    // Verify validation error
    await expect(checkoutPage.errorMessage).toBeVisible();

    await expect(checkoutPage.errorMessage).toHaveText(
        'Error: First Name is required'
    );

});


test('CHECKOUT_005 - Verify validation when Last Name is empty @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add product to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Enter customer information with empty Last Name
    await checkoutPage.enterCustomerInformation(
        'Sunil',
        '',
        '500001'
    );

    // Continue checkout
    await checkoutPage.continueCheckout();

    // Verify validation error
    await expect(checkoutPage.errorMessage).toBeVisible();

    await expect(checkoutPage.errorMessage).toHaveText(
        'Error: Last Name is required'
    );

});


test('CHECKOUT_006 - Verify validation when Postal Code is empty @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add product to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Enter customer information with empty Postal Code
    await checkoutPage.enterCustomerInformation(
        'Sunil',
        'Naik',
        ''
    );

    // Continue checkout
    await checkoutPage.continueCheckout();

    // Verify validation error
    await expect(checkoutPage.errorMessage).toBeVisible();

    await expect(checkoutPage.errorMessage).toHaveText(
        'Error: Postal Code is required'
    );

});


test('CHECKOUT_007 - Verify cancel checkout information @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add product to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Verify checkout information page
    await expect(checkoutPage.firstNameInput).toBeVisible();

    // Cancel checkout
    await checkoutPage.cancelCheckout();

    // Verify navigation back to cart
    await expect(page).toHaveURL(/cart.html/);

    await expect(cartPage.cartTitle).toBeVisible();

    // Verify product remains in cart
    await expect(cartPage.cartItems).toHaveCount(1);

});


test('CHECKOUT_008 - Verify checkout overview product details @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add Backpack to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Enter customer information
    await checkoutPage.enterCustomerInformation(
        'Sunil',
        'Naik',
        '500001'
    );

    // Continue to overview
    await checkoutPage.continueCheckout();

    // Verify checkout overview
    await expect(checkoutPage.checkoutOverviewTitle).toBeVisible();

    // Verify product name
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();

    // Verify product price
    await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');

    // Verify product quantity
    await expect(page.locator('.cart_quantity')).toHaveText('1');

    // Verify one product is displayed
    await expect(checkoutPage.checkoutItems).toHaveCount(1);

});


test('CHECKOUT_009 - Verify item total calculation @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add Backpack to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Enter customer information
    await checkoutPage.enterCustomerInformation(
        'Sunil',
        'Naik',
        '500001'
    );

    // Continue to overview
    await checkoutPage.continueCheckout();

    // Verify item price
    await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');

    // Verify item total
    await expect(checkoutPage.itemTotal).toHaveText('Item total: $29.99');

});


test('CHECKOUT_010 - Verify tax and final total calculation @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add Backpack to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Enter customer information
    await checkoutPage.enterCustomerInformation(
        'Sunil',
        'Naik',
        '500001'
    );

    // Continue to overview
    await checkoutPage.continueCheckout();

    // Verify item total
    await expect(checkoutPage.itemTotal).toHaveText('Item total: $29.99');

    // Verify tax
    await expect(checkoutPage.tax).toHaveText('Tax: $2.40');

    // Verify final total
    await expect(checkoutPage.total).toHaveText('Total: $32.39');

});


test('CHECKOUT_011 - Verify cancel checkout overview @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add Backpack to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Enter customer information
    await checkoutPage.enterCustomerInformation(
        'Sunil',
        'Naik',
        '500001'
    );

    // Continue to overview
    await checkoutPage.continueCheckout();

    // Verify checkout overview
    await expect(checkoutPage.checkoutOverviewTitle).toBeVisible();

    // Cancel checkout
    await checkoutPage.cancelCheckout();

    // Verify navigation to Inventory page
    await expect(page).toHaveURL(/inventory.html/);

    await expect(inventoryPage.productsHeading).toBeVisible();

    // Verify product remains in cart
    await expect(inventoryPage.cartBadge).toHaveText('1');

});


test('CHECKOUT_012 - Verify successful order completion @smoke @regression', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Navigate to SauceDemo
    await loginPage.navigateToLoginPage();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add Backpack to cart
    await inventoryPage.addBackpackToCart();

    // Open cart
    await inventoryPage.openCart();

    // Proceed to checkout
    await cartPage.proceedToCheckout();

    // Enter customer information
    await checkoutPage.enterCustomerInformation(
        'Sunil',
        'Naik',
        '500001'
    );

    // Continue to checkout overview
    await checkoutPage.continueCheckout();

    // Verify checkout overview
    await expect(checkoutPage.checkoutOverviewTitle).toBeVisible();

    // Verify final total
    await expect(checkoutPage.total).toHaveText('Total: $32.39');

    // Finish checkout
    await checkoutPage.finishCheckout();

    // Verify successful order completion
    await expect(page).toHaveURL(/checkout-complete.html/);

    await expect(checkoutPage.checkoutCompleteTitle).toBeVisible();

    await expect(checkoutPage.confirmationMessage).toBeVisible();

    // Return to Inventory page
    await checkoutPage.backToHome();

    // Verify Inventory page
    await expect(page).toHaveURL(/inventory.html/);

    await expect(inventoryPage.productsHeading).toBeVisible();

});




