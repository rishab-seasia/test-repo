import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class OrderCompletionPage {
  private readonly addBackpackButton: Locator;
  private readonly cartBadge: Locator;
  private readonly cartIcon: Locator;
  private readonly checkoutButton: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly inventoryItems: Locator;
  private readonly subtotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;
  private readonly finishButton: Locator;
  private readonly confirmationContainer: Locator;
  private readonly completeHeader: Locator;

  constructor(private readonly page: Page) {
    this.addBackpackButton    = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.cartBadge            = page.getByTestId('shopping-cart-badge');
    this.cartIcon             = page.getByTestId('shopping-cart-link');
    this.checkoutButton       = page.getByTestId('checkout');
    this.firstNameInput       = page.getByTestId('firstName');
    this.lastNameInput        = page.getByTestId('lastName');
    this.postalCodeInput      = page.getByTestId('postalCode');
    this.continueButton       = page.getByTestId('continue');
    this.inventoryItems       = page.getByTestId('inventory-item');
    this.subtotalLabel        = page.getByTestId('subtotal-label');
    this.taxLabel             = page.getByTestId('tax-label');
    this.totalLabel           = page.getByTestId('total-label');
    this.finishButton         = page.getByTestId('finish');
    this.confirmationContainer = page.getByTestId('checkout-complete-container');
    this.completeHeader       = page.getByTestId('complete-header');
  }

  async addBackpackToCart(): Promise<void> {
    await this.addBackpackButton.click();
  }

  async verifyCartBadgeCount(expected: string): Promise<void> {
    await expect(this.cartBadge).toHaveText(expected);
  }

  async clickCartIcon(): Promise<void> {
    await this.cartIcon.click();
    await this.page.waitForURL('**/cart.html');
  }

  async verifyCartPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  async clickCheckoutButton(): Promise<void> {
    await this.checkoutButton.click();
    await this.page.waitForURL('**/checkout-step-one.html');
  }

  async verifyCheckoutInfoPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
  }

  async fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string,
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinueButton(): Promise<void> {
    await this.continueButton.click();
    await this.page.waitForURL('**/checkout-step-two.html');
  }

  async verifyCheckoutOverviewPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
  }

  async reviewOrderSummary(): Promise<void> {
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  async verifyOrderSummaryVisible(): Promise<void> {
    await expect(this.subtotalLabel).toBeVisible();
    await expect(this.taxLabel).toBeVisible();
    await expect(this.totalLabel).toBeVisible();
  }

  async clickFinishButton(): Promise<void> {
    await this.finishButton.click();
    await this.page.waitForURL('**/checkout-complete.html');
  }

  async verifyConfirmationPageLoaded(): Promise<void> {
    await expect(this.confirmationContainer).toBeVisible();
  }

  async verifyThankYouMessage(): Promise<void> {
    // DOM text is mixed-case; CSS text-transform makes it appear uppercase on screen
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }

  async verifyCheckoutCompleteUrl(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
  }
}
