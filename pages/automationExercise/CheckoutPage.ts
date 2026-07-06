import { expect, Locator, Page } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class CheckoutPage extends BaseShopPage {
  readonly placeOrderButton: Locator;
  readonly addressDetails: Locator;
  readonly orderCommentBox: Locator;

  constructor(page: Page) {
    super(page);

    this.placeOrderButton = page.locator('.check_out, a[href="/payment"]');
    this.addressDetails = page.locator('#address_delivery, .address_firstname');
    this.orderCommentBox = page.locator('textarea[name="message"]');
  }

  async assertOnPage() {
    await expect(this.page).toHaveURL(/checkout/, { timeout: 15000 });

    await expect(this.addressDetails.first()).toBeVisible({ timeout: 15000 });

    await expect(this.placeOrderButton).toBeVisible({ timeout: 15000 });
  }

  async verifyDeliveryAddress(user: { firstName: string; lastName: string }) {
    await expect(this.addressDetails.first()).toContainText(
      `${user.firstName} ${user.lastName}`
    );
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }

  async addComment(comment: string) {
    await this.orderCommentBox.fill(comment);
  }
}