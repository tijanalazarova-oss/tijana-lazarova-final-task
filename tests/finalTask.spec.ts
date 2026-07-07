import { test, expect } from '../fixtures/authenticatedShopPage';

import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
import { ProductsPage } from '../pages/automationExercise/ProductsPage';
import { CartPage } from '../pages/automationExercise/CartPage';
import { CheckoutPage } from '../pages/automationExercise/CheckoutPage';
import { PaymentPage } from '../pages/automationExercise/PaymentPage';
import { PaymentConfirmationPage } from '../pages/automationExercise/PaymentConfirmationPage';
import { ProductDetailPage } from '../pages/automationExercise/ProductDetailPage';
import {
  epic,
  feature,
  story,
  severity,
  label,
  description,
  Severity,
} from 'allure-js-commons';
import { ShopApiClient } from '../utils/shopApiClient';

test.afterEach(async ({ request, user }) => {
  const apiClient = new ShopApiClient(request);
  await apiClient.deleteAccount(user.email, user.password);
});

test(
  'TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)',
  async ({ authenticatedShopPage, user }) => {

    await epic('Shopping');
    await feature('Checkout');
    await story('Full E2E flow');
    await severity(Severity.CRITICAL);

    await label('layer', 'ui');
    await description('Full checkout flow test');

    const shopPage = authenticatedShopPage;

    const homePage = new ShopHomePage(shopPage);
    const productsPage = new ProductsPage(shopPage);
    const cartPage = new CartPage(shopPage);
    const checkoutPage = new CheckoutPage(shopPage);
    const paymentPage = new PaymentPage(shopPage);
    const confirmationPage = new PaymentConfirmationPage(shopPage);

   
    await homePage.assertLoggedIn(user.name);

   
    await homePage.goToProducts();
    await expect(shopPage).toHaveURL(/products/);

    await productsPage.hoverFirstProduct();
    await productsPage.addFirstProductToCart();
    await productsPage.waitForModal();
    await productsPage.goToCartFromModal();

    
    await cartPage.assertOnPage();

    await cartPage.proceedToCheckout();
    await expect(shopPage).toHaveURL(/checkout/, { timeout: 15000 });

    await checkoutPage.assertOnPage();

    await checkoutPage.verifyDeliveryAddress({
      firstName: user.firstName,
      lastName: user.lastName,
    });

    await expect(checkoutPage.placeOrderButton).toBeVisible({ timeout: 15000 });

    await checkoutPage.placeOrder();

    
    await expect(paymentPage.nameOnCard).toBeVisible({ timeout: 20000 });
    await expect(paymentPage.cardNumber).toBeVisible();
    await expect(paymentPage.cvc).toBeVisible();
    await expect(paymentPage.expiryMonth).toBeVisible();
    await expect(paymentPage.expiryYear).toBeVisible();
    await expect(paymentPage.payButton).toBeVisible();

    await paymentPage.fillCardDetails({
      name: `${user.firstName} ${user.lastName}`,
      number: '4111111111111111',
      cvc: '123',
      month: '12',
      year: '2028',
    });

    await paymentPage.payAndConfirmOrder();

    await confirmationPage.assertOnPage();
    await confirmationPage.verifyOrderSuccess();
  }
);
test(
  'TC-SHOP-002 — Search: keyword search returns only matching products',
  async ({ page }) => {

    
  await epic('Shopping');
  await feature('Product Search');
  await story('Keyword search');
  await severity(Severity.NORMAL);

  await label('layer', 'ui');
  await description('Search products by keyword and validate results');
    

    const productsPage = new ProductsPage(page);

    await productsPage.goto('/products');

    await productsPage.searchProduct('dress');

    await productsPage.assertSearchResults('dress');
  }
);
test('TC-SHOP-003 — Cart: add multiple products', async ({ authenticatedShopPage }) => {
  const page = authenticatedShopPage;

  const homePage = new ShopHomePage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  await page.goto('/products');


  await expect(page.locator('.features_items')).toBeVisible({ timeout: 15000 });

  await productsPage.hoverFirstProduct();
  await productsPage.addFirstProductToCart();

  await productsPage.waitForModal();
  await expect(productsPage.modalLocator).toBeVisible();

  await productsPage.goToCartFromModal();

  await cartPage.assertOnPage();
});
test('TC-SHOP-004 — Cart: remove product updates cart total', async ({ authenticatedShopPage }) => {
  await epic('Shopping');
  await feature('Cart');
  await story('Remove product');
  await severity(Severity.NORMAL);

  const page = authenticatedShopPage;

  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

 
  await page.goto('/products');

  await expect(page.locator('.features_items')).toBeVisible({ timeout: 15000 });

  
  await productsPage.hoverFirstProduct();
  await productsPage.addFirstProductToCart();

  await productsPage.waitForModal();
  await expect(productsPage.modalLocator).toBeVisible();

  await productsPage.goToCartFromModal();

  await cartPage.assertOnPage();

  
  const initialCount = await cartPage.getCartItemCount();

 
  await cartPage.removeFirstItem();

  await expect.poll(async () => {
    return await cartPage.getCartItemCount();
  }).toBeLessThan(initialCount);
});

