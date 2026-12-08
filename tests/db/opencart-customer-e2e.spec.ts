/**
 * Test Case: OpenCart customer UI, admin, and MySQL end-to-end validation
 *
 * Tags: @master @sanity @end-to-end @db
 *
 * Steps:
 * 1) Register a unique customer through the frontend
 * 2) Verify the customer in the OpenCart admin portal
 * 3) Verify exactly one matching record in MySQL
 */

import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';

dotenv.config();

test('OpenCart customer UI, admin, and MySQL workflow @master @sanity @end-to-end @db', async ({
    page,
    homePage,
    registrationPage,
    myAccountPage,
    adminLoginPage,
    adminCustomerPage,
}) => {
    const frontendUrl = process.env.WEB_APP_URL || 'http://localhost/opencart/';
    const adminUrl = new URL(
        'admin/index.php',
        frontendUrl.endsWith('/') ? frontendUrl : `${frontendUrl}/`
    ).toString();
    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin';

    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = `opencart_${Date.now()}_${RandomDataUtil.getUsername()}@example.com`.toLowerCase();
    const password = `Test@${RandomDataUtil.getPassword(12)}!`;

    await test.step('1) Register a unique customer through the frontend', async () => {
        await homePage.open(frontendUrl);
        await homePage.openMyAccountMenu();
        await homePage.openRegistration();

        expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();
        await registrationPage.register(firstName, lastName, email, password);
        expect(await myAccountPage.isAccountCreatedMessageVisible()).toBeTruthy();
    });

    await test.step('2) Verify the customer in the OpenCart admin portal', async () => {
        await page.goto(adminUrl);
        await adminLoginPage.login(adminUsername, adminPassword);
        await expect(page).toHaveURL(/route=common\/dashboard/);

        const userToken = new URL(page.url()).searchParams.get('user_token');
        expect(userToken, 'Admin user_token must be available').toBeTruthy();

        await page.goto(
            `${adminUrl}?route=customer/customer&user_token=${encodeURIComponent(userToken as string)}`
        );
        await adminCustomerPage.searchByEmail(email);
        await adminCustomerPage.openCustomer(email);

        expect(
            await adminCustomerPage.verifyCustomer(firstName, lastName, email),
            'Admin customer details and enabled status must match the frontend registration'
        ).toBeTruthy();
    });

    await test.step('3) Verify exactly one matching record in MySQL', async () => {
        const rows = await executeQuery(
            'SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?',
            [email]
        ) as Array<{
            firstname: string;
            lastname: string;
            email: string;
            status: number;
            date_added: Date | null;
        }>;

        expect(rows.length, 'Exactly one customer record must exist for the generated email').toBe(1);
        expect(rows[0].firstname).toBe(firstName);
        expect(rows[0].lastname).toBe(lastName);
        expect(rows[0].email).toBe(email);
        expect(rows[0].status).toBe(1);
        expect(rows[0].date_added).not.toBeNull();
    });

    console.log('✅ OpenCart customer verified in UI, Admin, and MySQL!');
});
