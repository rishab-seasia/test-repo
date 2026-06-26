import { createBdd } from 'playwright-bdd';
import { OrderCompletionPage } from '../pages/OrderCompletion.page';

const { When, Then } = createBdd();

let orderPage: OrderCompletionPage;

When('I add the backpack to the cart', async ({ page }) => {
  orderPage = new OrderCompletionPage(page);
  await orderPage.addBackpackToCart();
});

Then('the cart badge should show one item', async () => {
  await orderPage.verifyCartBadgeCount('1');
});

When('I navigate to the cart page', async () => {
  await orderPage.clickCartIcon();
});

Then('the cart page is displayed with added items', async () => {
  await orderPage.verifyCartPageLoaded();
});

When('I click the checkout button', async () => {
  await orderPage.clickCheckoutButton();
});

Then('the checkout information page is loaded', async () => {
  await orderPage.verifyCheckoutInfoPageLoaded();
});

When('I enter checkout information', async () => {
  await orderPage.fillCheckoutInformation(
    process.env.CHECKOUT_FIRST_NAME!,
    process.env.CHECKOUT_LAST_NAME!,
    process.env.CHECKOUT_POSTAL_CODE!,
  );
});

When('I click the continue button', async () => {
  await orderPage.clickContinueButton();
});

Then('the checkout overview page is loaded', async () => {
  await orderPage.verifyCheckoutOverviewPageLoaded();
});

When('I review the order summary', async () => {
  await orderPage.reviewOrderSummary();
});

Then('the order items and prices are displayed correctly', async () => {
  await orderPage.verifyOrderSummaryVisible();
});

When('I click the finish button', async () => {
  await orderPage.clickFinishButton();
});

Then('the order confirmation page is displayed', async () => {
  await orderPage.verifyConfirmationPageLoaded();
});

Then('the thank you message is displayed', async () => {
  await orderPage.verifyThankYouMessage();
});

Then('the page URL contains checkout complete', async () => {
  await orderPage.verifyCheckoutCompleteUrl();
});
