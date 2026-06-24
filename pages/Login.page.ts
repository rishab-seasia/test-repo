import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly inventoryHeading: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput    = page.getByTestId('user-name');
    this.passwordInput    = page.getByTestId('password');
    this.loginButton      = page.getByTestId('login-button');
    // Verify landing on inventory page by the app logo text
    this.inventoryHeading = page.getByText('Swag Labs');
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
    // Wait for SPA navigation to complete
    await this.page.waitForURL('**/inventory.html');
  }

  async verifyInventoryPageVisible(): Promise<void> {
    await expect(this.inventoryHeading).toBeVisible();
  }
}
