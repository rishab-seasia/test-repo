import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class AddToCartPage {
  private readonly cartBadge: Locator;
  private readonly addToCartButton: Locator;
  private readonly firstProductName: Locator;

  constructor(private readonly page: Page) {
    this.cartBadge = page.locator('[data-testid="shopping-cart-badge"]');
    this.addToCartButton = page.locator('[data-testid="add-to-cart-sauce-labs-backpack"]');
    this.firstProductName = page.locator('[data-testid="inventory-item-sauce-labs-backpack-img"]');
  }

  async getCurrentCartCount(): Promise<number> {
    try {
      await this.cartBadge.waitFor({ state: 'visible', timeout: 1000 });
      const badgeText = await this.cartBadge.textContent();
      return badgeText ? parseInt(badgeText, 10) : 0;
    } catch {
      return 0;
    }
  }

  async addProductToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async verifyCartCountIncremented(previousCount: number): Promise<void> {
    await this.cartBadge.waitFor({ state: 'visible', timeout: 2000 });
    const updatedBadgeText = await this.cartBadge.textContent();
    const updatedCount = updatedBadgeText ? parseInt(updatedBadgeText, 10) : 0;
    expect(updatedCount).toBe(previousCount + 1);
  }

  async verifyAddToCartButtonChangedToRemove(): Promise<void> {
    const removeButton = this.page.locator('[data-testid="remove-sauce-labs-backpack"]');
    await removeButton.waitFor({ state: 'visible', timeout: 2000 });
    await expect(removeButton).toBeVisible();
  }
}
