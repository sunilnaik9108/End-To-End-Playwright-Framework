
import { test, expect } from '@playwright/test';

test('AUTH_001 - Verify authenticated user can access inventory', async ({ page }) => {

    // Navigate directly to inventory page
    await page.goto('/inventory.html');

    // Verify user is already authenticated
    await expect(page).toHaveURL(/inventory\.html/);

    // Verify inventory page is visible
    await expect(page.getByText('Products')).toBeVisible();

    // Verify shopping cart is visible
    await expect(page.locator('.shopping_cart_link')).toBeVisible();

});
