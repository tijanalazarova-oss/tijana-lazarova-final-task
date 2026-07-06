import { BaseShopPage } from './BaseShopPage';
import { Locator, Page, expect } from '@playwright/test';

export class ShopHomePage extends BaseShopPage {
  readonly signupLoginLink: Locator;
  readonly productsLink: Locator;
  readonly loggedInAs: Locator;
  readonly loggedInBanner: Locator;

  constructor(page: Page) {
    super(page);

    this.signupLoginLink = page.getByRole('link', { name: /signup \/ login/i });
    this.productsLink = page.getByRole('link', { name: /products/i });
    this.loggedInAs = page.locator('a:has-text("Logged in as")');
    this.loggedInBanner = page.getByText(/logged in as/i);
  }

  async openSignupLogin() {
    await this.signupLoginLink.click();
  }

  async goToProducts() {
    await this.productsLink.click();
  }

  async assertLoggedIn(username: string) {
  await expect(this.loggedInAs).toBeVisible({ timeout: 15000 });
  await expect(this.loggedInAs.locator('b')).toHaveText(username);
}
}