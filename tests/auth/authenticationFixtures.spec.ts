
import { test, expect } from '../../fixtures/customFixtures';

test('AUTH_FIXTURE_001 - Standard user accesses inventory using saved session', async ({ standardUserPage }) => {

    // Navigate directly to inventory
    await standardUserPage.goto('/inventory.html');

    // Verify authenticated session
    await expect(standardUserPage).toHaveURL(/inventory\.html/);

    // Verify inventory page
    await expect(standardUserPage.getByText('Products')).toBeVisible();

    // Verify shopping cart
    await expect(standardUserPage.locator('.shopping_cart_link')).toBeVisible();

});


test('AUTH_FIXTURE_002 - Problem user accesses inventory using saved session', async ({ problemUserPage }) => {

    await problemUserPage.goto('/inventory.html');

    await expect(problemUserPage).toHaveURL(/inventory\.html/);
    await expect(problemUserPage.getByText('Products')).toBeVisible();

});

test('AUTH_FIXTURE_003 - Performance user accesses inventory using saved session', async ({ performanceUserPage }) => {

    await performanceUserPage.goto('/inventory.html');

    await expect(performanceUserPage).toHaveURL(/inventory\.html/);
    await expect(performanceUserPage.getByText('Products')).toBeVisible();

});
