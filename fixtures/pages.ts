import { test as base } from "@playwright/test";
import { HomePage } from "../pages/HomePage.js";
import { AuthPage } from "../pages/AuthPage.js";
import { SignUpPage } from "../pages/SignUpPage.js";
import { AccountCreatedPage } from "../pages/AccountCreatedPage.js";
import { Header } from "../pages/components/Header.js";

export const test = base.extend<{
  homePage: HomePage;
  authPage: AuthPage;
  signUpPage: SignUpPage;
  accountCreatedPage: AccountCreatedPage;
  header: Header;
}>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await page.goto("/");
    await use(homePage);
  },
  authPage: async ({ page }, use) => {
    await use(new AuthPage(page));
  },
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },
  accountCreatedPage: async ({ page }, use) => {
    await use(new AccountCreatedPage(page));
  },
  header: async ({ page }, use) => {
    await use(new Header(page));
  },
});