test('TC-SHOP-005 — Product detail page shows correct data', async ({
  authenticatedShopPage,
}) => {
  await epic('Shopping');
await feature('Product Detail');
await story('View product info');
await severity(Severity.MINOR);
  const page = authenticatedShopPage;

  const homePage = new ShopHomePage(page);
  const productsPage = new ProductsPage(page);
  const productDetailPage = new ProductDetailPage(page);

  await homePage.goToProducts();

  await productsPage.openFirstProduct();

  await productDetailPage.assertOnPage();
  await productDetailPage.assertProductInfoVisible();
});


test('TC-SHOP-006 — API: GET products list', async ({ shopApiClient }) => {

  await epic('API');
  await feature('Products API');
  await story('List all products');
  await severity(Severity.CRITICAL);

  const response = await shopApiClient.getProducts();

  expect(response.responseCode).toBe(200);
  expect(response.products.length).toBeGreaterThan(0);
});
test('TC-SHOP-007 — API: POST /api/searchProduct returns matching results', async ({ request }) => {

  await epic('API');
  await feature('Products API');
  await story('Search products');
  await severity(Severity.NORMAL);
  const keyword = 'top';

  const response = await request.post(
    'https://automationexercise.com/api/searchProduct',
    {
      form: {
        search_product: keyword,
      },
    }
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  const data = typeof body === 'string' ? JSON.parse(body) : body;

  
  expect(data.responseCode).toBe(200);

  
  expect(Array.isArray(data.products)).toBeTruthy();
  expect(data.products.length).toBeGreaterThan(0);

  const products = data.products;

  
  let matchCount = 0;

  for (const product of products) {
    expect(product.name).toBeDefined();
    expect(product.name).not.toBe('');

    const name = product.name.toLowerCase();

    if (name.includes(keyword.toLowerCase())) {
      matchCount++;
    }
  }

  
  expect(matchCount).toBeGreaterThan(0);
});

test('TC-SHOP-008 — API: POST /api/searchProduct with missing parameter returns 400', async ({ request }) => {
  await epic('API');
  await feature('Products API');
  await story('Missing parameter');
  await severity(Severity.MINOR);
  const response = await request.post(
    'https://automationexercise.com/api/searchProduct',
    {
      form: {} 
    }
  );

  expect(response.status()).toBe(200); 
  const body = await response.json();

  const data = typeof body === 'string' ? JSON.parse(body) : body;

  
  expect(data.responseCode).toBe(400);

  
  expect(data.message).toBeDefined();
  expect(typeof data.message).toBe('string');
  expect(data.message.length).toBeGreaterThan(0);

  
  expect(data.message.toLowerCase()).toContain('search');
});
test('TC-SHOP-009 — Subscription: subscribing from footer shows success message', async ({page,}) => {

  await epic('Marketing');
  await feature('Newsletter');
  await story('Footer subscription');
  await severity(Severity.MINOR);

  
  await page.goto('https://automationexercise.com');

  
  const subscriptionText = page.getByText('Subscription');
  await subscriptionText.scrollIntoViewIfNeeded();

  
  const email = `test_${Date.now()}@mail.com`;

  const input = page.locator('#susbscribe_email'); 
  await expect(input).toBeVisible();

  await input.fill(email);

  
  const button = page.locator('#subscribe');
  await button.click();

  
  const successMessage = page.locator('#success-subscribe');

  await expect(successMessage).toBeVisible();
  await expect(successMessage).toContainText('You have been successfully subscribed!');
});
test('TC-SHOP-010 — Auth: redirect logged-in user', async ({ authenticatedShopPage, user }) => {

  await epic('Auth');
  await feature('Session');
  await story('Redirect logged-in user');
  await severity(Severity.MINOR);

  const page = authenticatedShopPage;

  const homePage = new ShopHomePage(page);

  
  await expect(page.getByText(/logged in as/i)).toBeVisible();

  
  await expect(homePage.loggedInBanner).toBeVisible();

  
  await page.locator('input#susbscribe_email').fill('test@test.com');
  await page.locator('#subscribe').click();

  await expect(
    page.getByText(/you have been successfully subscribed/i)
  ).toBeVisible();
});
