import { Page, Locator } from "@playwright/test";

export class Header {
  readonly deleteAccountLink: Locator;
  readonly logoutLink: Locator;

  constructor(private page: Page) {
    this.deleteAccountLink = page.getByRole("link", {
      name: " Delete Account",
    });
    this.logoutLink = page.getByRole("link", {
      name: "Logout",
    });
  }
}
