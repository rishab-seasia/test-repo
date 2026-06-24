import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginBtn: Locator;
  private readonly inventoryContainer: Locator;
  private readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginBtn = page.locator('#login-button');
    this.inventoryContainer = page.locator('.inventory_container');
    this.errorMessage = page.getByTestId('error');
  }

  async navigate(): Promise<void> {
    await this.page.goto(process.env.APPLICATION_BASE_URL!);
  }

  async fillUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickLoginBtn(): Promise<void> {
    await this.loginBtn.click();
  }

  async verifyLoginSuccess(): Promise<void> {
    await expect(this.inventoryContainer).toBeVisible();
    await this.page.waitForURL(/inventory/);
  }

  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  async verifyStillOnLoginPage(): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginBtn).toBeVisible();
    const url = this.page.url();
    if (url.includes('inventory')) {
      throw new Error('User should remain on login page, but was redirected to inventory');
    }
  }
}
