# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\data-driven-login.spec.ts >> Valid login 1 - pavanol@xyz.com @master @datadriven @web
- Location: tests\web\data-driven-login.spec.ts:15:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /route=account\/account/
Received string:  "http://localhost/opencart/index.php?route=account/login&language=en-gb"

Call log:
  - Expect "toHaveURL" with timeout 30000ms
    55 × locator resolved to <html dir="ltr" lang="en">…</html>
       - unexpected value "http://localhost/opencart/index.php?route=account/login&language=en-gb"
  - Test timeout of 30000ms exceeded.

```

```yaml
- navigation:
  - list:
    - listitem:
      - button "$ Currency":
        - strong: $
        - text: Currency
    - listitem
  - list:
    - listitem:
      - link "123456789":
        - /url: http://localhost/opencart/index.php?route=information/contact&language=en-gb
    - listitem:
      - button "My Account"
    - listitem:
      - link "Wish List (0)":
        - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
    - listitem:
      - link "Shopping Cart":
        - /url: http://localhost/opencart/index.php?route=checkout/cart&language=en-gb
    - listitem:
      - link "Checkout":
        - /url: http://localhost/opencart/index.php?route=checkout/checkout&language=en-gb
- banner:
  - link "Your Store":
    - /url: http://localhost/opencart/index.php?route=common/home&language=en-gb
    - img "Your Store"
  - textbox "Search"
  - button
  - button "0 item(s) - $0.00"
- main:
  - navigation:
    - list:
      - listitem:
        - link "Desktops":
          - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=20
      - listitem:
        - link "Laptops & Notebooks":
          - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=18
      - listitem:
        - link "Components":
          - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=25
      - listitem:
        - link "Tablets":
          - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=57
      - listitem:
        - link "Software":
          - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=17
      - listitem:
        - link "Phones & PDAs":
          - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=24
      - listitem:
        - link "Cameras":
          - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=33
      - listitem:
        - link "MP3 Players":
          - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=34
  - list:
    - listitem:
      - link:
        - /url: http://localhost/opencart/index.php?route=common/home&language=en-gb
    - listitem:
      - link "Account":
        - /url: http://localhost/opencart/index.php?route=account/account&language=en-gb
    - listitem:
      - link "Login":
        - /url: http://localhost/opencart/index.php?route=account/login&language=en-gb
  - heading "New Customer" [level=2]
  - paragraph:
    - strong: Register Account
  - paragraph: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
  - link "Continue":
    - /url: http://localhost/opencart/index.php?route=account/register&language=en-gb
  - heading "Returning Customer" [level=2]
  - paragraph:
    - strong: I am a returning customer
  - text: E-Mail Address
  - textbox "E-Mail Address": pavanol@xyz.com
  - text: Password
  - textbox "Password": test@123
  - link "Forgotten Password":
    - /url: http://localhost/opencart/index.php?route=account/forgotten&language=en-gb
  - button "Login"
  - complementary:
    - link "Login":
      - /url: http://localhost/opencart/index.php?route=account/login&language=en-gb
    - link "Register":
      - /url: http://localhost/opencart/index.php?route=account/register&language=en-gb
    - link "Forgotten Password":
      - /url: http://localhost/opencart/index.php?route=account/forgotten&language=en-gb
    - link "My Account":
      - /url: http://localhost/opencart/index.php?route=account/account&language=en-gb
    - link "Payment Methods":
      - /url: http://localhost/opencart/index.php?route=account/payment_method&language=en-gb
    - link "Address Book":
      - /url: http://localhost/opencart/index.php?route=account/address&language=en-gb
    - link "Wish List":
      - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
    - link "Order History":
      - /url: http://localhost/opencart/index.php?route=account/order&language=en-gb
    - link "Downloads":
      - /url: http://localhost/opencart/index.php?route=account/download&language=en-gb
    - link "Subscriptions":
      - /url: http://localhost/opencart/index.php?route=account/subscription&language=en-gb
    - link "Reward Points":
      - /url: http://localhost/opencart/index.php?route=account/reward&language=en-gb
    - link "Returns":
      - /url: http://localhost/opencart/index.php?route=account/returns&language=en-gb
    - link "Transactions":
      - /url: http://localhost/opencart/index.php?route=account/transaction&language=en-gb
    - link "Newsletter":
      - /url: http://localhost/opencart/index.php?route=account/newsletter&language=en-gb
- contentinfo:
  - heading "Information" [level=5]
  - list:
    - listitem:
      - link "Terms & Conditions":
        - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=2
    - listitem:
      - link "Delivery Information":
        - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=4
    - listitem:
      - link "About Us":
        - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=1
    - listitem:
      - link "Privacy Policy":
        - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=3
  - heading "Customer Service" [level=5]
  - list:
    - listitem:
      - link "Contact Us":
        - /url: http://localhost/opencart/index.php?route=information/contact&language=en-gb
    - listitem:
      - link "Returns":
        - /url: http://localhost/opencart/index.php?route=account/returns.add&language=en-gb
    - listitem:
      - link "Site Map":
        - /url: http://localhost/opencart/index.php?route=information/sitemap&language=en-gb
  - heading "Extras" [level=5]
  - list:
    - listitem:
      - link "Brands":
        - /url: http://localhost/opencart/index.php?route=product/manufacturer&language=en-gb
    - listitem:
      - link "Affiliate":
        - /url: http://localhost/opencart/index.php?route=account/affiliate&language=en-gb
    - listitem:
      - link "Specials":
        - /url: http://localhost/opencart/index.php?route=product/special&language=en-gb
  - heading "My Account" [level=5]
  - list:
    - listitem:
      - link "My Account":
        - /url: http://localhost/opencart/index.php?route=account/account&language=en-gb
    - listitem:
      - link "Order History":
        - /url: http://localhost/opencart/index.php?route=account/order&language=en-gb
    - listitem:
      - link "Wish List":
        - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
    - listitem:
      - link "Newsletter":
        - /url: http://localhost/opencart/index.php?route=account/newsletter&language=en-gb
  - separator
  - paragraph:
    - text: Powered By
    - link "OpenCart":
      - /url: https://www.opencart.com
    - text: Your Store © 2026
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
> 39 |                 await expect(page).toHaveURL(/route=account\/account/, { timeout: 30000 });
     |                                    ^ Error: expect(page).toHaveURL(expected) failed
  40 |                 expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  41 |                 await expect(page.getByRole('heading', { name: 'My Account', exact: true })).toBeVisible();
  42 |             } else {
  43 |                 await expect(loginPage.getWarning()).toContainText(
  44 |                     'Warning: No match for E-Mail Address and/or Password.'
  45 |                 );
  46 |                 await expect(page).not.toHaveURL(/route=account\/account/);
  47 |             }
  48 |         });
  49 |     });
  50 | }
  51 | 
```