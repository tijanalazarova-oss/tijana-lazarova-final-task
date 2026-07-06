import { BaseShopPage } from './BaseShopPage';
import { expect, Locator, Page } from '@playwright/test';

export class AccountCreationPage extends BaseShopPage {
  readonly password: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly address: Locator;
  readonly country: Locator;
  readonly state: Locator;
  readonly city: Locator;
  readonly zip: Locator;
  readonly mobile: Locator;
  readonly createAccountButton: Locator;

  constructor(page: Page) {
    super(page);

    this.password = page.locator('#password');
    this.firstName = page.locator('#first_name');
    this.lastName = page.locator('#last_name');
    this.address = page.locator('#address1');
    this.country = page.locator('#country');
    this.state = page.locator('#state');
    this.city = page.locator('#city');
    this.zip = page.locator('#zipcode');
    this.mobile = page.locator('#mobile_number');
    this.createAccountButton = page.locator('button[data-qa="create-account"]');
  }

  async fillAccount(user: any) {
    await expect(this.password).toBeVisible({ timeout: 15000 });

    await this.password.fill(user.password);
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.address.fill(user.address);
    await this.country.selectOption(user.country);
    await this.state.fill(user.state);
    await this.city.fill(user.city);
    await this.zip.fill(user.zip);
    await this.mobile.fill(user.mobile);
  }

  async submit() {
    await this.createAccountButton.click();
  }
}