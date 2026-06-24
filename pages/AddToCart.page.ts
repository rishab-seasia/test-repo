import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class AddToCartPage {
  private readonly cartBadge: Locator;
  private readonly addToCartButton: Locator;
  private readonly removeButton: Locator;

  constructor(private readonly page: Page) {
    this.cartBadge       = page.getByTestId('shopping-cart-badge');
    this.addToCartButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.removeButton    = page.getByTestId('remove-sauce-labs-backpack');
  }

  async getCartBadgeCount(): Promise<number> {
    const isVisible = await this.cartBadge.isVisible();
    if (!isVisible) {
      // Badge is absent when cart is empty — treat as 0
      return 0;
    }
    const text = await this.cartBadge.innerText();
    return parseInt(text, 10);
  }

  async clickAddToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async verifyCartBadgeCount(expectedCount: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(String(expectedCount));
  }

  async verifyRemoveButtonVisible(): Promise<void> {
    await expect(this.removeButton).toBeVisible();
  }
}
