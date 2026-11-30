
import { test, expect } from '../../fixtures/customFixtures';

test('FIXTURE_001 - Verify custom page fixture', async ({ customPage }) => {

    // Verify application URL
    await expect(customPage).toHaveURL(/saucedemo\.com/);

    // Verify login page is displayed
    await expect(
        customPage.getByTestId('login-button')
    ).toBeVisible();

});


test('FIXTURE_002 - Verify logged-in page fixture', async ({ loggedInPage }) => {

    // Verify successful login
    await expect(loggedInPage).toHaveURL(/inventory\.html/);

    // Verify inventory page is displayed
    await expect(
        loggedInPage.getByText('Products', { exact: true })
    ).toBeVisible();

    // Verify shopping cart is visible
    await expect(
        loggedInPage.locator('.shopping_cart_link')
    ).toBeVisible();

});
