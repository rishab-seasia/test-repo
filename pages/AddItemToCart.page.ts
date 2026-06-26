import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class AddItemToCartPage {
  private readonly addToCartBackpack: Locator;
  private readonly removeBackpackButton: Locator;
  // Cart badge is dynamically injected into the DOM after first item add
  private readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.addToCartBackpack = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.removeBackpackButton = page.getByTestId('remove-sauce-labs-backpack');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addProductToCart(productName: string): Promise<void> {
    if (productName === 'Sauce Labs Backpack') {
      await this.addToCartBackpack.click();
      // Badge is injected into the DOM asynchronously — wait for it to appear
      await this.cartBadge.waitFor({ state: 'visible' });
    } else {
      throw new Error(`No "Add to cart" locator configured for product: "${productName}"`);
    }
  }

  async verifyCartBadgeCount(expectedCount: string): Promise<void> {
    await expect(this.cartBadge).toHaveText(expectedCount);
  }

  async verifyRemoveButtonVisible(buttonLabel: string): Promise<void> {
    if (buttonLabel === 'Remove') {
      await expect(this.removeBackpackButton).toBeVisible();
    } else {
      throw new Error(`No "Remove" locator configured for button label: "${buttonLabel}"`);
    }
  }
}
