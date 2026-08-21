import { test } from "../fixtures/pages.js";
import { expect } from "@playwright/test";

import { SIGNUP_DATA } from "../data/signUp.js";

test.beforeEach(async ({ homePage }) => {
  await homePage.authLink.click();
});

test.describe("Sign up", () => {
  (test("Successful registration for a new user using mandatory fields", async ({
    authPage,
    signUpPage,
    accountCreatedPage,
  }) => {
    await authPage.signUp(
      SIGNUP_DATA.authPage.name,
      SIGNUP_DATA.authPage.email,
    );
    await signUpPage.signUp(SIGNUP_DATA.signUpPage.basicUser);
    await expect(accountCreatedPage.accountTitle).toHaveText(
      "Account Created!",
    );
    await accountCreatedPage.continueLink.click();
  }),
    test("Successful registration for a new user using all fields", async ({
      authPage,
      signUpPage,
      accountCreatedPage,
    }) => {
      await authPage.signUp(
        SIGNUP_DATA.authPage.name,
        SIGNUP_DATA.authPage.email,
      );
      await signUpPage.signUp(SIGNUP_DATA.signUpPage.completeUser);
      await expect(accountCreatedPage.accountTitle).toHaveText(
        "Account Created!",
      );
      await accountCreatedPage.continueLink.click();
    }));
});

test.afterEach(async ({ header }) => {
  if (await header.deleteAccountLink.isVisible()) {
    await header.deleteAccountLink.click();
  }
});
