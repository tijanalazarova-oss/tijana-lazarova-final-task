import { expect, Locator, Page } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class CartPage extends BaseShopPage {
  readonly cartRows: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly productNames: Locator;
  readonly quantities: Locator;
  readonly prices: Locator;
  readonly totalPrices: Locator;
  readonly deleteButtons: Locator;

  constructor(page: Page) {
    super(page);

    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('a:has-text("Proceed To Checkout")');
    this.productNames = page.locator('.cart_description a');
    this.quantities = page.locator('.cart_quantity button');
    this.prices = page.locator('.cart_price');
    this.totalPrices = page.locator('.cart_total_price');
    this.deleteButtons = page.locator('a.cart_quantity_delete');
  }

  async assertOnPage() {
    await expect(this.page).toHaveURL(/view_cart/);
    await expect(this.cartRows.first()).toBeVisible();
  }

  async assertCartHasItems(expectedCount: number) {
    await expect(this.cartRows).toHaveCount(expectedCount);
  }

  async assertAllQuantitiesAreOne() {
    const qtys = await this.quantities.allTextContents();

    for (const qty of qtys) {
      expect(qty.trim()).toBe('1');
    }
  }

  async getPricesAsNumbers(): Promise<number[]> {
    const priceTexts = await this.prices.allTextContents();

    return priceTexts.map(p =>
      Number(p.replace(/[^\d.]/g, ''))
    );
  }

  async getCartTotal(): Promise<number> {
    const totalTexts = await this.page
      .locator('#cart_info_table .cart_total')
      .allTextContents();

    const last = totalTexts[totalTexts.length - 1] || '0';

    return Number(last.replace(/[^\d.]/g, ''));
  }

  async assertTotalMatchesSum() {
    const prices = await this.getPricesAsNumbers();
    const sum = prices.reduce((a, b) => a + b, 0);

    const total = await this.getCartTotal();

    expect(total).toBe(sum);
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }

  async removeFirstItem() {
    await this.deleteButtons.first().click();
  }

  async getCartItemCount() {
    return await this.cartRows.count();
  }
}