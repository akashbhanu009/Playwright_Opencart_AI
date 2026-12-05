import { Page, Locator } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.quantityInput = page.locator('#input-quantity');
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
    }

    /** Set the product quantity. */
    async setQuantity(quantity: string): Promise<void> {
        await this.quantityInput.fill(quantity);
    }

    /** Add the displayed product to the cart. */
    async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    /** Verify that the product details page is displayed. */
    async isProductPageExists(productName: string): Promise<boolean> {
        return this.page.getByRole('heading', { name: productName }).isVisible();
    }
}
