import { Page, Locator } from '@playwright/test';

export class MyAccountPage {
    private readonly page: Page;
    private readonly heading: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.locator('#content h1');
        this.logoutLink = page.getByRole('link', { name: 'Logout' }).last();
    }

    /** Verify that the account dashboard is displayed. */
    async isMyAccountPageExists(): Promise<boolean> {
        return this.heading.isVisible();
    }

    /** Verify that account creation succeeded. */
    async isAccountCreatedMessageVisible(): Promise<boolean> {
        const confirmation = this.page.getByRole('heading', { name: 'Your Account Has Been Created!' });
        await confirmation.waitFor({ state: 'visible', timeout: 30000 });
        return confirmation.isVisible();
    }

    /** Continue to the account dashboard after registration. */
    async continueAfterRegistration(): Promise<void> {
        await this.page.getByRole('link', { name: 'Continue' }).click();
    }

    /** Open the logout option. */
    async logout(): Promise<void> {
        await this.logoutLink.click();
    }
}
