import { createBdd } from 'playwright-bdd';
import { AddItemToCartPage } from '../pages/AddItemToCart.page';

const { When, Then } = createBdd();

let addItemToCartPage: AddItemToCartPage;

// Login dependency steps (Given/When/Then for login) are defined in Login.steps.ts
// and are globally available via playwright-bdd's steps glob — do not redefine here.

When('I add {string} to the cart', async ({ page }, productName: string) => {
  addItemToCartPage = new AddItemToCartPage(page);
  await addItemToCartPage.addProductToCart(productName);
});

Then('the cart badge count should be {string}', async ({}, expectedCount: string) => {
  await addItemToCartPage.verifyCartBadgeCount(expectedCount);
});

Then('the {string} button should be visible', async ({}, buttonLabel: string) => {
  await addItemToCartPage.verifyRemoveButtonVisible(buttonLabel);
});
