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
- generic [ref=f2e1]:
  - navigation [ref=f2e2]:
    - generic [ref=f2e4]:
      - list [ref=f2e6]:
        - listitem [ref=f2e7]:
          - button [ref=f2e10] [cursor=pointer]:
            - strong [ref=f2e11]: $
            - text: Currency
        - listitem
      - list [ref=f2e14]:
        - listitem [ref=f2e15]:
          - link "123456789" [ref=f2e16] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=information/contact&language=en-gb
        - listitem [ref=f2e18]:
          - button "My Account" [ref=f2e20] [cursor=pointer]
        - listitem [ref=f2e23]:
          - link "Wish List (0)" [ref=f2e24] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
        - listitem [ref=f2e26]:
          - link "Shopping Cart" [ref=f2e27] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=checkout/cart&language=en-gb
        - listitem [ref=f2e29]:
          - link "Checkout" [ref=f2e30] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=checkout/checkout&language=en-gb
  - banner [ref=f2e32]:
    - generic [ref=f2e34]:
      - link [ref=f2e37] [cursor=pointer]:
        - /url: http://localhost/opencart/index.php?route=common/home&language=en-gb
        - img "Your Store" [ref=f2e38]
      - generic [ref=f2e40]:
        - textbox "Search" [ref=f2e41]
        - button [ref=f2e42] [cursor=pointer]
      - button "0 item(s) - $0.00" [ref=f2e46] [cursor=pointer]
  - main [ref=f2e48]:
    - navigation [ref=f2e50]:
      - list [ref=f2e52]:
        - listitem [ref=f2e53]:
          - link "Desktops" [ref=f2e54] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=20
        - listitem [ref=f2e55]:
          - link "Laptops & Notebooks" [ref=f2e56] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=18
        - listitem [ref=f2e57]:
          - link "Components" [ref=f2e58] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=25
        - listitem [ref=f2e59]:
          - link "Tablets" [ref=f2e60] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=57
        - listitem [ref=f2e61]:
          - link "Software" [ref=f2e62] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=17
        - listitem [ref=f2e63]:
          - link "Phones & PDAs" [ref=f2e64] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=24
        - listitem [ref=f2e65]:
          - link "Cameras" [ref=f2e66] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=33
        - listitem [ref=f2e67]:
          - link "MP3 Players" [ref=f2e68] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/category&language=en-gb&path=34
    - generic [ref=f2e69]:
      - list [ref=f2e70]:
        - listitem [ref=f2e71]:
          - link [ref=f2e72] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=common/home&language=en-gb
        - listitem [ref=f2e74]:
          - link "Search" [ref=f2e75] [cursor=pointer]:
            - /url: http://localhost/opencart/index.php?route=product/search&language=en-gb&search=
      - generic [ref=f2e77]:
        - heading "Search -" [level=1] [ref=f2e78]
        - generic [ref=f2e79]: Search Criteria
        - generic [ref=f2e82]:
          - generic [ref=f2e83]:
            - textbox "Search Criteria" [ref=f2e84]:
              - /placeholder: Keywords
            - generic [ref=f2e85]:
              - checkbox "Search in product descriptions" [ref=f2e86]
              - generic [ref=f2e87]: Search in product descriptions
          - generic [ref=f2e88]:
            - combobox [ref=f2e89]:
              - option "All Categories" [selected]
              - option "Desktops"
              - option "PC"
              - option "Mac"
              - option "Laptops & Notebooks"
              - option "Macs"
              - option "Windows"
              - option "Components"
              - option "Mice and Trackballs"
              - option "Monitors"
              - option "test 1"
              - option "test 2"
              - option "Printers"
              - option "Scanners"
              - option "Web Cameras"
              - option "Tablets"
              - option "Software"
              - option "Phones & PDAs"
              - option "Cameras"
              - option "MP3 Players"
              - option "test 11"
              - option "test 12"
              - option "test 15"
              - option "test 16"
              - option "test 17"
              - option "test 18"
              - option "test 19"
              - option "test 20"
              - option "test 25"
              - option "test 21"
              - option "test 22"
              - option "test 23"
              - option "test 24"
              - option "test 4"
              - option "test 5"
              - option "test 6"
              - option "test 7"
              - option "test 8"
              - option "test 9"
            - generic [ref=f2e90]:
              - checkbox "Search in subcategories" [disabled]
              - generic [ref=f2e91]: Search in subcategories
        - button "Search" [ref=f2e94] [cursor=pointer]
        - separator [ref=f2e95]
        - heading "Products meeting the search criteria" [level=2] [ref=f2e96]
        - paragraph [ref=f2e97]: There is no product that matches the search criteria.
  - contentinfo [ref=f2e98]:
    - generic [ref=f2e99]:
      - generic [ref=f2e100]:
        - generic [ref=f2e101]:
          - heading "Information" [level=5] [ref=f2e102]
          - list [ref=f2e103]:
            - listitem [ref=f2e104]:
              - link "Terms & Conditions" [ref=f2e105] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=2
            - listitem [ref=f2e106]:
              - link "Delivery Information" [ref=f2e107] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=4
            - listitem [ref=f2e108]:
              - link "About Us" [ref=f2e109] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=1
            - listitem [ref=f2e110]:
              - link "Privacy Policy" [ref=f2e111] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/information&language=en-gb&information_id=3
        - generic [ref=f2e112]:
          - heading "Customer Service" [level=5] [ref=f2e113]
          - list [ref=f2e114]:
            - listitem [ref=f2e115]:
              - link "Contact Us" [ref=f2e116] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/contact&language=en-gb
            - listitem [ref=f2e117]:
              - link "Returns" [ref=f2e118] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/returns.add&language=en-gb
            - listitem [ref=f2e119]:
              - link "Site Map" [ref=f2e120] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=information/sitemap&language=en-gb
        - generic [ref=f2e121]:
          - heading "Extras" [level=5] [ref=f2e122]
          - list [ref=f2e123]:
            - listitem [ref=f2e124]:
              - link "Brands" [ref=f2e125] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=product/manufacturer&language=en-gb
            - listitem [ref=f2e126]:
              - link "Affiliate" [ref=f2e127] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/affiliate&language=en-gb
            - listitem [ref=f2e128]:
              - link "Specials" [ref=f2e129] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=product/special&language=en-gb
        - generic [ref=f2e130]:
          - heading "My Account" [level=5] [ref=f2e131]
          - list [ref=f2e132]:
            - listitem [ref=f2e133]:
              - link "My Account" [ref=f2e134] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/account&language=en-gb
            - listitem [ref=f2e135]:
              - link "Order History" [ref=f2e136] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/order&language=en-gb
            - listitem [ref=f2e137]:
              - link "Wish List" [ref=f2e138] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/wishlist&language=en-gb
            - listitem [ref=f2e139]:
              - link "Newsletter" [ref=f2e140] [cursor=pointer]:
                - /url: http://localhost/opencart/index.php?route=account/newsletter&language=en-gb
      - separator [ref=f2e141]
      - paragraph [ref=f2e142]:
        - text: Powered By
        - link "OpenCart" [ref=f2e143] [cursor=pointer]:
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
> 48 |         expect(await myAccountPage.isAccountCreatedMessageVisible()).toBeTruthy();
     |                                                                      ^ Error: expect(received).toBeTruthy()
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
  59 |         await page.getByRole('link', { name: 'Login' }).click();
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