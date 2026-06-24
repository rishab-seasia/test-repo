import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class AddToCartPage {
  private readonly cartBadge: Locator;
  private readonly productItem: Locator;
  private readonly addToCartBtn: Locator;
  private readonly removeBtn: Locator;
  private cartCountBefore: number = 0;

  constructor(private readonly page: Page) {
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.productItem = page.locator('[data-testid*="inventory-item"]');
    this.addToCartBtn = page.locator('[data-testid*="add-to-cart"]');
    this.removeBtn = page.locator('[data-testid*="remove"]');
  }

  async getCartBadgeCount(): Promise<number> {
    const badgeText = await this.cartBadge.textContent();
    return badgeText ? parseInt(badgeText.trim(), 10) : 0;
  }

  async noteCurrentCartCount(): Promise<void> {
    const badgeVisible = await this.cartBadge.isVisible().catch(() => false);
    this.cartCountBefore = badgeVisible ? await this.getCartBadgeCount() : 0;
  }

  async selectProductByName(productName: string): Promise<void> {
    const productLink = this.page.getByRole('link', { name: productName });
    await expect(productLink).toBeVisible();
    await productLink.click();
  }

  async addProductToCart(): Promise<void> {
    await expect(this.addToCartBtn).toBeVisible();
    await this.addToCartBtn.click();
  }

  async verifyCartCountIncremented(): Promise<void> {
    const cartCountAfter = await this.getCartBadgeCount();
    expect(cartCountAfter).toBe(this.cartCountBefore + 1);
  }

  async verifyAddToCartButtonChangedToRemove(): Promise<void> {
    await expect(this.removeBtn).toBeVisible();
    const removeButtonText = await this.removeBtn.textContent();
    expect(removeButtonText?.toLowerCase()).toContain('remove');
  }
}
