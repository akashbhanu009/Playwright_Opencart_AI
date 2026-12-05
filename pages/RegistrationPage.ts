import { Page, Locator } from '@playwright/test';

export class RegistrationPage {
    private readonly page: Page;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly agreeCheckbox: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.emailInput = page.getByPlaceholder('E-Mail');
        this.passwordInput = page.getByPlaceholder('Password');
        this.agreeCheckbox = page.locator('input[name="agree"]');
        this.continueButton = page.locator('#form-register button[type="submit"]');
    }

    /** Verify that the registration page is displayed. */
    async isRegistrationPageExists(): Promise<boolean> {
        return this.page.getByRole('heading', { name: 'Register Account' }).isVisible();
    }

    /** Register a customer with generated data. */
    async register(firstName: string, lastName: string, email: string, password: string): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.agreeCheckbox.check();
        await this.continueButton.waitFor({ state: 'visible' });
        await this.page.locator('#form-register').evaluate((form: HTMLFormElement) => form.requestSubmit());
    }
}
