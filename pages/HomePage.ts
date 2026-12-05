import { Page, Locator } from '@playwright/test';

export class HomePage {
    private readonly page: Page;
    private readonly myAccountButton: Locator;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.myAccountButton = page.getByRole('button', { name: 'My Account' });
        this.searchInput = page.getByRole('textbox', { name: 'Search' });
        this.searchButton = page.locator('#search button[type="button"], #search button');
    }

    /** Navigate to the OpenCart homepage. */
    async open(url: string): Promise<void> {
        await this.page.goto(url);
    }

    /** Open the account menu. */
    async openMyAccountMenu(): Promise<void> {
        await this.myAccountButton.click();
    }

    /** Open the login page from the account menu. */
    async openLogin(): Promise<void> {
        await this.page.locator('#top').getByRole('link', { name: 'Login' }).click();
    }

    /** Open the registration page from the account menu. */
    async openRegistration(): Promise<void> {
        await this.page.locator('#top').getByRole('link', { name: 'Register' }).click();
    }

    /** Search for a product. */
    async searchProduct(productName: string): Promise<void> {
        await this.searchInput.fill(productName);
        await this.searchInput.press('Enter');
    }

    /** Open the shopping cart. */
    async openShoppingCart(): Promise<void> {
        await this.page.locator('#top').getByRole('link', { name: 'Shopping Cart', exact: true }).click();
    }
}
