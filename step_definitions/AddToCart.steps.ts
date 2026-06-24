import { createBdd } from 'playwright-bdd';
import { AddToCartPage } from '../pages/AddToCart.page';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

let addToCartPage: AddToCartPage;
let initialCartCount: number;

When('I get the current cart badge count', async ({ page }): Promise<void> => {
  addToCartPage = new AddToCartPage(page);
  initialCartCount = await addToCartPage.getCartBadgeCount();
});

Then('I select the product {string}', async ({}, productName: string): Promise<void> => {
  await addToCartPage.selectProduct(productName);
});

When('I click the add to cart button for the selected product', async ({}): Promise<void> => {
  await addToCartPage.clickAddToCartButton();
  await addToCartPage.waitForButtonStateChange();
});

Then('the cart badge count increases by 1', async ({}): Promise<void> => {
  const newCartCount = await addToCartPage.getCartBadgeCount();
  expect(newCartCount).toBe(initialCartCount + 1);
});

Then('the add to cart button changes to remove button', async ({}): Promise<void> => {
  await expect(addToCartPage.getRemoveButton()).toBeVisible();
});
