import { expect, Locator, Page } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class PaymentConfirmationPage extends BaseShopPage {
  readonly successMessage: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);

    this.successMessage = page.locator(
      'text=Congratulations! Your order has been confirmed!'
    );

    this.continueButton = page.getByText('Continue');
  }

  async assertOnPage() {
    await expect(this.page).toHaveURL(/payment_done/);
    await expect(this.successMessage).toBeVisible();
  }

  async verifyOrderSuccess() {
    await expect(this.successMessage).toBeVisible();
  }

  async clickContinue() {
    await this.continueButton.click();
  }
}