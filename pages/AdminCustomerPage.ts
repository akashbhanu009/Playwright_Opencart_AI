import { Page, Locator } from '@playwright/test';

export class AdminCustomerPage {
    private readonly page: Page;
    private readonly emailFilter: Locator;
    private readonly filterButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailFilter = page.getByRole('textbox', { name: 'E-Mail' });
        this.filterButton = page.getByRole('button', { name: 'Filter' });
    }

    /** Filter the customer list using the generated email address. */
    async searchByEmail(email: string): Promise<void> {
        await this.emailFilter.fill(email);
        await this.filterButton.click();
    }

    /** Verify the customer row and open its edit page. */
    async openCustomer(email: string): Promise<void> {
        const row = this.page.getByRole('row').filter({ hasText: email });
        await row.waitFor({ state: 'visible' });
        await row.getByRole('link', { name: 'Edit' }).click();
    }

    /** Verify customer details and enabled status in the edit form. */
    async verifyCustomer(firstName: string, lastName: string, email: string): Promise<boolean> {
        const firstNameValue = await this.page.getByRole('textbox', { name: '* First Name' }).inputValue();
        const lastNameValue = await this.page.getByRole('textbox', { name: '* Last Name' }).inputValue();
        const emailValue = await this.page.getByRole('textbox', { name: '* E-Mail' }).inputValue();
        const statusChecked = await this.page.locator('#input-status').isChecked();

        return firstNameValue === firstName
            && lastNameValue === lastName
            && emailValue === email
            && statusChecked;
    }
}
