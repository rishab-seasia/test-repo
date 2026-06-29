import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/Login.page';

const { Given, When, Then } = createBdd();

let loginPage: LoginPage;

Given('I am on the login page', async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.navigate();
});

When('I enter valid credentials', async () => {
  await loginPage.fillUsername(process.env.SAUCE_USERNAME!);
  await loginPage.fillPassword(process.env.SAUCE_PASSWORD!);
  await loginPage.clickLoginButton();
});

Then('I should be redirected to the inventory page', async () => {
  await loginPage.verifyInventoryPageUrl();
});

Then('I should see the products list', async () => {
  await loginPage.verifyProductsListVisible();
});
