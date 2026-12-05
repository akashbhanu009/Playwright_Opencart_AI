# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\end-to-end-shopping.spec.ts >> End-to-end shopping flow @master @sanity @regression @web
- Location: tests\web\end-to-end-shopping.spec.ts:21:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [ref=f5e1]:
  - navigation [ref=f5e2]:
    - generic [ref=f5e4]:
      - list [ref=f5e6]:
        - listitem [ref=f5e7]:
          - button [ref=f5e10] [cursor=pointer]:
            - strong [ref=f5e11]: $
            - text: Currency
        - listitem
      - list [ref=f5e14]:
        - listitem [ref=f5e15]:
          - link "123456789" [ref=f5e16] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=information/contact&language=en-gb
        - listitem [ref=f5e18]:
          - button "My Account" [ref=f5e20] [cursor=pointer]
        - listitem [ref=f5e23]:
          - link "Wish List (0)" [ref=f5e24] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
        - listitem [ref=f5e26]:
          - link "Shopping Cart" [ref=f5e27] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=checkout/cart&language=en-gb
        - listitem [ref=f5e29]:
          - link "Checkout" [ref=f5e30] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=checkout/checkout&language=en-gb
  - banner [ref=f5e32]:
    - generic [ref=f5e34]:
      - link [ref=f5e37] [cursor=pointer]:
        - /url: http://localhost/opencart/index.php?route=common/home&language=en-gb
        - img "Your Store" [ref=f5e38]
      - generic [ref=f5e40]:
        - textbox "Search" [ref=f5e41]
        - button [ref=f5e42] [cursor=pointer]
      - button "0 item(s) - $0.00" [ref=f5e46] [cursor=pointer]
  - main [ref=f5e48]:
    - navigation [ref=f5e50]:
      - list [ref=f5e52]:
        - listitem [ref=f5e53]:
          - link "Desktops" [ref=f5e54] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=20
        - listitem [ref=f5e55]:
          - link "Laptops & Notebooks" [ref=f5e56] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=18
        - listitem [ref=f5e57]:
          - link "Components" [ref=f5e58] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=25
        - listitem [ref=f5e59]:
          - link "Tablets" [ref=f5e60] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=57
        - listitem [ref=f5e61]:
          - link "Software" [ref=f5e62] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=17
        - listitem [ref=f5e63]:
          - link "Phones & PDAs" [ref=f5e64] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=24
        - listitem [ref=f5e65]:
          - link "Cameras" [ref=f5e66] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=33
        - listitem [ref=f5e67]:
          - link "MP3 Players" [ref=f5e68] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=34
    - generic [ref=f5e69]:
      - list [ref=f5e70]:
        - listitem [ref=f5e71]:
          - link [ref=f5e72] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=common/home&language=en-gb
        - listitem [ref=f5e74]:
          - link "Account" [ref=f5e75] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=account/account&language=en-gb
        - listitem [ref=f5e76]:
          - link "Login" [ref=f5e77] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=account/login&language=en-gb
      - generic [ref=f5e78]:
        - generic [ref=f5e80]:
          - generic [ref=f5e82]:
            - heading "New Customer" [level=2] [ref=f5e83]
            - paragraph [ref=f5e84]:
              - strong [ref=f5e85]: Register Account
            - paragraph [ref=f5e86]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
            - link "Continue" [ref=f5e88] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/register&language=en-gb
          - generic [ref=f5e91]:
            - heading "Returning Customer" [level=2] [ref=f5e92]
            - paragraph [ref=f5e93]:
              - strong [ref=f5e94]: I am a returning customer
            - generic [ref=f5e95]:
              - generic [ref=f5e96]: E-Mail Address
              - textbox "E-Mail Address" [ref=f5e97]: opencart_1796224847564_Bridgette.Gutkowski28@example.com
            - generic [ref=f5e98]:
              - generic [ref=f5e99]: Password
              - textbox "Password" [active] [ref=f5e100]: Test@NnRL7e5UkQu7!
              - link "Forgotten Password" [ref=f5e101] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/forgotten&language=en-gb
            - button "Login" [ref=f5e103] [cursor=pointer]
        - complementary [ref=f5e104]:
          - generic [ref=f5e105]:
            - link "Login" [ref=f5e106] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/login&language=en-gb
            - link "Register" [ref=f5e107] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/register&language=en-gb
            - link "Forgotten Password" [ref=f5e108] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/forgotten&language=en-gb
            - link "My Account" [ref=f5e109] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/account&language=en-gb
            - link "Payment Methods" [ref=f5e110] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/payment_method&language=en-gb
            - link "Address Book" [ref=f5e111] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/address&language=en-gb
            - link "Wish List" [ref=f5e112] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
            - link "Order History" [ref=f5e113] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/order&language=en-gb
            - link "Downloads" [ref=f5e114] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/download&language=en-gb
            - link "Subscriptions" [ref=f5e115] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/subscription&language=en-gb
            - link "Reward Points" [ref=f5e116] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/reward&language=en-gb
            - link "Returns" [ref=f5e117] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/returns&language=en-gb
            - link "Transactions" [ref=f5e118] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/transaction&language=en-gb
            - link "Newsletter" [ref=f5e119] [cursor=pointer]:
              - /url: http://localhost/opencart/index.php?route=account/newsletter&language=en-gb
  - contentinfo [ref=f5e120]:
    - generic [ref=f5e121]:
      - generic [ref=f5e122]:
        - generic [ref=f5e123]:
          - heading "Information" [level=5] [ref=f5e124]
          - list [ref=f5e125]:
            - listitem [ref=f5e126]:
              - link "Terms & Conditions" [ref=f5e127] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=2
            - listitem [ref=f5e128]:
              - link "Delivery Information" [ref=f5e129] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=4
            - listitem [ref=f5e130]:
              - link "About Us" [ref=f5e131] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=1
            - listitem [ref=f5e132]:
              - link "Privacy Policy" [ref=f5e133] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=3
        - generic [ref=f5e134]:
          - heading "Customer Service" [level=5] [ref=f5e135]
          - list [ref=f5e136]:
            - listitem [ref=f5e137]:
              - link "Contact Us" [ref=f5e138] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/contact&language=en-gb
            - listitem [ref=f5e139]:
              - link "Returns" [ref=f5e140] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/returns.add&language=en-gb
            - listitem [ref=f5e141]:
              - link "Site Map" [ref=f5e142] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/sitemap&language=en-gb
        - generic [ref=f5e143]:
          - heading "Extras" [level=5] [ref=f5e144]
          - list [ref=f5e145]:
            - listitem [ref=f5e146]:
              - link "Brands" [ref=f5e147] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=product/manufacturer&language=en-gb
            - listitem [ref=f5e148]:
              - link "Affiliate" [ref=f5e149] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/affiliate&language=en-gb
            - listitem [ref=f5e150]:
              - link "Specials" [ref=f5e151] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=product/special&language=en-gb
        - generic [ref=f5e152]:
          - heading "My Account" [level=5] [ref=f5e153]
          - list [ref=f5e154]:
            - listitem [ref=f5e155]:
              - link "My Account" [ref=f5e156] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/account&language=en-gb
            - listitem [ref=f5e157]:
              - link "Order History" [ref=f5e158] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/order&language=en-gb
            - listitem [ref=f5e159]:
              - link "Wish List" [ref=f5e160] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
            - listitem [ref=f5e161]:
              - link "Newsletter" [ref=f5e162] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/newsletter&language=en-gb
      - separator [ref=f5e163]
      - paragraph [ref=f5e164]:
        - text: Powered By
        - link "OpenCart" [ref=f5e165] [cursor=pointer]:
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
  41 |         await homePage.openRegistration();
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
  59 |         await homePage.openLogin();
  60 |         expect(await loginPage.isLoginPageExists()).toBeTruthy();
  61 | 
  62 |         await loginPage.login(email, password);
> 63 |         expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
     |                                                             ^ Error: expect(received).toBeTruthy()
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