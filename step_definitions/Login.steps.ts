import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/Login.page';

const { Given, When, Then } = createBdd();

let loginPage: LoginPage;

Given('I am on the Sauce Labs demo application', async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.navigate();
});

When('I log in with username {string} and password {string}', async ({}, username: string, password: string) => {
  await loginPage.fillUsername(username);
  await loginPage.fillPassword(password);
  await loginPage.clickLoginBtn();
});

Then('I should see an error message {string}', async ({}, expectedMessage: string) => {
  await loginPage.verifyErrorMessage(expectedMessage);
});

Then('I am still on the login page', async ({}) => {
  await loginPage.verifyStillOnLoginPage();
});

Then('I am successfully logged in', async ({}) => {
  await loginPage.verifyLoginSuccess();
});
