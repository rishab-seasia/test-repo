import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/Login.page';

const { Given, When, Then } = createBdd();

let loginPage: LoginPage;

Given('I am on the login page', async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.navigate();
});

When('I enter valid credentials', async () => {
  await loginPage.fillUsername(process.env.TEST_USERNAME!);
  await loginPage.fillPassword(process.env.TEST_PASSWORD!);
  await loginPage.clickLoginButton();
});

Then('I should be on the inventory page', async () => {
  await loginPage.verifyInventoryPageVisible();
});
