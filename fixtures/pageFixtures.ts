import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { MyAccountPage } from '../pages/MyAccountPage';
import { LoginPage } from '../pages/LoginPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { AdminCustomerPage } from '../pages/AdminCustomerPage';

type PageFixtures = {
    homePage: HomePage;
    registrationPage: RegistrationPage;
    myAccountPage: MyAccountPage;
    loginPage: LoginPage;
    searchResultsPage: SearchResultsPage;
    productPage: ProductPage;
    cartPage: CartPage;
    adminLoginPage: AdminLoginPage;
    adminCustomerPage: AdminCustomerPage;
};

export const test = base.extend<PageFixtures>({
    homePage: async ({ page }, use) => use(new HomePage(page)),
    registrationPage: async ({ page }, use) => use(new RegistrationPage(page)),
    myAccountPage: async ({ page }, use) => use(new MyAccountPage(page)),
    loginPage: async ({ page }, use) => use(new LoginPage(page)),
    searchResultsPage: async ({ page }, use) => use(new SearchResultsPage(page)),
    productPage: async ({ page }, use) => use(new ProductPage(page)),
    cartPage: async ({ page }, use) => use(new CartPage(page)),
    adminLoginPage: async ({ page }, use) => use(new AdminLoginPage(page)),
    adminCustomerPage: async ({ page }, use) => use(new AdminCustomerPage(page)),
});

export { expect } from '@playwright/test';
