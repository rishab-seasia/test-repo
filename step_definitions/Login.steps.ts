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

When('I enter invalid username {string} in the Username field', async ({}, username: string) => {
  await loginPage.fillUsername(username);
});

When('I enter invalid password {string} in the Password field', async ({}, password: string) => {
  await loginPage.fillPassword(password);
});

When('I click the Login button', async ({}) => {
  await loginPage.clickLoginBtn();
});

Then('error message {string} is displayed', async ({}, expectedMessage: string) => {
  await loginPage.verifyErrorMessage(expectedMessage);
});

Then('I remain on the login page', async ({}) => {
  await loginPage.verifyLoginPageStillVisible();
});

Then('I am successfully logged in', async ({}) => {
  await loginPage.verifyLoginSuccess();
});
