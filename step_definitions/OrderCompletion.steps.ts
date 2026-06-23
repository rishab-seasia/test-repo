import { createBdd } from 'playwright-bdd';
import { InventoryPage, CartPage, CheckoutStepOnePage, CheckoutOverviewPage, OrderConfirmationPage } from '../pages/OrderCompletion.page';

const { When, Then } = createBdd();

let inventoryPage: InventoryPage;
let cartPage: CartPage;
let checkoutStepOnePage: CheckoutStepOnePage;
let checkoutOverviewPage: CheckoutOverviewPage;
let orderConfirmationPage: OrderConfirmationPage;

When('I add a product to the cart', async ({ page }) => {
  inventoryPage = new InventoryPage(page);
  await inventoryPage.addProductToCart(0);
});

When('I navigate to the shopping cart', async ({ page }) => {
  if (!inventoryPage) {
    inventoryPage = new InventoryPage(page);
  }
  await inventoryPage.navigateToCart();
});

Then('the cart page displays the added items', async ({ page }) => {
  cartPage = new CartPage(page);
  await cartPage.verifyItemsInCart();
});

When('I click the Checkout button', async ({ page }) => {
  if (!cartPage) {
    cartPage = new CartPage(page);
  }
  await cartPage.clickCheckout();
});

Then('the checkout page loads', async ({ page }) => {
  checkoutStepOnePage = new CheckoutStepOnePage(page);
  await checkoutStepOnePage.verifyCheckoutPageLoaded();
});

When('I enter checkout information with first name {string}, last name {string}, postal code {string}', async ({ page }, firstName: string, lastName: string, postalCode: string) => {
  if (!checkoutStepOnePage) {
    throw new Error('Checkout Step One page not initialized');
  }
  await checkoutStepOnePage.fillCheckoutInfo(firstName, lastName, postalCode);
});

When('I click the Continue button', async ({ page }) => {
  if (!checkoutStepOnePage) {
    throw new Error('Checkout Step One page not initialized');
  }
  await checkoutStepOnePage.clickContinue();
});

Then('the checkout overview page is displayed', async ({ page }) => {
  checkoutOverviewPage = new CheckoutOverviewPage(page);
  await checkoutOverviewPage.verifyOrderSummary();
});

Then('the order summary can be reviewed', async ({ page }) => {
  if (!checkoutOverviewPage) {
    throw new Error('Checkout Overview page not initialized');
  }
  await checkoutOverviewPage.getOrderTotal();
});

When('I click the Finish button', async ({ page }) => {
  if (!checkoutOverviewPage) {
    throw new Error('Checkout Overview page not initialized');
  }
  await checkoutOverviewPage.clickFinish();
});

Then('the order confirmation page is displayed', async ({ page }) => {
  orderConfirmationPage = new OrderConfirmationPage(page);
  await orderConfirmationPage.verifyConfirmationPageDisplayed();
});

Then('the success message {string} is visible', async ({ page }, expectedMessage: string) => {
  if (!orderConfirmationPage) {
    throw new Error('Order Confirmation page not initialized');
  }
  const actualMessage = await orderConfirmationPage.verifySuccessMessage();
  if (!actualMessage.includes(expectedMessage)) {
    throw new Error(`Expected message containing "${expectedMessage}" but got "${actualMessage}"`);
  }
});

Then('the confirmation page URL contains {string}', async ({ page }, expectedUrlPart: string) => {
  if (!orderConfirmationPage) {
    throw new Error('Order Confirmation page not initialized');
  }
  const urlMatches = await orderConfirmationPage.verifyPageUrl();
  if (!urlMatches) {
    throw new Error(`Expected URL to contain "${expectedUrlPart}"`);
  }
});
