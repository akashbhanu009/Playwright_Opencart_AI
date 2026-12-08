import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

type LoginDataRow = {
    testName: string;
    email: string;
    password: string;
    expected: 'success' | 'failure';
};

const loginData = DataProvider.readJson('./testdata/opencart_logindata.json') as LoginDataRow[];

for (const [index, row] of loginData.entries()) {
    const emailLabel = row.email?.trim() ? row.email : '<blank>';
    test(`${row.testName} ${index + 1} - ${emailLabel} @master @datadriven @web`, async ({
        page,
        homePage,
        loginPage,
        myAccountPage,
    }) => {
        const appUrl = process.env.WEB_APP_URL || 'http://localhost/opencart/';
        const email = row.email?.trim() ?? '';
        const password = row.password?.trim() ?? '';

        await test.step('Open the OpenCart login page', async () => {
            await homePage.open(appUrl);
            await homePage.openMyAccountMenu();
            await homePage.openLogin();
            expect(await loginPage.isLoginPageExists()).toBeTruthy();
        });

        await test.step('Enter and submit credentials', async () => {
            await loginPage.enterCredentials(email, password);
            await loginPage.submit();
        });

        await test.step(`Validate ${row.expected} result`, async () => {
            if (row.expected === 'success') {
                await expect(page).toHaveURL(/route=account\/account/, { timeout: 30000 });
                expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
                await expect(page.getByRole('heading', { level: 1, name: 'My Account', exact: true })).toBeVisible();
            } else {
                await expect(loginPage.getWarning()).toContainText(/Warning:/);
                await expect(page).not.toHaveURL(/route=account\/account/);
            }
        });
    });
}
