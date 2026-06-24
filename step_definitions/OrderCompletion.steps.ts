import { createBdd } from 'playwright-bdd';
import { InventoryPage } from '../pages/OrderCompletion.page';
import { CartPage } from '../pages/OrderCompletion.page';
import { CheckoutStep1Page } from '../pages/OrderCompletion.page';
import { CheckoutOverviewPage } from '../pages/OrderCompletion.page';
import { OrderConfirmationPage } from '../pages/OrderCompletion.page';

const { When, Then } = createBdd();

let inventoryPage: InventoryPage;
let cartPage: CartPage;
let checkoutStep1Page: CheckoutStep1Page;
let checkoutOverviewPage: CheckoutOverviewPage;
let orderConfirmationPage: OrderConfirmationPage;

When('I add the first product to the cart', async ({ page }) => {
  inventoryPage = new InventoryPage(page);
  await inventoryPage.addFirstProductToCart();
});

Then('the cart badge shows one item', async () => {
  await inventoryPage.verifyCartBadgeCount('1');
});

When('I navigate to the cart page', async () => {
  await inventoryPage.clickCartIcon();
});

Then('the cart page displays the added item', async ({ page }) => {
  cartPage = new CartPage(page);
  await cartPage.verifyCartItemVisible();
});

When('I click the checkout button', async () => {
  await cartPage.clickCheckout();
});

Then('the checkout information form is displayed', async ({ page }) => {
  checkoutStep1Page = new CheckoutStep1Page(page);
  await checkoutStep1Page.verifyFormVisible();
});

When('I enter checkout information with first name {string} last name {string} and postal code {string}', async ({}, firstName: string, lastName: string, postalCode: string) => {
  await checkoutStep1Page.fillCheckoutInfo(firstName, lastName, postalCode);
});

When('I click the continue button', async () => {
  await checkoutStep1Page.clickContinue();
});

Then('the checkout overview page is displayed', async ({ page }) => {
  checkoutOverviewPage = new CheckoutOverviewPage(page);
  await checkoutOverviewPage.verifyOverviewVisible();
});

When('I click the finish button', async () => {
  await checkoutOverviewPage.clickFinish();
});

Then('the order confirmation page is displayed', async ({ page }) => {
  orderConfirmationPage = new OrderConfirmationPage(page);
  await orderConfirmationPage.verifyConfirmationVisible();
});

Then('the success message {string} is displayed', async ({}, message: string) => {
  await orderConfirmationPage.verifySuccessMessage(message);
});

Then('the page URL contains checkout-complete', async () => {
  await orderConfirmationPage.verifyPageUrl();
});
