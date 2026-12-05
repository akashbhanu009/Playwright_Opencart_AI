# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\end-to-end-shopping.spec.ts >> End-to-end shopping flow @master @sanity @regression @web
- Location: tests\web\end-to-end-shopping.spec.ts:21:1

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Login' }) resolved to 2 elements:
    1) <a class="dropdown-item" href="http://localhost/opencart/index.php?route=account/login&language=en-gb">Login</a> aka locator('#top').getByRole('link', { name: 'Login' })
    2) <a class="list-group-item" href="http://localhost/opencart/index.php?route=account/login&language=en-gb">Login</a> aka locator('#column-right').getByRole('link', { name: 'Login' })

Call log:
  - waiting for getByRole('link', { name: 'Login' })

```

# Page snapshot

```yaml
- generic [ref=f4e1]:
  - navigation [ref=f4e2]:
    - generic [ref=f4e4]:
      - list [ref=f4e6]:
        - listitem [ref=f4e7]:
          - button [ref=f4e10] [cursor=pointer]:
            - strong [ref=f4e11]: $
            - text: Currency
        - listitem
      - list [ref=f4e14]:
        - listitem [ref=f4e15]:
          - link "123456789" [ref=f4e16] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=information/contact&language=en-gb
        - listitem [ref=f4e18]:
          - generic [ref=f4e19]:
            - button "My Account" [expanded] [ref=f4e20] [cursor=pointer]
            - list [ref=f4e23]:
              - listitem [ref=f4e24]:
                - link "Register" [ref=f4e25] [cursor=pointer]:
                  - /url: http://localhost/opencart/index.php?route=account/register&language=en-gb
              - listitem [ref=f4e26]:
                - link "Login" [ref=f4e27] [cursor=pointer]:
                  - /url: http://localhost/opencart/index.php?route=account/login&language=en-gb
        - listitem [ref=f4e28]:
          - link "Wish List (0)" [ref=f4e29] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
        - listitem [ref=f4e31]:
          - link "Shopping Cart" [ref=f4e32] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=checkout/cart&language=en-gb
        - listitem [ref=f4e34]:
          - link "Checkout" [ref=f4e35] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=checkout/checkout&language=en-gb
  - banner [ref=f4e37]:
    - generic [ref=f4e39]:
      - link [ref=f4e42] [cursor=pointer]:
        - /url: http://localhost/opencart/index.php?route=common/home&language=en-gb
        - img "Your Store" [ref=f4e43]
      - generic [ref=f4e45]:
        - textbox "Search" [ref=f4e46]
        - button [ref=f4e47] [cursor=pointer]
      - button "0 item(s) - $0.00" [ref=f4e51] [cursor=pointer]
  - main [ref=f4e53]:
    - navigation [ref=f4e55]:
      - list [ref=f4e57]:
        - listitem [ref=f4e58]:
          - link "Desktops" [ref=f4e59] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=20
        - listitem [ref=f4e60]:
          - link "Laptops & Notebooks" [ref=f4e61] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=18
        - listitem [ref=f4e62]:
          - link "Components" [ref=f4e63] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=25
        - listitem [ref=f4e64]:
          - link "Tablets" [ref=f4e65] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=57
        - listitem [ref=f4e66]:
          - link "Software" [ref=f4e67] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=17
        - listitem [ref=f4e68]:
          - link "Phones & PDAs" [ref=f4e69] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=24
        - listitem [ref=f4e70]:
          - link "Cameras" [ref=f4e71] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=33
        - listitem [ref=f4e72]:
          - link "MP3 Players" [ref=f4e73] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=34
    - generic [ref=f4e74]:
      - list [ref=f4e75]:
        - listitem [ref=f4e76]:
          - link [ref=f4e77] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=common/home&language=en-gb
        - listitem [ref=f4e79]:
          - link "Account" [ref=f4e80] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=account/account&language=en-gb
        - listitem [ref=f4e81]:
          - link "Logout" [ref=f4e82] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=account/logout&language=en-gb
      - generic [ref=f4e83]:
        - generic [ref=f4e84]:
          - heading "Account Logout" [level=1] [ref=f4e85]
          - paragraph [ref=f4e86]: You have been logged off your account. It is now safe to leave the computer.
          - paragraph [ref=f4e87]: Your shopping cart has been saved, the items inside it will be restored whenever you log back into your account.
          - link "Continue" [ref=f4e89] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=common/home&language=en-gb
        - complementary [ref=f4e90]:
          - generic [ref=f4e91]:
            - link "Login" [ref=f4e92] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/login&language=en-gb
            - link "Register" [ref=f4e93] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/register&language=en-gb
            - link "Forgotten Password" [ref=f4e94] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/forgotten&language=en-gb
            - link "My Account" [ref=f4e95] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/account&language=en-gb
            - link "Payment Methods" [ref=f4e96] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/payment_method&language=en-gb
            - link "Address Book" [ref=f4e97] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/address&language=en-gb
            - link "Wish List" [ref=f4e98] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
            - link "Order History" [ref=f4e99] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/order&language=en-gb
            - link "Downloads" [ref=f4e100] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/download&language=en-gb
            - link "Subscriptions" [ref=f4e101] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/subscription&language=en-gb
            - link "Reward Points" [ref=f4e102] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/reward&language=en-gb
            - link "Returns" [ref=f4e103] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/returns&language=en-gb
            - link "Transactions" [ref=f4e104] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/transaction&language=en-gb
            - link "Newsletter" [ref=f4e105] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/newsletter&language=en-gb
  - contentinfo [ref=f4e106]:
    - generic [ref=f4e107]:
      - generic [ref=f4e108]:
        - generic [ref=f4e109]:
          - heading "Information" [level=5] [ref=f4e110]
          - list [ref=f4e111]:
            - listitem [ref=f4e112]:
              - link "Terms & Conditions" [ref=f4e113] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=2
            - listitem [ref=f4e114]:
              - link "Delivery Information" [ref=f4e115] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=4
            - listitem [ref=f4e116]:
              - link "About Us" [ref=f4e117] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=1
            - listitem [ref=f4e118]:
              - link "Privacy Policy" [ref=f4e119] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=3
        - generic [ref=f4e120]:
          - heading "Customer Service" [level=5] [ref=f4e121]
          - list [ref=f4e122]:
            - listitem [ref=f4e123]:
              - link "Contact Us" [ref=f4e124] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/contact&language=en-gb
            - listitem [ref=f4e125]:
              - link "Returns" [ref=f4e126] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/returns.add&language=en-gb
            - listitem [ref=f4e127]:
              - link "Site Map" [ref=f4e128] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/sitemap&language=en-gb
        - generic [ref=f4e129]:
          - heading "Extras" [level=5] [ref=f4e130]
          - list [ref=f4e131]:
            - listitem [ref=f4e132]:
              - link "Brands" [ref=f4e133] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=product/manufacturer&language=en-gb
            - listitem [ref=f4e134]:
              - link "Affiliate" [ref=f4e135] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/affiliate&language=en-gb
            - listitem [ref=f4e136]:
              - link "Specials" [ref=f4e137] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=product/special&language=en-gb
        - generic [ref=f4e138]:
          - heading "My Account" [level=5] [ref=f4e139]
          - list [ref=f4e140]:
            - listitem [ref=f4e141]:
              - link "My Account" [ref=f4e142] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/account&language=en-gb
            - listitem [ref=f4e143]:
              - link "Order History" [ref=f4e144] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/order&language=en-gb
            - listitem [ref=f4e145]:
              - link "Wish List" [ref=f4e146] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
            - listitem [ref=f4e147]:
              - link "Newsletter" [ref=f4e148] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/newsletter&language=en-gb
      - separator [ref=f4e149]
      - paragraph [ref=f4e150]:
        - text: Powered By
        - link "OpenCart" [ref=f4e151] [cursor=pointer]:
          - /url: https://www.opencart.com
        - text: Your Store © 2026
