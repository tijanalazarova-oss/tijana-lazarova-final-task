import { expect, Locator, Page } from '@playwright/test';
import { BaseShopPage } from './BaseShopPage';

export class ProductDetailPage extends BaseShopPage {
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly productCategory: Locator;
  readonly productBrand: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    super(page);

    this.productName = page.locator('.product-information h2');
    this.productPrice = page.locator('.product-information span').first();
    this.productCategory = page.locator('.product-information p').nth(1);
    this.productBrand = page.locator('.product-information p').nth(2);

    this.addToCartButton = page.getByRole('button', { name: /add to cart/i });
  }

  async assertOnPage() {
    await expect(this.productName).toBeVisible();
    await expect(this.addToCartButton).toBeVisible();
  }

  async assertProductInfoVisible() {
    await expect(this.productName).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.productCategory).toBeVisible();
    await expect(this.productBrand).toBeVisible();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}