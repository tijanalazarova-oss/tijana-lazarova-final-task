# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:26:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: locator('input[name="name_on_card"], input[data-qa="name-on-card"]')
Expected: visible
Timeout: 20000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 20000ms
  - waiting for locator('input[name="name_on_card"], input[data-qa="name-on-card"]')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link [ref=e8] [cursor=pointer]:
        - /url: /
        - img [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link [ref=e23] [cursor=pointer]:
            - /url: /logout
            - generic [ref=e24]: 
            - text: Logout
        - listitem [ref=e25]:
          - link [ref=e26] [cursor=pointer]:
            - /url: /delete_account
            - generic [ref=e27]: 
            - text: Delete Account
        - listitem [ref=e28]:
          - link [ref=e29] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e30]: 
            - text: Test Cases
        - listitem [ref=e31]:
          - link [ref=e32] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e33]: 
            - text: API Testing
        - listitem [ref=e34]:
          - link [ref=e35] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e36]: 
            - text: Video Tutorials
        - listitem [ref=e37]:
          - link [ref=e38] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e39]: 
            - text: Contact us
        - listitem [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]: 
            - text: Logged in as User1783352701994
  - generic [ref=e44]:
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link [ref=e48] [cursor=pointer]:
          - /url: /
          - text: Home
      - listitem [ref=e49]: Checkout
    - heading [level=2] [ref=e51]: Address Details
    - generic [ref=e53]:
      - list [ref=e55]:
        - listitem [ref=e56]:
          - heading [level=3] [ref=e57]: Your delivery address
        - listitem [ref=e58]: . John Doe
        - listitem [ref=e59]: Street 123
        - listitem [ref=e60]: TestCity TestState 10000
        - listitem [ref=e61]: United States
        - listitem [ref=e62]: "0700000000"
      - list [ref=e64]:
        - listitem [ref=e65]:
          - heading [level=3] [ref=e66]: Your billing address
        - listitem [ref=e67]: . John Doe
        - listitem [ref=e68]: Street 123
        - listitem [ref=e69]: TestCity TestState 10000
        - listitem [ref=e70]: United States
        - listitem [ref=e71]: "0700000000"
    - heading [level=2] [ref=e73]: Review Your Order
    - table [ref=e75]:
      - rowgroup [ref=e76]:
        - row [ref=e77]:
          - cell [ref=e78]: Item
          - cell [ref=e79]: Description
          - cell [ref=e80]: Price
          - cell [ref=e81]: Quantity
          - cell [ref=e82]: Total
          - cell [ref=e83]
      - rowgroup [ref=e84]:
        - row [ref=e85]:
          - cell [ref=e86]:
            - link [ref=e87] [cursor=pointer]:
              - /url: ""
              - img [ref=e88]
          - cell [ref=e89]:
            - heading [level=4] [ref=e90]:
              - link [ref=e91] [cursor=pointer]:
                - /url: /product_details/1
                - text: Blue Top
            - paragraph [ref=e92]: Women > Tops
          - cell [ref=e93]:
            - paragraph [ref=e94]: Rs. 500
          - cell [ref=e95]:
            - button [ref=e96] [cursor=pointer]: "1"
          - cell [ref=e97]:
            - paragraph [ref=e98]: Rs. 500
        - row [ref=e99]:
          - cell [ref=e100]
          - cell [ref=e101]
          - cell [ref=e102]:
            - heading [level=4] [ref=e103]: Total Amount
          - cell [ref=e104]:
            - paragraph [ref=e105]: Rs. 500
    - generic [ref=e106]:
      - generic [ref=e107]: If you would like to add a comment about your order, please write it in the field below.
      - textbox [ref=e108]
    - link [ref=e110] [cursor=pointer]:
      - /url: /payment
      - text: Place Order
  - insertion [ref=e112]:
    - generic [ref=e115]:
      - heading [level=2] [ref=e117]: Discover more
      - link [ref=e118] [cursor=pointer]:
        - generic [ref=e119]: Price Comparisons
        - img [ref=e121]
      - link [ref=e123] [cursor=pointer]:
        - generic [ref=e124]: Programming
        - img [ref=e126]
      - link [ref=e128] [cursor=pointer]:
        - generic [ref=e129]: Ethics
        - img [ref=e131]
  - contentinfo [ref=e133]:
    - generic [ref=e138]:
      - heading [level=2] [ref=e139]: Subscription
      - generic [ref=e140]:
        - textbox [ref=e141]:
          - /placeholder: Your email address
        - button [ref=e142] [cursor=pointer]:
          - generic [ref=e143]: 
        - paragraph [ref=e144]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=e148]: Copyright © 2021 All rights reserved
  - link [ref=e149] [cursor=pointer]:
    - /url: "#top"
    - generic [ref=e150]: 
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
  19  | import { ShopApiClient } from '../utils/shopApiClient';
  20  | 
  21  | test.afterEach(async ({ request, user }) => {
  22  |   const apiClient = new ShopApiClient(request);
  23  |   await apiClient.deleteAccount(user.email, user.password);
  24  | });
  25  | //test.use({ storageState: undefined });
  26  | test(
  27  |   'TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)',
  28  |   async ({ authenticatedShopPage, user }) => {
  29  | 
  30  |     await epic('Shopping');
  31  |     await feature('Checkout');
  32  |     await story('Full E2E flow');
  33  |     await severity(Severity.CRITICAL);
  34  | 
  35  |     await label('layer', 'ui');
  36  |     await description('Full checkout flow test');
  37  | 
  38  |     const shopPage = authenticatedShopPage;
  39  | 
  40  |     const homePage = new ShopHomePage(shopPage);
  41  |     const productsPage = new ProductsPage(shopPage);
  42  |     const cartPage = new CartPage(shopPage);
  43  |     const checkoutPage = new CheckoutPage(shopPage);
  44  |     const paymentPage = new PaymentPage(shopPage);
  45  |     const confirmationPage = new PaymentConfirmationPage(shopPage);
  46  | 
  47  |     // -------------------------
  48  |     // 1. HOME
  49  |     // -------------------------
  50  |     await homePage.assertLoggedIn(user.name);
  51  | 
  52  |     // -------------------------
  53  |     // 2. PRODUCTS
  54  |     // -------------------------
  55  |     await homePage.goToProducts();
  56  |     await expect(shopPage).toHaveURL(/products/);
  57  | 
  58  |     await productsPage.hoverFirstProduct();
  59  |     await productsPage.addFirstProductToCart();
  60  |     await productsPage.waitForModal();
  61  |     await productsPage.goToCartFromModal();
  62  | 
  63  |     // -------------------------
  64  |     // 3. CART → CHECKOUT
  65  |     // -------------------------
  66  |     await cartPage.assertOnPage();
  67  | 
  68  |     await cartPage.proceedToCheckout();
  69  |     await expect(shopPage).toHaveURL(/checkout/, { timeout: 15000 });
  70  | 
  71  |     await checkoutPage.assertOnPage();
  72  | 
  73  |     await checkoutPage.verifyDeliveryAddress({
  74  |       firstName: user.firstName,
  75  |       lastName: user.lastName,
  76  |     });
  77  | 
  78  |     await expect(checkoutPage.placeOrderButton).toBeVisible({ timeout: 15000 });
  79  | 
  80  |     await checkoutPage.placeOrder();
  81  | 
  82  |     // -------------------------
  83  |     // 4. PAYMENT
  84  |     // -------------------------
> 85  |     await expect(paymentPage.nameOnCard).toBeVisible({ timeout: 20000 });
      |                                          ^ Error: expect(locator).toBeVisible() failed
  86  |     await expect(paymentPage.cardNumber).toBeVisible();
  87  |     await expect(paymentPage.cvc).toBeVisible();
  88  |     await expect(paymentPage.expiryMonth).toBeVisible();
  89  |     await expect(paymentPage.expiryYear).toBeVisible();
  90  |     await expect(paymentPage.payButton).toBeVisible();
  91  | 
  92  |     await paymentPage.fillCardDetails({
  93  |       name: `${user.firstName} ${user.lastName}`,
  94  |       number: '4111111111111111',
  95  |       cvc: '123',
  96  |       month: '12',
  97  |       year: '2028',
  98  |     });
  99  | 
  100 |     await paymentPage.payAndConfirmOrder();
  101 | 
  102 |     // -------------------------
  103 |     // 5. CONFIRMATION
  104 |     // -------------------------
  105 |     await confirmationPage.assertOnPage();
  106 |     await confirmationPage.verifyOrderSuccess();
  107 |   }
  108 | );
  109 | test(
  110 |   'TC-SHOP-002 — Search: keyword search returns only matching products',
  111 |   async ({ page }) => {
  112 | 
  113 |     // ✅ Allure metadata
  114 |     await epic('Shopping');
  115 |   await feature('Product Search');
  116 |   await story('Keyword search');
  117 |   await severity(Severity.NORMAL);
  118 | 
  119 |   await label('layer', 'ui');
  120 |   await description('Search products by keyword and validate results');
  121 |     
  122 | 
  123 |     const productsPage = new ProductsPage(page);
  124 | 
  125 |     await productsPage.goto('/products');
  126 | 
  127 |     await productsPage.searchProduct('dress');
  128 | 
  129 |     await productsPage.assertSearchResults('dress');
  130 |   }
  131 | );
  132 | test('TC-SHOP-003 — Cart: add multiple products', async ({ authenticatedShopPage }) => {
  133 |   const page = authenticatedShopPage;
  134 | 
  135 |   const homePage = new ShopHomePage(page);
  136 |   const productsPage = new ProductsPage(page);
  137 |   const cartPage = new CartPage(page);
  138 | 
  139 |   await page.goto('/products');
  140 | 
  141 |   // ✅ REAL STABILITY POINT (instead of API wait)
  142 |   await expect(page.locator('.features_items')).toBeVisible({ timeout: 15000 });
  143 | 
  144 |   await productsPage.hoverFirstProduct();
  145 |   await productsPage.addFirstProductToCart();
  146 | 
  147 |   await productsPage.waitForModal();
  148 |   await expect(productsPage.modalLocator).toBeVisible();
  149 | 
  150 |   await productsPage.goToCartFromModal();
  151 | 
  152 |   await cartPage.assertOnPage();
  153 | });
  154 | test('TC-SHOP-004 — Cart: remove product updates cart total', async ({ authenticatedShopPage }) => {
  155 |   await epic('Shopping');
  156 |   await feature('Cart');
  157 |   await story('Remove product');
  158 |   await severity(Severity.NORMAL);
  159 | 
  160 |   const page = authenticatedShopPage;
  161 | 
  162 |   const productsPage = new ProductsPage(page);
  163 |   const cartPage = new CartPage(page);
  164 | 
  165 |   // -------------------------
  166 |   // 1. Go to products
  167 |   // -------------------------
  168 |   await page.goto('/products');
  169 | 
  170 |   await expect(page.locator('.features_items')).toBeVisible({ timeout: 15000 });
  171 | 
  172 |   // -------------------------
  173 |   // 2. Add product
  174 |   // -------------------------
  175 |   await productsPage.hoverFirstProduct();
  176 |   await productsPage.addFirstProductToCart();
  177 | 
  178 |   await productsPage.waitForModal();
  179 |   await expect(productsPage.modalLocator).toBeVisible();
  180 | 
  181 |   await productsPage.goToCartFromModal();
  182 | 
  183 |   await cartPage.assertOnPage();
  184 | 
  185 |   // -------------------------
```