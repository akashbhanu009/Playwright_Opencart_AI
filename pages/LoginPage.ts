import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByLabel('E-Mail Address');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    /** Verify that the login page is displayed. */
    async isLoginPageExists(): Promise<boolean> {
        return this.page.getByRole('heading', { name: 'Returning Customer' }).isVisible();
    }

    /** Log in with customer credentials. */
    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForURL(/route=account\/account/, { timeout: 30000 });
    }

    /** Enter credentials without submitting the login form. */
    async enterCredentials(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
    }

    /** Submit the login form. */
    async submit(): Promise<void> {
        await this.loginButton.click();
    }

    /** Get the login failure warning displayed by OpenCart. */
    getWarning(): Locator {
        return this.page.locator('.alert-danger');
    }
}
