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
Then('I am successfully logged in', async ({}) => {
  await loginPage.verifyLoginSuccess();
});

Then('An error message should be displayed with text {string}', async ({}, expectedMessage: string) => {
  await loginPage.verifyErrorMessageDisplayed(expectedMessage);
});

Then('The user should remain on the login page', async ({}) => {
  await loginPage.verifyUserOnLoginPage();
});

Then('The login form should still be visible', async ({}) => {
  const isVisible = await loginPage.isLoginFormVisible();
  if (!isVisible) {
    throw new Error('Login form is not visible');
  }
});