```

# Test source

```ts
  1  | /**
  2  |  * Test Case: End-to-end OpenCart customer shopping flow
  3  |  *
  4  |  * Tags: @master @sanity @regression @web
  5  |  *
  6  |  * Steps:
  7  |  * 1) Open the application and register a new customer
  8  |  * 2) Verify registration and log out
  9  |  * 3) Re-login with the created credentials
  10 |  * 4) Search and add a known product
  11 |  * 5) Verify product, quantity, price, and total in the cart
  12 |  */
  13 | 
  14 | import dotenv from 'dotenv';
  15 | import { test, expect } from '../../fixtures/pageFixtures';
  16 | import { RandomDataUtil } from '../../utils/dataGenerator';
  17 | import { Helper } from '../../utils/helper';
  18 | 
  19 | dotenv.config();
  20 | 
  21 | test('End-to-end shopping flow @master @sanity @regression @web', async ({
  22 |     page,
  23 |     homePage,
  24 |     registrationPage,
  25 |     myAccountPage,
  26 |     loginPage,
  27 |     searchResultsPage,
  28 |     productPage,
  29 |     cartPage,
  30 | }) => {
  31 |     const appUrl = 'http://localhost/opencart/';
  32 |     const firstName = RandomDataUtil.getFirstName();
  33 |     const lastName = RandomDataUtil.getLastName();
  34 |     const email = `opencart_${Date.now()}_${RandomDataUtil.getUsername()}@example.com`;
  35 |     const password = `Test@${RandomDataUtil.getPassword(12)}!`;
  36 |     const product = Helper.getProductDetails();
  37 | 
  38 |     await test.step('1) Open the application and register a new customer', async () => {
  39 |         await homePage.open(appUrl);
  40 |         await homePage.openMyAccountMenu();
  41 |         await page.getByRole('link', { name: 'Register' }).click();
  42 | 
  43 |         expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();
  44 |         await registrationPage.register(firstName, lastName, email, password);
  45 |     });
  46 | 
  47 |     await test.step('2) Verify registration and log out', async () => {
  48 |         expect(await myAccountPage.isAccountCreatedMessageVisible()).toBeTruthy();
  49 |         await myAccountPage.continueAfterRegistration();
  50 |         expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  51 | 
  52 |         await homePage.openMyAccountMenu();
  53 |         await myAccountPage.logout();
  54 |         await expect(page).toHaveURL(/route=account\/logout/);
  55 |     });
  56 | 
  57 |     await test.step('3) Re-login with the newly created credentials', async () => {
  58 |         await homePage.openMyAccountMenu();
> 59 |         await page.getByRole('link', { name: 'Login' }).click();
     |                                                         ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Login' }) resolved to 2 elements:
  60 |         expect(await loginPage.isLoginPageExists()).toBeTruthy();
  61 | 
  62 |         await loginPage.login(email, password);
  63 |         expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  64 |     });
  65 | 
  66 |     await test.step('4) Search for the product and add it to the cart', async () => {
  67 |         await homePage.open(appUrl);
  68 |         await homePage.searchProduct(product.productName);
  69 | 
  70 |         await searchResultsPage.openProduct(product.productName);
  71 |         expect(await productPage.isProductPageExists(product.productName)).toBeTruthy();
  72 | 
  73 |         await productPage.setQuantity(product.productQuantity);
  74 |         await productPage.addToCart();
  75 |         await expect(page.locator('#alert')).toContainText('Success');
  76 |     });
  77 | 
  78 |     await test.step('5) Verify product and totals in the shopping cart', async () => {
  79 |         await homePage.openShoppingCart();
  80 |         await expect(page).toHaveURL(/route=checkout\/cart/);
  81 | 
  82 |         expect(await cartPage.isProductInCart(product.productName, product.productQuantity)).toBeTruthy();
  83 |         expect(await cartPage.isProductPriceVisible(product.totalPrice)).toBeTruthy();
  84 |         expect(await cartPage.isCartTotalVisible(product.totalPrice)).toBeTruthy();
  85 |     });
  86 | 
  87 |     console.log('✅ End-to-end shopping flow completed successfully!');
  88 | });
  89 | 
```