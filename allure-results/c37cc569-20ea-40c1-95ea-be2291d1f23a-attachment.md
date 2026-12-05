# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\data-driven-login.spec.ts >> Invalid login 5 - <blank> @master @datadriven @web
- Location: tests\web\data-driven-login.spec.ts:15:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.alert-danger')
Expected substring: "Warning: No match for E-Mail Address and/or Password."
Received string:    " Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour. "
Timeout: 5000ms

Call log:
  - Expect "toContainText" locator('.alert-danger') with timeout 5000ms
  - waiting for locator('.alert-danger')
    10 × locator resolved to <div class="alert alert-danger alert-dismissible">…</div>
       - unexpected value " Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour. "

```

```yaml
- text: "Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour."
- button
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/pageFixtures';
  2  | import { DataProvider } from '../../utils/DataReader';
  3  | 
  4  | type LoginDataRow = {
  5  |     testName: string;
  6  |     email: string;
  7  |     password: string;
  8  |     expected: 'success' | 'failure';
  9  | };
  10 | 
  11 | const loginData = DataProvider.readJson('./testdata/opencart_logindata.json') as LoginDataRow[];
  12 | 
  13 | for (const [index, row] of loginData.entries()) {
  14 |     const emailLabel = row.email?.trim() ? row.email : '<blank>';
  15 |     test(`${row.testName} ${index + 1} - ${emailLabel} @master @datadriven @web`, async ({
  16 |         page,
  17 |         homePage,
  18 |         loginPage,
  19 |         myAccountPage,
  20 |     }) => {
  21 |         const appUrl = 'http://localhost/opencart/';
  22 |         const email = row.email?.trim() ?? '';
  23 |         const password = row.password?.trim() ?? '';
  24 | 
  25 |         await test.step('Open the OpenCart login page', async () => {
  26 |             await homePage.open(appUrl);
  27 |             await homePage.openMyAccountMenu();
  28 |             await homePage.openLogin();
  29 |             expect(await loginPage.isLoginPageExists()).toBeTruthy();
  30 |         });
  31 | 
  32 |         await test.step('Enter and submit credentials', async () => {
  33 |             await loginPage.enterCredentials(email, password);
  34 |             await loginPage.submit();
  35 |         });
  36 | 
  37 |         await test.step(`Validate ${row.expected} result`, async () => {
  38 |             if (row.expected === 'success') {
  39 |                 await expect(page).toHaveURL(/route=account\/account/, { timeout: 30000 });
  40 |                 expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  41 |                 await expect(page.getByRole('heading', { level: 1, name: 'My Account', exact: true })).toBeVisible();
  42 |             } else {
> 43 |                 await expect(loginPage.getWarning()).toContainText(
     |                                                      ^ Error: expect(locator).toContainText(expected) failed
  44 |                     'Warning: No match for E-Mail Address and/or Password.'
  45 |                 );
  46 |                 await expect(page).not.toHaveURL(/route=account\/account/);
  47 |             }
  48 |         });
  49 |     });
  50 | }
  51 | 
```