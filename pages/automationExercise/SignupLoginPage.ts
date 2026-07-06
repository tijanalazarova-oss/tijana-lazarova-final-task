import { BaseShopPage } from './BaseShopPage';
import { Locator, Page } from '@playwright/test';

export class SignupLoginPage extends BaseShopPage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly signupButton: Locator;

  constructor(page: Page) {
    super(page);

    this.nameInput = page.locator('input[data-qa="signup-name"]');
    this.emailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');
  }

  async signup(name: string, email: string) {
  await this.nameInput.waitFor({ state: 'visible', timeout: 15000 });
  await this.emailInput.waitFor({ state: 'visible', timeout: 15000 });

  await this.nameInput.fill(name);
  await this.emailInput.fill(email);

  await Promise.all([
    this.signupButton.click(),
    this.page.waitForLoadState('domcontentloaded'),
  ]);
}
}