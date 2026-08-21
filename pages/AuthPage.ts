import { Page, Locator } from "@playwright/test";

export class AuthPage {
  readonly signUpName: Locator;
  readonly signUpEmail: Locator;
  readonly signUpBtn: Locator;

  constructor(private page: Page) {
    this.signUpName = page.locator('[data-qa="signup-name"]');
    this.signUpEmail = page.locator('[data-qa="signup-email"]');
    this.signUpBtn = page.locator('[data-qa="signup-button"]');
  }

  async signUp(name: string, email: string) {
    await this.signUpName.fill(name);
    await this.signUpEmail.fill(email);
    await this.signUpBtn.click();
  }
}
