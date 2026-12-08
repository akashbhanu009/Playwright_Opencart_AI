/**
 * Test Case: End-to-end OpenCart customer shopping flow
 *
 * Tags: @master @sanity @regression @web @end-to-end
 *
 * Steps:
 * 1) Open the application and register a new customer
 * 2) Verify registration and log out
 * 3) Re-login with the created credentials
 * 4) Search and add a known product
 * 5) Verify product, quantity, price, and total in the cart
 */

import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

dotenv.config();

test('End-to-end shopping flow @master @sanity @regression @web @end-to-end', async ({
    page,
    homePage,
    registrationPage,
    myAccountPage,
    loginPage,
    searchResultsPage,
    productPage,
    cartPage,
}) => {
    const appUrl = process.env.WEB_APP_URL || 'http://localhost/opencart/';
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = `opencart_${Date.now()}_${RandomDataUtil.getUsername()}@example.com`;
    const password = `Test@${RandomDataUtil.getPassword(12)}!`;
    const product = Helper.getProductDetails();

    await test.step('1) Open the application and register a new customer', async () => {
        await homePage.open(appUrl);
        await homePage.openMyAccountMenu();
        await homePage.openRegistration();

        expect(await registrationPage.isRegistrationPageExists()).toBeTruthy();
        await registrationPage.register(firstName, lastName, email, password);
    });

    await test.step('2) Verify registration and log out', async () => {
        expect(await myAccountPage.isAccountCreatedMessageVisible()).toBeTruthy();
        await myAccountPage.continueAfterRegistration();
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();

        await homePage.openMyAccountMenu();
        await myAccountPage.logout();
        await expect(page).toHaveURL(/route=account\/logout/);
    });

    await test.step('3) Re-login with the newly created credentials', async () => {
        await homePage.openMyAccountMenu();
        await homePage.openLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();

        await loginPage.login(email, password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('4) Search for the product and add it to the cart', async () => {
        await homePage.open(appUrl);
        await homePage.searchProduct(product.productName);

        await searchResultsPage.openProduct(product.productName);
        expect(await productPage.isProductPageExists(product.productName)).toBeTruthy();

        await productPage.setQuantity(product.productQuantity);
        await productPage.addToCart();
        await expect(page.locator('#alert')).toContainText('Success');
    });

    await test.step('5) Verify product and totals in the shopping cart', async () => {
        await homePage.openShoppingCart();
        await expect(page).toHaveURL(/route=checkout\/cart/);

        expect(await cartPage.isProductInCart(product.productName, product.productQuantity)).toBeTruthy();
        expect(await cartPage.isProductPriceVisible(product.totalPrice)).toBeTruthy();
        expect(await cartPage.isCartTotalVisible(product.totalPrice)).toBeTruthy();
    });

    console.log('✅ End-to-end shopping flow completed successfully!');
});
