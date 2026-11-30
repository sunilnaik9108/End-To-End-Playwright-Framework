
import { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {

    readonly page: Page;
    readonly productName: Locator;
    readonly productDescription: Locator;
    readonly productPrice: Locator;
    readonly productImage: Locator;
    readonly addToCartButton: Locator;
    readonly removeButton: Locator;
    readonly backToProductsButton: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {

        this.page = page;

        this.productName = page.locator('.inventory_details_name');
        this.productDescription = page.locator('.inventory_details_desc');
        this.productPrice = page.locator('.inventory_details_price');
        this.productImage = page.getByRole('img', {
        name: 'Sauce Labs Backpack'
    });
        this.addToCartButton = page.locator('.inventory_details')
    .getByRole('button', {
        name: 'Add to cart',
        exact: true
    });
        this.removeButton = page.locator('.inventory_details')
    .getByRole('button', {
        name: 'Remove',
        exact: true
    });
        this.backToProductsButton = page.locator('[data-test="back-to-products"]');
        this.cartBadge = page.locator('.shopping_cart_badge');

    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async removeFromCart() {
        await this.removeButton.click();
    }

    async verifyRemoveButtonVisible() {
        await this.removeButton.waitFor({ state: 'visible' });
    }

    async backToProducts() {
        await this.backToProductsButton.click();
    }

}
