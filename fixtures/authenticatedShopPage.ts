import { test as base, expect, Page, request } from '@playwright/test';

import { generateUser } from '../utils/generateUser';
import { ShopUser } from '../types/ShopUser';

import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
import { SignupLoginPage } from '../pages/automationExercise/SignupLoginPage';
import { AccountCreationPage } from '../pages/automationExercise/AccountCreationPage';

import { ShopApiClient } from '../utils/shopApiClient';

type AuthFixture = {
  authenticatedShopPage: Page;
  user: ShopUser;
  shopApiClient: ShopApiClient;
};

export const test = base.extend<AuthFixture>({
  user: async ({}, use) => {
    await use(generateUser());
  },

  shopApiClient: async ({ request }, use) => {
    const client = new ShopApiClient(request);
    await use(client);
  },

  authenticatedShopPage: async ({ page, user }, use) => {
    const homePage = new ShopHomePage(page);
    const signupLoginPage = new SignupLoginPage(page);
    const accountCreationPage = new AccountCreationPage(page);


    await homePage.goto('/');
    await homePage.openSignupLogin();


    await signupLoginPage.nameInput.waitFor({
      state: 'visible',
      timeout: 15000,
    });

    await signupLoginPage.signup(user.name, user.email);


await expect(page).toHaveURL(/signup|account/i, {
  timeout: 20000,
});

await accountCreationPage.password.waitFor({
  state: 'visible',
  timeout: 20000,
});


    await accountCreationPage.fillAccount({
      password: user.password,
      firstName: user.firstName,
      lastName: user.lastName,
      address: user.address,
      country: user.country,
      state: user.state,
      city: user.city,
      zip: user.zip,
      mobile: user.mobile,
    });


  await accountCreationPage.submit();


await expect(
  page.locator('text=Account Created!'),
).toBeVisible({ timeout: 20000 });


const continueButton = page.locator('[data-qa="continue-button"]');
await expect(continueButton).toBeVisible({ timeout: 20000 });
await continueButton.click();


await expect(page).toHaveURL(/\/$/);


    await expect(page.locator('body')).toContainText(
      'Logged in as',
      {
        timeout: 20000,
      }
    );

   
    await use(page);


    // try {
    //   const apiContext = await request.newContext({
    //     baseURL: 'https://automationexercise.com',
    //   });

    //   const apiClient = new ShopApiClient(apiContext);

    //   await apiClient.deleteAccount(
    //     user.email,
    //     user.password
    //   );

    //   await apiContext.dispose();
    // } catch (err) {
    //   console.warn('Cleanup failed:', err);
    // }
  },
});

export { expect } from '@playwright/test';