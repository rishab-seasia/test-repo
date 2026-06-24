import { createBdd } from 'playwright-bdd';
import { AddToCartPage } from '../pages/AddToCart.page';

const { When, Then } = createBdd();

let addToCartPage: AddToCartPage;
let initialCartCount: number;

When('I note the current cart badge count', async ({ page }) => {
  addToCartPage = new AddToCartPage(page);
  initialCartCount = await addToCartPage.getCartBadgeCount();
});

When('I click Add to cart for Sauce Labs Backpack', async () => {
  await addToCartPage.clickAddToCart();
});

Then('the cart badge count should increase by 1', async () => {
  await addToCartPage.verifyCartBadgeCount(initialCartCount + 1);
});

Then('the Add to cart button should change to Remove', async () => {
  await addToCartPage.verifyRemoveButtonVisible();
});
