import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly pageTitle: Locator;
  private readonly inventoryList: Locator;
  private readonly inventoryItems: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput  = page.locator('[data-test="username"]');
    this.passwordInput  = page.locator('[data-test="password"]');
    this.loginButton    = page.locator('[data-test="login-button"]');
    this.pageTitle      = page.locator('.title');
    this.inventoryList  = page.locator('.inventory_list');
    this.inventoryItems = page.locator('.inventory_item');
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

  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
    // Wait for redirect to confirm authentication succeeded
    await this.page.waitForURL('**/inventory.html');
  }

  async verifyInventoryPageUrl(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html/);
  }

  async verifyProductsListVisible(): Promise<void> {
    // Guard: ensure inventory list is rendered before asserting items
    await this.inventoryList.waitFor({ state: 'visible' });
    await expect(this.pageTitle).toHaveText('Products');
    await expect(this.inventoryItems).toHaveCount(6);
  }
}
