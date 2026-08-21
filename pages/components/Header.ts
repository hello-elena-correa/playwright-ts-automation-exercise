import { Page, Locator } from "@playwright/test";

export class Header {
  readonly deleteAccountLink: Locator;

  constructor(private page: Page) {
    this.deleteAccountLink = page.getByRole("link", {
      name: " Delete Account",
    });
  }
}
