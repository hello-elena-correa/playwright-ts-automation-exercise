import { test } from "../fixtures/pages.js";
import { expect } from "@playwright/test";
import { LOGIN_DATA } from "../data/login.js";

test.describe("Login", () => {
  test("Successful login with valid credentials", async ({
    homePage,
    authPage,
    header,
    existingUser,
  }) => {

    await homePage.authLink.click();

    await authPage.login(existingUser.email, existingUser.password);

    await expect(header.deleteAccountLink).toBeVisible();
  });

  test("Unsuccessful login with non-valid credentials", async ({
    homePage,
    authPage
  }) => {
    await homePage.authLink.click();

    await authPage.login(LOGIN_DATA.invalidUser.email, LOGIN_DATA.invalidUser.password);

    await expect(authPage.wrongLoginMsg).toBeVisible;
  })
});
