# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: db\opencart-customer-e2e.spec.ts >> OpenCart customer UI, admin, and MySQL workflow @master @sanity @end-to-end @db
- Location: tests\db\opencart-customer-e2e.spec.ts:19:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /route=common\/dashboard/
Received string:  "http://localhost/opencart/admin/index.php"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    11 × locator resolved to <html dir="ltr" lang="en">…</html>
       - unexpected value "http://localhost/opencart/admin/index.php"

```

```yaml
- banner:
  - link "OpenCart":
    - /url: http://localhost/opencart/admin/index.php?route=common/login
    - img "OpenCart"
- text: Please enter your login details. Username
- textbox "Username": admin
- text: Password
- textbox "Password": admin
- button [disabled]
- contentinfo:
  - link "OpenCart":
    - /url: https://www.opencart.com
  - text: © 2009-2026 All Rights Reserved.
```

# Test source

```ts
  1  | /**
  2  |  * Test Case: OpenCart customer UI, admin, and MySQL end-to-end validation
  3  |  *
  4  |  * Tags: @master @sanity @end-to-end @db
  5  |  *
  6  |  * Steps:
  7  |  * 1) Register a unique customer through the frontend
  8  |  * 2) Verify the customer in the OpenCart admin portal
  9  |  * 3) Verify exactly one matching record in MySQL
  10 |  */
  11 | 
  12 | import dotenv from 'dotenv';
  13 | import { test, expect } from '../../fixtures/pageFixtures';
  14 | import { RandomDataUtil } from '../../utils/dataGenerator';
  15 | import { executeQuery } from '../../utils/dbClient';
  16 | 
  17 | dotenv.config();
  18 | 
  19 | test('OpenCart customer UI, admin, and MySQL workflow @master @sanity @end-to-end @db', async ({
  20 |     page,
  21 |     homePage,
  22 |     registrationPage,
  23 |     myAccountPage,
  24 |     adminLoginPage,
  25 |     adminCustomerPage,
  26 | }) => {
  27 |     const frontendUrl = 'http://localhost/opencart/';
  28 |     const adminUrl = 'http://localhost/opencart/admin/index.php';
  29 |     const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  30 |     const adminPassword = process.env.ADMIN_PASSWORD || 'admin';
  31 | 
  32 |     const firstName = RandomDataUtil.getFirstName();
  33 |     const lastName = RandomDataUtil.getLastName();
  34 |     const email = `opencart_${Date.now()}_${RandomDataUtil.getUsername()}@example.com`.toLowerCase();
  35 |     const password = `Test@${RandomDataUtil.getPassword(12)}!`;
  36 | 
  37 |     await test.step('1) Register a unique customer through the frontend', async () => {
  38 |         await homePage.open(frontendUrl);
  39 |         await homePage.openMyAccountMenu();
  40 |         await homePage.openRegistration();
  41 | 
  42 |         expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();
  43 |         await registrationPage.register(firstName, lastName, email, password);
  44 |         expect(await myAccountPage.isAccountCreatedMessageVisible()).toBeTruthy();
  45 |     });
  46 | 
  47 |     await test.step('2) Verify the customer in the OpenCart admin portal', async () => {
  48 |         await page.goto(adminUrl);
  49 |         await adminLoginPage.login(adminUsername, adminPassword);
> 50 |         await expect(page).toHaveURL(/route=common\/dashboard/);
     |                            ^ Error: expect(page).toHaveURL(expected) failed
  51 | 
  52 |         const userToken = new URL(page.url()).searchParams.get('user_token');
  53 |         expect(userToken, 'Admin user_token must be available').toBeTruthy();
  54 | 
  55 |         await page.goto(
  56 |             `${adminUrl}?route=customer/customer&user_token=${encodeURIComponent(userToken as string)}`
  57 |         );
  58 |         await adminCustomerPage.searchByEmail(email);
  59 |         await adminCustomerPage.openCustomer(email);
  60 | 
  61 |         expect(
  62 |             await adminCustomerPage.verifyCustomer(firstName, lastName, email),
  63 |             'Admin customer details and enabled status must match the frontend registration'
  64 |         ).toBeTruthy();
  65 |     });
  66 | 
  67 |     await test.step('3) Verify exactly one matching record in MySQL', async () => {
  68 |         const rows = await executeQuery(
  69 |             'SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?',
  70 |             [email]
  71 |         ) as Array<{
  72 |             firstname: string;
  73 |             lastname: string;
  74 |             email: string;
  75 |             status: number;
  76 |             date_added: Date | null;
  77 |         }>;
  78 | 
  79 |         expect(rows.length, 'Exactly one customer record must exist for the generated email').toBe(1);
  80 |         expect(rows[0].firstname).toBe(firstName);
  81 |         expect(rows[0].lastname).toBe(lastName);
  82 |         expect(rows[0].email).toBe(email);
  83 |         expect(rows[0].status).toBe(1);
  84 |         expect(rows[0].date_added).not.toBeNull();
  85 |     });
  86 | 
  87 |     console.log('✅ OpenCart customer verified in UI, Admin, and MySQL!');
  88 | });
  89 | 
```