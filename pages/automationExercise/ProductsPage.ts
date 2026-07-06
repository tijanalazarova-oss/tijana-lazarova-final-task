import { BaseShopPage } from './BaseShopPage';
import { Locator, Page, expect } from '@playwright/test';

export class ProductsPage extends BaseShopPage {
  readonly productCards: Locator;
  readonly firstProduct: Locator;
  readonly viewCartButton: Locator;
  readonly modal: Locator;
  readonly searchInput: Locator;
readonly searchButton: Locator;
readonly searchedProductsHeading: Locator;
readonly productNames: Locator;
readonly modalLocator: Locator;


  constructor(page: Page) {
    super(page);

    this.productCards = page.locator('.product-image-wrapper');
    this.firstProduct = this.productCards.first();

    this.viewCartButton = page.getByRole('link', { name: /view cart/i });
    this.modal = page.locator('.modal-content');
    this.searchInput = page.locator('#search_product');
this.searchButton = page.locator('#submit_search');
this.searchedProductsHeading = page.getByText('Searched Products');
this.productNames = page.locator('.productinfo p');
this.modalLocator = page.locator('#cartModal');
  }

  async hoverFirstProduct() {
    await this.firstProduct.hover();
  }

  async addFirstProductToCart() {
  await this.hoverFirstProduct();

  const button = this.firstProduct.locator('a.add-to-cart').first();
  await button.click();
}
async continueShopping() {
  await this.page.getByText('Continue Shopping').click();
}

  async waitForModal() {
    await expect(this.modal).toBeVisible();
  }

  async goToCartFromModal() {
  const button = this.viewCartButton;

  await expect(button).toBeVisible();


  await button.scrollIntoViewIfNeeded();


  await this.page.waitForTimeout(500);

  await button.click({ force: true });
}
async searchProduct(keyword: string) {
  await this.searchInput.fill(keyword);
  await this.searchButton.click();
}
async assertSearchResults(keyword: string) {
  await expect(this.searchedProductsHeading).toBeVisible();

  const products = await this.productNames.allTextContents();

  expect(products.length).toBeGreaterThan(0);

  const keywordLower = keyword.toLowerCase();

  const matches = products.filter((name) =>
    name.toLowerCase().includes(keywordLower)
  );


  expect(matches.length).toBeGreaterThan(0);
}
async openFirstProduct() {
  await this.page
    .locator('.product-image-wrapper a[href*="product_details"]')
    .first()
    .click();
}
}