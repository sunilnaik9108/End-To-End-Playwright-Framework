
import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly productsHeading: Locator;
    readonly menuButton: Locator;
    readonly logoutLink: Locator;
    readonly closeMenuButton: Locator;
    readonly allItemsLink: Locator;
    readonly productItems: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;
    readonly productImages: Locator;
    readonly backpackAddToCartButton: Locator;
    readonly cartBadge: Locator;
    readonly backpackRemoveButton: Locator;
    readonly bikeLightAddToCartButton: Locator;
    readonly boltTShirtAddToCartButton: Locator;
    readonly sortDropdown: Locator;
    readonly shoppingCartLink: Locator;
    readonly aboutLink: Locator;
    readonly bikeLightRemoveButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.productsHeading = page.getByText('Products', { exact: true });
        this.menuButton = page.getByRole('button', { name: 'Open Menu' });
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.closeMenuButton = page.getByRole('button', {
            name: 'Close Menu'
        });

        this.allItemsLink = page.locator('#inventory_sidebar_link');
        this.productItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.productImages = page.locator('.inventory_item_img img');
        this.backpackAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.backpackRemoveButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
        this.bikeLightAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        this.boltTShirtAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
        this.bikeLightRemoveButton = page.locator(
        '[data-test="remove-sauce-labs-bike-light"]'
    );
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.shoppingCartLink = page.locator('.shopping_cart_link');
        this.aboutLink = page.locator('#about_sidebar_link');
        
    }

    async logout() {
        await this.menuButton.click();
        await this.logoutLink.click();
    }

    async openMenu() {
    await this.menuButton.click();
    }

    async closeMenu() {
        await this.closeMenuButton.click();
    }

    async sortProducts(option: string) {
        await this.sortDropdown.selectOption({ label: option });
    }

    async openCart() {
    await this.shoppingCartLink.click();
}

    async removeBackpackFromCart() {
    await this.backpackRemoveButton.click();
    }
    async addBackpackToCart() {
    await this.backpackAddToCartButton.click();
    }

    // Open Product Details page using product name
    async openProductDetails(productName: string) {
    await this.productNames
        .filter({ hasText: productName })
        .click();
    }

    async clickAllItems() {
    await this.allItemsLink.click();
    }

    async clickAbout() {
    await this.aboutLink.click();
    }

    async removeBikeLightFromInventory() {
    await this.bikeLightRemoveButton.click();
}

}
