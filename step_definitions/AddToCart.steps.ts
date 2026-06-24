import { createBdd } from 'playwright-bdd';
import { AddToCartPage } from '../pages/AddToCart.page';

const { When, Then } = createBdd();

let addToCartPage: AddToCartPage;

When('I note the current cart item count', async ({ page }) => {
  addToCartPage = new AddToCartPage(page);
  await addToCartPage.noteCurrentCartCount();
});

When('I select the {string} product from inventory', async ({}, productName: string) => {
  await addToCartPage.selectProductByName(productName);
});

When('I add the product to cart', async ({}) => {
  await addToCartPage.addProductToCart();
});

Then('the cart badge count increases by one', async ({}) => {
  await addToCartPage.verifyCartCountIncremented();
});

Then('the Add to Cart button changes to Remove', async ({}) => {
  await addToCartPage.verifyAddToCartButtonChangedToRemove();
});
