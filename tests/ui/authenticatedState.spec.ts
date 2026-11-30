
import { test, expect } from '@playwright/test';

test('FIXTURE_003 - Verify saved authentication state', async ({ page }) => {

    // Navigate directly to the protected inventory page
    await page.goto('/inventory.html');

    // Verify authenticated access
    await expect(page).toHaveURL(/inventory\.html/);

    // Verify Products heading
    await expect(
        page.getByText('Products', { exact: true })
    ).toBeVisible();

    // Verify shopping cart
    await expect(
        page.locator('.shopping_cart_link')
    ).toBeVisible();

});
