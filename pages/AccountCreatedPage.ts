import { Page, Locator } from "@playwright/test";

export class AccountCreatedPage {
  readonly accountTitle: Locator;
  readonly continueLink: Locator;

  constructor(private page: Page) {
    this.accountTitle = page.locator('[data-qa="account-created"]');
    this.continueLink = page.getByRole("link", { name: "Continue" });
  }
}
