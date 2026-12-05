import { Page, Locator } from '@playwright/test';

export class SearchResultsPage {
    private readonly page: Page;
    private readonly productLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productLink = page.locator('#product-list');
    }

    /** Open a product from the search results. */
    async openProduct(productName: string): Promise<void> {
        await this.productLink.getByRole('link', { name: productName }).first().click();
    }
}
