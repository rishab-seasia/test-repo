import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class AddToCartPage {
  private readonly cartBadge: Locator;
  private readonly backpackAddToCartBtn: Locator;
  private readonly backpackRemoveBtn: Locator;
  private readonly backpackProduct: Locator;

  constructor(private readonly page: Page) {
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.backpackProduct = page.locator('[data-testid="inventory-item-sauce-labs-backpack"]');
    this.backpackAddToCartBtn = this.backpackProduct.getByRole('button', { name: /Add to cart/ });
    this.backpackRemoveBtn = this.backpackProduct.getByRole('button', { name: /Remove/ });
  }

  async getCartBadgeCount(): Promise<number> {
    const cartText = await this.cartBadge.textContent();
    return cartText ? parseInt(cartText.trim(), 10) : 0;
  }

  async selectBackpackProduct(): Promise<void> {
    await this.backpackProduct.scrollIntoViewIfNeeded();
    await expect(this.backpackProduct).toBeVisible();
  }

  async clickAddToCartBtn(): Promise<void> {
    await this.backpackAddToCartBtn.click();
    // Wait for button state change after click
    await this.page.waitForTimeout(500);
  }

  async verifyCartBadgeIncremented(previousCount: number): Promise<void> {
    const expectedCount = previousCount + 1;
    // Wait for badge to update
    await this.page.waitForFunction(
      (expectedValue: number): boolean => {
        const badge = document.querySelector('.shopping_cart_badge');
        return badge && parseInt(badge.textContent || '0', 10) === expectedValue;
      },
      expectedCount,
      { timeout: 5000 }
    );
    const currentCount = await this.getCartBadgeCount();
    await expect(currentCount).toBe(expectedCount);
  }

  async verifyRemoveButtonVisible(): Promise<void> {
    await expect(this.backpackRemoveBtn).toBeVisible();
    const buttonText = await this.backpackRemoveBtn.textContent();
    await expect(buttonText).toContain('Remove');
  }

  async verifyAddToCartButtonNotVisible(): Promise<void> {
    await expect(this.backpackAddToCartBtn).not.toBeVisible();
  }
}
