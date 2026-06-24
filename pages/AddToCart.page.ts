import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class AddToCartPage {
  private readonly cartBadge: Locator;
  private readonly inventoryContainer: Locator;
  private readonly addToCartButtons: Locator;
  private readonly removeButtons: Locator;
  private readonly productLinkByName: (productName: string) => Locator;

  constructor(private readonly page: Page) {
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.inventoryContainer = page.locator('.inventory_container');
    this.addToCartButtons = page.locator('button[id*="add-to-cart"]');
    this.removeButtons = page.locator('button[id*="remove"]');
    this.productLinkByName = (productName: string) => page.getByText(productName).first();
  }

  async getCartBadgeCount(): Promise<number> {
    try {
      const badgeText = await this.cartBadge.textContent();
      return badgeText ? parseInt(badgeText, 10) : 0;
    } catch {
      return 0;
    }
  }

  async selectProduct(productName: string): Promise<void> {
    const productLink = this.productLinkByName(productName);
    await expect(productLink).toBeVisible();
    await productLink.click();
  }

  async clickAddToCartButton(): Promise<void> {
    const addToCartButton = this.addToCartButtons.last();
    await expect(addToCartButton).toBeVisible();
    await addToCartButton.click();
  }

  async waitForButtonStateChange(): Promise<void> {
    // Wait 200ms for DOM to update after button click
    await this.page.waitForTimeout(200);
  }

  getRemoveButton(): Locator {
    return this.removeButtons.last();
  }
}
