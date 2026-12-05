import { Page, Locator } from '@playwright/test';

export class CartPage {
    private readonly page: Page;
    private readonly cartTable: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartTable = page.locator('.table-responsive table');
    }

    /** Verify that a product and quantity are present in the cart. */
    async isProductInCart(productName: string, quantity: string): Promise<boolean> {
        const cartText = await this.cartTable.textContent();
        return !!cartText?.includes(productName) && !!cartText.includes(quantity);
    }

    /** Verify that the cart contains the expected product price. */
    async isProductPriceVisible(price: string): Promise<boolean> {
        return (await this.cartTable.textContent())?.includes(price) ?? false;
    }

    /** Verify that the applicable cart total is visible. */
    async isCartTotalVisible(total: string): Promise<boolean> {
        return (await this.page.locator('#content').textContent())?.includes(total) ?? false;
    }
}
