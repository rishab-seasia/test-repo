import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginBtn: Locator;
  private readonly inventoryContainer: Locator;
  private readonly errorMessage: Locator;
  private readonly loginForm: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginBtn = page.locator('#login-button');
    this.inventoryContainer = page.locator('.inventory_container');
    this.errorMessage = page.locator('[data-test="error"]');
    this.loginForm = page.getByRole('form');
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

  async getErrorMessage(): Promise<string> {
    await this.errorMessage.waitFor({ state: 'visible', timeout: 5000 });
    return await this.errorMessage.textContent() || '';
  }

  async verifyErrorMessageDisplayed(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    const actualMessage = await this.getErrorMessage();
    await expect(actualMessage).toContain(expectedMessage);
  }

  async isLoginFormVisible(): Promise<boolean> {
    return await this.loginForm.isVisible();
  }

  async verifyUserOnLoginPage(): Promise<void> {
    await this.page.waitForURL(process.env.APPLICATION_BASE_URL!);
  }
}
