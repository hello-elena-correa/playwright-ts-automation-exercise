import { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly authLink: Locator;

  constructor(private page: Page) {
    this.authLink = page.getByRole("link", { name: " Signup / Login" });
  }
}
