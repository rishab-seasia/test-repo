import { type Page, type Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class InventoryPage {
  private readonly addToCartBtns: Locator;
  private readonly shoppingCartLink: Locator;
  private readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.addToCartBtns = page.getByTestId('add-to-cart');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addProductToCart(index: number = 0): Promise<void> {
    const buttons = await this.addToCartBtns.all();
    if (buttons.length === 0) {
      throw new Error('No add-to-cart buttons found on inventory page');
    }
    const btnToClick = buttons[index];
    await btnToClick.click();
  }

  async navigateToCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }

  async getCartItemCount(): Promise<string> {
    return this.cartBadge.textContent();
  }
}

export class CartPage {
  private readonly cartItems: Locator;
  private readonly checkoutBtn: Locator;
  private readonly cartContainer: Locator;

  constructor(private readonly page: Page) {
    this.cartItems = page.locator('.cart_item');
    this.checkoutBtn = page.locator('#checkout');
    this.cartContainer = page.locator('.cart_list');
  }

  async verifyItemsInCart(): Promise<void> {
    await expect(this.cartItems.first()).toBeVisible();
    await this.page.waitForURL(/cart/);
  }

  async clickCheckout(): Promise<void> {
    await this.checkoutBtn.click();
  }
}

export class CheckoutStepOnePage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueBtn: Locator;
  private readonly checkoutForm: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.postalCodeInput = page.locator('#postal-code');
    this.continueBtn = page.locator('#continue');
    this.checkoutForm = page.locator('.checkout_info');
  }

  async verifyCheckoutPageLoaded(): Promise<void> {
    await expect(this.checkoutForm).toBeVisible();
    await this.page.waitForURL(/checkout-step-one/);
  }

  async fillCheckoutInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue(): Promise<void> {
    await this.continueBtn.click();
  }
}

export class CheckoutOverviewPage {
  private readonly summaryContainer: Locator;
  private readonly orderItems: Locator;
  private readonly finishBtn: Locator;
  private readonly orderTotal: Locator;

  constructor(private readonly page: Page) {
    this.summaryContainer = page.locator('.checkout_summary_container');
    this.orderItems = page.locator('.checkout_item_container');
    this.finishBtn = page.locator('#finish');
    this.orderTotal = page.locator('.summary_total_label');
  }

  async verifyOrderSummary(): Promise<void> {
    await expect(this.summaryContainer).toBeVisible();
    await expect(this.orderItems.first()).toBeVisible();
    await this.page.waitForURL(/checkout-step-two/);
  }

  async clickFinish(): Promise<void> {
    await this.finishBtn.click();
  }

  async getOrderTotal(): Promise<string> {
    return this.orderTotal.textContent();
  }
}

export class OrderConfirmationPage {
  private readonly confirmationHeader: Locator;
  private readonly completeText: Locator;
  private readonly ponyExpressImage: Locator;
  private readonly backHomeBtn: Locator;

  constructor(private readonly page: Page) {
    this.confirmationHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.ponyExpressImage = page.locator('[alt*="Pony Express"]');
    this.backHomeBtn = page.locator('#back-to-products');
  }

  async verifyConfirmationPageDisplayed(): Promise<void> {
    await expect(this.confirmationHeader).toBeVisible();
    await this.page.waitForURL(/checkout-complete/);
  }

  async verifySuccessMessage(): Promise<string> {
    const messageText = await this.confirmationHeader.textContent();
    return messageText || '';
  }

  async verifyPageUrl(): Promise<boolean> {
    return this.page.url().includes('/checkout-complete.html');
  }
}
