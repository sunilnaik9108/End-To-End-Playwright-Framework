
import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartTitle: Locator;
    readonly cartItems: Locator;
    readonly cartItemNames: Locator;
    readonly cartItemPrices: Locator;
    readonly cartItemQuantities: Locator;
    readonly continueShoppingButton: Locator;
    readonly checkoutButton: Locator;
    readonly bikeLightRemoveButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cartTitle = page.getByText('Your Cart', { exact: true });
        this.cartItems = page.locator('.cart_item');
        this.cartItemNames = page.locator('.inventory_item_name');
        this.cartItemPrices = page.locator('.inventory_item_price');
        this.cartItemQuantities = page.locator('.cart_quantity');
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.bikeLightRemoveButton = page.locator('[data-test="remove-sauce-labs-bike-light"]');
        
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    async removeBikeLightFromCart() {
        await this.bikeLightRemoveButton.click();
    }

    async proceedToCheckout() {
    await this.checkoutButton.click();
    }

    async getCartItemNames(): Promise<string[]> {
    return await this.cartItemNames.allTextContents();
    }
}

