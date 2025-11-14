import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { pageFixture } from '../../main/hooks/pageFixture';

Given('User navigates to the practice application', async function (){
  // await pageFixture.page.goto("https://bookcart.azurewebsites.net/login");
  await pageFixture.page.goto(process.env.URL);
});

Given('User click on form authentication', async function (){
  await pageFixture.page.locator('#mat-input-0').click();
});

Given('User enter the username as {string}', async function (username){
  await pageFixture.page.locator('#mat-input-0').fill(username)
  console.log("three");
}); 

Given('User enter the password as {string}', async function (password){
  await pageFixture.page.locator('#mat-input-1').fill(password)
}); 

When('User click on the login button', async function(){
  await pageFixture.page.locator('.mdc-button.mdc-button--raised.mat-mdc-raised-button.mat-primary.mat-mdc-button-base').click();
});

Then('Login should be success', async function () {
  await expect(pageFixture.page.getByText(" Book Cart ")).toBeVisible();
});

Then('Menu {string} is visible', async function (title) {
  await expect(pageFixture.page.getByText(title)).toBeVisible();
  await pageFixture.page.getByText(title).click();
  await pageFixture.page.waitForTimeout(1000);
});
