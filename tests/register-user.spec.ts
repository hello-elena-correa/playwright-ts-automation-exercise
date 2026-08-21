import { test } from "../fixtures/pages.js";
import { expect } from "@playwright/test";

test.describe("Sign up", () => {
  (test("Successful registration for a new user using mandatory fields", async ({
    authPage,
    signUpPage,
    accountCreatedPage,
    basicUser
  }) => {
    await authPage.signUp(
      basicUser.name,
      basicUser.email
    );
    await signUpPage.signUp(basicUser);
    await expect(accountCreatedPage.accountTitle).toHaveText(
      "Account Created!",
    );
    await accountCreatedPage.continueLink.click();
  }),
    test("Successful registration for a new user using all fields", async ({
      authPage,
      signUpPage,
      accountCreatedPage,
      completeUser
    }) => {
      await authPage.signUp(
        completeUser.name,
        completeUser.email,
      );
      await signUpPage.signUp(completeUser);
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
