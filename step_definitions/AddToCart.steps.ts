import { createBdd } from 'playwright-bdd';
import { AddToCartPage } from '../pages/AddToCart.page';

const { When, Then } = createBdd();

let addToCartPage: AddToCartPage;
let initialCartCount: number;

When('I retrieve and store the current cart count', async ({ page }) => {
  addToCartPage = new AddToCartPage(page);
  initialCartCount = await addToCartPage.getCurrentCartCount();
});

When('I click add to cart button for the first product', async ({}) => {
  await addToCartPage.addProductToCart();
});

Then('the cart badge count increases by 1', async ({}) => {
  await addToCartPage.verifyCartCountIncremented(initialCartCount);
});

Then('the add to cart button changes to remove', async ({}) => {
  await addToCartPage.verifyAddToCartButtonChangedToRemove();
});
