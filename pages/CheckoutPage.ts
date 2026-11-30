
import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;

    // Checkout Information Locators
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly errorMessage: Locator;

    // Checkout Overview Locators
    readonly checkoutOverviewTitle: Locator;
    readonly checkoutItems: Locator;
    readonly itemTotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;
    readonly finishButton: Locator;

    // Checkout Complete Locators
    readonly checkoutCompleteTitle: Locator;
    readonly confirmationMessage: Locator;
    readonly backHomeButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Checkout Information
        this.firstNameInput = page.getByTestId('firstName');
        this.lastNameInput = page.getByTestId('lastName');
        this.postalCodeInput = page.getByTestId('postalCode');
        this.continueButton = page.getByTestId('continue');
        this.cancelButton = page.getByTestId('cancel');
        this.errorMessage = page.locator('[data-test="error"]');

        // Checkout Overview
        this.checkoutOverviewTitle = page.getByText('Checkout: Overview', { exact: true });
        this.checkoutItems = page.locator('.cart_item');
        this.itemTotal = page.locator('.summary_subtotal_label');
        this.tax = page.locator('.summary_tax_label');
        this.total = page.locator('.summary_total_label');
        this.finishButton = page.getByTestId('finish');

        // Checkout Complete
        this.checkoutCompleteTitle = page.getByText('Checkout: Complete!', { exact: true });
        this.confirmationMessage = page.getByText('Thank you for your order!', { exact: true });
        this.backHomeButton = page.getByTestId('back-to-products');
    }

    async enterCustomerInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async continueCheckout() {
        await this.continueButton.click();
    }

    async cancelCheckout() {
        await this.cancelButton.click();
    }

    async finishCheckout() {
        await this.finishButton.click();
    }

    async backToHome() {
        await this.backHomeButton.click();
    }
}
