# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:20:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /checkout/
Received string:  "https://automationexercise.com/view_cart"
Timeout: 15000ms

Call log:
  - Expect "toHaveURL" with timeout 15000ms
    33 × unexpected value "https://automationexercise.com/view_cart"

```

```yaml
- banner:
  - link "Website for automation practice":
    - /url: /
    - img "Website for automation practice"
  - list:
    - listitem:
      - link " Home":
        - /url: /
    - listitem:
      - link " Products":
        - /url: /products
    - listitem:
      - link " Cart":
        - /url: /view_cart
    - listitem:
      - link " Logout":
        - /url: /logout
    - listitem:
      - link " Delete Account":
        - /url: /delete_account
    - listitem:
      - link " Test Cases":
        - /url: /test_cases
    - listitem:
      - link " API Testing":
        - /url: /api_list
    - listitem:
      - link " Video Tutorials":
        - /url: https://www.youtube.com/c/AutomationExercise
    - listitem:
      - link " Contact us":
        - /url: /contact_us
    - listitem:  Logged in as User1783270604172
- list:
  - listitem:
    - link "Home":
      - /url: /
  - listitem: Shopping Cart
- text: Proceed To Checkout
- table:
  - rowgroup:
    - row "Item Description Price Quantity Total":
      - cell "Item"
      - cell "Description"
      - cell "Price"
      - cell "Quantity"
      - cell "Total"
      - cell
  - rowgroup:
    - row "Product Image Blue Top Women > Tops Rs. 500 1 Rs. 500 ":
      - cell "Product Image":
        - link "Product Image":
          - /url: ""
          - img "Product Image"
      - cell "Blue Top Women > Tops":
        - heading "Blue Top" [level=4]:
          - link "Blue Top":
            - /url: /product_details/1
        - paragraph: Women > Tops
      - cell "Rs. 500":
        - paragraph: Rs. 500
      - cell "1":
        - button "1"
      - cell "Rs. 500":
        - paragraph: Rs. 500
      - cell ""
- contentinfo:
  - heading "Subscription" [level=2]
  - textbox "Your email address"
  - button ""
  - paragraph: Get the most recent updates from our site and be updated your self...
  - paragraph: Copyright © 2021 All rights reserved
- insertion:
  - heading "These are topics related to the article that might interest you" [level=2]: Discover more
  - link "Product review website"
  - link "Building Materials & Supplies"
  - link "E-commerce product listings"
