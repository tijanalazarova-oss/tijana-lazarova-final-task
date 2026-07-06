import { expect, Locator, Page } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class PaymentPage extends BaseShopPage {
  readonly nameOnCard: Locator;
  readonly cardNumber: Locator;
  readonly cvc: Locator;
  readonly expiryMonth: Locator;
  readonly expiryYear: Locator;
  readonly payButton: Locator;

  constructor(page: Page) {
    super(page);

    this.nameOnCard = page.locator('input[name="name_on_card"], input[data-qa="name-on-card"]');
this.cardNumber = page.locator('input[name="card_number"], input[data-qa="card-number"]');
this.cvc = page.locator('input[name="cvc"], input[data-qa="cvc"]');
this.expiryMonth = page.locator('input[name="expiry_month"], input[data-qa="expiry-month"]');
this.expiryYear = page.locator('input[name="expiry_year"], input[data-qa="expiry-year"]');
this.payButton = page.getByRole('button', { name: /pay and confirm order/i });
  }

 async assertOnPage() {
  await expect(this.page).toHaveURL(/payment/, { timeout: 20000 });

  await expect(this.page.getByText(/payment/i)).toBeVisible();
}

  async fillCardDetails(data: {
    name: string;
    number: string;
    cvc: string;
    month: string;
    year: string;
  }) {
    await this.nameOnCard.fill(data.name);
    await this.cardNumber.fill(data.number);
    await this.cvc.fill(data.cvc);
    await this.expiryMonth.fill(data.month);
    await this.expiryYear.fill(data.year);
  }

  
  async payAndConfirmOrder() {
  await expect(this.payButton).toBeVisible({ timeout: 20000 });
  await this.payButton.click();
}
}