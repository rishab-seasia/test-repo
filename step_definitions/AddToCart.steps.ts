import { createBdd } from 'playwright-bdd';
import { AddToCartPage } from '../pages/AddToCart.page';

const { Given, When, Then } = createBdd();

let addToCartPage: AddToCartPage;
let initialCartCount: number;

When('I note the current cart badge count', async ({ page }) => {
  addToCartPage = new AddToCartPage(page);
  initialCartCount = await addToCartPage.getCartBadgeCount();
});

When('I select the Sauce Labs Backpack product', async () => {
  await addToCartPage.selectBackpackProduct();
});

When('I click the add to cart button', async () => {
  await addToCartPage.clickAddToCartBtn();
});

Then('the cart badge count should increase by 1', async () => {
  await addToCartPage.verifyCartBadgeIncremented(initialCartCount);
});

Then('the add to cart button should change to remove button', async () => {
  await addToCartPage.verifyRemoveButtonVisible();
  await addToCartPage.verifyAddToCartButtonNotVisible();
});
