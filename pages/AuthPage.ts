import { Page, Locator } from "@playwright/test";

export class AuthPage {
  readonly loginEmail: Locator;
  readonly loginPassword: Locator;
  readonly loginBtn: Locator;
  readonly signUpName: Locator;
  readonly signUpEmail: Locator;
  readonly signUpBtn: Locator;
  readonly wrongLoginMsg: Locator;

  constructor(private page: Page) {
    this.signUpName = page.locator('[data-qa="signup-name"]');
    this.signUpEmail = page.locator('[data-qa="signup-email"]');
    this.signUpBtn = page.locator('[data-qa="signup-button"]');
    this.loginEmail = page.locator('[data-qa="login-email"]');
    this.loginPassword = page.locator('[data-qa="login-password"]');
    this.loginBtn = page.locator('[data-qa="login-button"]');
    this.wrongLoginMsg = page.getByText('Your email or password is incorrect!', { exact: true });
  }

  async signUp(name: string, email: string) {
    await this.signUpName.fill(name);
    await this.signUpEmail.fill(email);
    await this.signUpBtn.click();
  }

  async login(email: string, password: string) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginBtn.click();
  }
}
