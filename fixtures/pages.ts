import { test as base, expect, Page } from "@playwright/test";
import { HomePage } from "../pages/HomePage.js";
import { AuthPage } from "../pages/AuthPage.js";
import { SignUpPage } from "../pages/SignUpPage.js";
import { AccountCreatedPage } from "../pages/AccountCreatedPage.js";
import { Header } from "../pages/components/Header.js";
import { SignUpUser } from "../types/SignUpUser.js";
import { SIGNUP_DATA } from "../data/signUp.js";
import { LOGIN_DATA } from "../data/login.js";

async function cleanUser(
  page: Page,
  homePage: HomePage,
  authPage: AuthPage,
  header: Header,
  user: SignUpUser,
) {
  await homePage.authLink.click();

  await authPage.login(user.email, user.password);

  if (await header.deleteAccountLink.isVisible()) {
    await header.deleteAccountLink.click();
  }

  await page.goto("/");
  await homePage.authLink.click();
}

async function ensureUserExists(
  page: Page,
  homePage: HomePage,
  authPage: AuthPage,
  signUpPage: SignUpPage,
  header: Header,
  accountCreatedPage: AccountCreatedPage,
  user: SignUpUser,
) {
  await homePage.authLink.click();

  await authPage.login(user.email, user.password);

  if (await header.deleteAccountLink.isVisible()) {
    await header.logoutLink.click();
    return;
  }

  await expect(authPage.wrongLoginMsg).toBeVisible();

  await authPage.signUp(user.name, user.email);

  await signUpPage.signUp(user);

  await expect(accountCreatedPage.accountTitle).toHaveText("Account Created!");

  await accountCreatedPage.continueLink.click();
}

export const test = base.extend<{
  homePage: HomePage;
  authPage: AuthPage;
  signUpPage: SignUpPage;
  accountCreatedPage: AccountCreatedPage;
  header: Header;
  basicUser: SignUpUser;
  completeUser: SignUpUser;
  existingUser: SignUpUser;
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
  },
  existingUser: async (
    { page, homePage, authPage, signUpPage, accountCreatedPage, header },
    use,
  ) => {
    const user = SIGNUP_DATA.signUp.basicUser;

    await ensureUserExists(
      page,
      homePage,
      authPage,
      signUpPage,
      header,
      accountCreatedPage,
      user,
    );

    await use(user);
  },
});