- img
- link "Go to shopping options for Software testing tools": Software testing tools
- button "Close shopping anchor"
```

# Test source

```ts
  1   | import { test, expect } from '../fixtures/authenticatedShopPage';
  2   | 
  3   | import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
  4   | import { ProductsPage } from '../pages/automationExercise/ProductsPage';
  5   | import { CartPage } from '../pages/automationExercise/CartPage';
  6   | import { CheckoutPage } from '../pages/automationExercise/CheckoutPage';
  7   | import { PaymentPage } from '../pages/automationExercise/PaymentPage';
  8   | import { PaymentConfirmationPage } from '../pages/automationExercise/PaymentConfirmationPage';
  9   | import { ProductDetailPage } from '../pages/automationExercise/ProductDetailPage';
  10  | import {
  11  |   epic,
  12  |   feature,
  13  |   story,
  14  |   severity,
  15  |   label,
  16  |   description,
  17  |   Severity,
  18  | } from 'allure-js-commons';
  19  | //test.use({ storageState: undefined });
  20  | test(
  21  |   'TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)',
  22  |   async ({ authenticatedShopPage, user }) => {
  23  | 
  24  |     await epic('Shopping');
  25  |     await feature('Checkout');
  26  |     await story('Full E2E flow');
  27  |     await severity(Severity.CRITICAL);
  28  | 
  29  |     await label('layer', 'ui');
  30  |     await description('Full checkout flow test');
  31  | 
  32  |     const shopPage = authenticatedShopPage;
  33  | 
  34  |     const homePage = new ShopHomePage(shopPage);
  35  |     const productsPage = new ProductsPage(shopPage);
  36  |     const cartPage = new CartPage(shopPage);
  37  |     const checkoutPage = new CheckoutPage(shopPage);
  38  |     const paymentPage = new PaymentPage(shopPage);
  39  |     const confirmationPage = new PaymentConfirmationPage(shopPage);
  40  | 
  41  |     // -------------------------
  42  |     // 1. Home / Login state
  43  |     // -------------------------
  44  |     await homePage.assertLoggedIn(user.name);
  45  | 
  46  |     await homePage.goToProducts();
  47  |     await expect(shopPage).toHaveURL(/products/);
  48  | 
  49  |     // -------------------------
  50  |     // 2. Add product
  51  |     // -------------------------
  52  |     await productsPage.hoverFirstProduct();
  53  |     await productsPage.addFirstProductToCart();
  54  | 
  55  |     await productsPage.waitForModal();
  56  |     await productsPage.goToCartFromModal();
  57  | 
  58  |     // -------------------------
  59  |     // 3. Cart → Checkout
  60  |     // -------------------------
  61  |     await cartPage.assertOnPage();
> 62  |     await expect(shopPage).toHaveURL(/checkout/, { timeout: 15000 });
      |                            ^ Error: expect(page).toHaveURL(expected) failed
  63  |     await cartPage.proceedToCheckout();
  64  | 
  65  |     await checkoutPage.assertOnPage();
  66  | 
  67  |     await checkoutPage.verifyDeliveryAddress({
  68  |       firstName: user.firstName,
  69  |       lastName: user.lastName,
  70  |     });
  71  | 
  72  |     await expect(checkoutPage.placeOrderButton).toBeVisible({ timeout: 15000 });
  73  |     await checkoutPage.placeOrder();
  74  | 
  75  |     // -------------------------
  76  |     // 4. PAYMENT (FIXED STABLE VERSION)
  77  |     // -------------------------
  78  | 
  79  |     // IMPORTANT: wait for payment UI to stabilize (ads + delay safe)
  80  |     await checkoutPage.placeOrder();
  81  | 
  82  | // 🔥 WAIT FOR REAL INPUT (THIS IS THE ONLY STABLE SIGNAL)
  83  | await paymentPage.nameOnCard.waitFor({ state: 'visible', timeout: 20000 });
  84  | 
  85  | // now safely assert all fields
  86  | await expect(paymentPage.nameOnCard).toBeVisible();
  87  | await expect(paymentPage.cardNumber).toBeVisible();
  88  | await expect(paymentPage.cvc).toBeVisible();
  89  | await expect(paymentPage.expiryMonth).toBeVisible();
  90  | await expect(paymentPage.expiryYear).toBeVisible();
  91  | await expect(paymentPage.payButton).toBeVisible();
  92  | 
  93  |     // fill card
  94  |     await paymentPage.fillCardDetails({
  95  |       name: `${user.firstName} ${user.lastName}`,
  96  |       number: '4111111111111111',
  97  |       cvc: '123',
  98  |       month: '12',
  99  |       year: '2028',
  100 |     });
  101 | 
  102 |     await paymentPage.payAndConfirmOrder();
  103 | 
  104 |     // -------------------------
  105 |     // 5. Confirmation
  106 |     // -------------------------
  107 |     await confirmationPage.assertOnPage();
  108 |     await confirmationPage.verifyOrderSuccess();
  109 |   }
  110 | );
  111 | test(
  112 |   'TC-SHOP-002 — Search: keyword search returns only matching products',
  113 |   async ({ page }) => {
  114 | 
  115 |     // ✅ Allure metadata
  116 |     await epic('Shopping');
  117 |   await feature('Product Search');
  118 |   await story('Keyword search');
  119 |   await severity(Severity.NORMAL);
  120 | 
  121 |   await label('layer', 'ui');
  122 |   await description('Search products by keyword and validate results');
  123 |     
  124 | 
  125 |     const productsPage = new ProductsPage(page);
  126 | 
  127 |     await productsPage.goto('/products');
  128 | 
  129 |     await productsPage.searchProduct('dress');
  130 | 
  131 |     await productsPage.assertSearchResults('dress');
  132 |   }
  133 | );
  134 | test(
  135 |   'TC-SHOP-003 — Cart: adding multiple products updates the item count',
  136 |   async ({ page }) => {
  137 |     await epic('Shopping');
  138 |     await feature('Cart');
  139 |     await story('Add multiple products');
  140 |     await severity(Severity.NORMAL);
  141 |     const productsPage = new ProductsPage(page);
  142 |     const cartPage = new CartPage(page);
  143 | 
  144 |     // 1. Go to products
  145 |     await page.goto('/products');
  146 | 
  147 |     // 2. Add FIRST product
  148 |     await productsPage.hoverFirstProduct();
  149 |     await productsPage.addFirstProductToCart();
  150 |     await productsPage.waitForModal();
  151 | 
  152 |     await page.getByRole('button', { name: /continue shopping/i }).click();
  153 | 
  154 |     // 3. Add SECOND product
  155 |     const secondProduct = page.locator('.product-image-wrapper').nth(1);
  156 |     await secondProduct.hover();
  157 | 
  158 |     const secondAddBtn = secondProduct.locator('a.add-to-cart').first();
  159 |     await secondAddBtn.click();
  160 | 
  161 |     await productsPage.waitForModal();
  162 | 
```