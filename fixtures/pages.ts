import { test as base, Page } from "@playwright/test";
import { HomePage } from "../pages/HomePage.js";
import { AuthPage } from "../pages/AuthPage.js";
import { SignUpPage } from "../pages/SignUpPage.js";
import { AccountCreatedPage } from "../pages/AccountCreatedPage.js";
import { Header } from "../pages/components/Header.js";
import { SignUpUser } from "../types/SignUpUser.js";
import { SIGNUP_DATA } from "../data/signUp.js";

async function cleanUser(
  page: Page,
  homePage: HomePage,
  authPage: AuthPage,
  header: Header,
  user: SignUpUser
) {
  await homePage.authLink.click();

  await authPage.login(user.email, user.password);

  if (await header.deleteAccountLink.isVisible()) {
    await header.deleteAccountLink.click();
  }

  await page.goto('/');
  await homePage.authLink.click();
}

export const test = base.extend<{
  homePage: HomePage;
  authPage: AuthPage;
  signUpPage: SignUpPage;
  accountCreatedPage: AccountCreatedPage;
  header: Header;
  basicUser: SignUpUser;
  completeUser: SignUpUser;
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
  basicUser: async ({ page, homePage, authPage, header }, use) => {
    const user = SIGNUP_DATA.signUp.basicUser;
    await cleanUser(page, homePage, authPage, header, user);
    await use(user);
  },
  completeUser: async ({ page, homePage, authPage, header }, use) => {
    const user = SIGNUP_DATA.signUp.completeUser;
    await cleanUser(page, homePage, authPage, header, user);
    await use(user);
  }
});
