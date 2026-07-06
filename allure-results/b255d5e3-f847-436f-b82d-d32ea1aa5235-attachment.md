# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:20:5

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
            - text: Logged in as User1783272646013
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
        - generic [ref=e119]: Development Tools
        - img [ref=e121]
      - link [ref=e123] [cursor=pointer]:
        - generic [ref=e124]: Software
        - img [ref=e126]
      - link [ref=e128] [cursor=pointer]:
        - generic [ref=e129]: Programming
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
  42  |     // 1. HOME
  43  |     // -------------------------
  44  |     await homePage.assertLoggedIn(user.name);
  45  | 
  46  |     // -------------------------
  47  |     // 2. PRODUCTS
  48  |     // -------------------------
  49  |     await homePage.goToProducts();
  50  |     await expect(shopPage).toHaveURL(/products/);
  51  | 
  52  |     await productsPage.hoverFirstProduct();
  53  |     await productsPage.addFirstProductToCart();
  54  |     await productsPage.waitForModal();
  55  |     await productsPage.goToCartFromModal();
  56  | 
  57  |     // -------------------------
  58  |     // 3. CART → CHECKOUT
  59  |     // -------------------------
  60  |     await cartPage.assertOnPage();
  61  | 
  62  |     await cartPage.proceedToCheckout();
  63  |     await expect(shopPage).toHaveURL(/checkout/, { timeout: 15000 });
  64  | 
  65  |     await checkoutPage.assertOnPage();
  66  | 
  67  |     await checkoutPage.verifyDeliveryAddress({
  68  |       firstName: user.firstName,
  69  |       lastName: user.lastName,
  70  |     });
  71  | 
  72  |     await expect(checkoutPage.placeOrderButton).toBeVisible({ timeout: 15000 });
  73  | 
  74  |     await checkoutPage.placeOrder();
  75  | 
  76  |     // -------------------------
  77  |     // 4. PAYMENT
  78  |     // -------------------------
> 79  |     await expect(paymentPage.nameOnCard).toBeVisible({ timeout: 20000 });
      |                                          ^ Error: expect(locator).toBeVisible() failed
  80  |     await expect(paymentPage.cardNumber).toBeVisible();
  81  |     await expect(paymentPage.cvc).toBeVisible();
  82  |     await expect(paymentPage.expiryMonth).toBeVisible();
  83  |     await expect(paymentPage.expiryYear).toBeVisible();
  84  |     await expect(paymentPage.payButton).toBeVisible();
  85  | 
  86  |     await paymentPage.fillCardDetails({
  87  |       name: `${user.firstName} ${user.lastName}`,
  88  |       number: '4111111111111111',
  89  |       cvc: '123',
  90  |       month: '12',
  91  |       year: '2028',
  92  |     });
  93  | 
  94  |     await paymentPage.payAndConfirmOrder();
  95  | 
  96  |     // -------------------------
  97  |     // 5. CONFIRMATION
  98  |     // -------------------------
  99  |     await confirmationPage.assertOnPage();
  100 |     await confirmationPage.verifyOrderSuccess();
  101 |   }
  102 | );
  103 | test(
  104 |   'TC-SHOP-002 — Search: keyword search returns only matching products',
  105 |   async ({ page }) => {
  106 | 
  107 |     // ✅ Allure metadata
  108 |     await epic('Shopping');
  109 |   await feature('Product Search');
  110 |   await story('Keyword search');
  111 |   await severity(Severity.NORMAL);
  112 | 
  113 |   await label('layer', 'ui');
  114 |   await description('Search products by keyword and validate results');
  115 |     
  116 | 
  117 |     const productsPage = new ProductsPage(page);
  118 | 
  119 |     await productsPage.goto('/products');
  120 | 
  121 |     await productsPage.searchProduct('dress');
  122 | 
  123 |     await productsPage.assertSearchResults('dress');
  124 |   }
  125 | );
  126 | test(
  127 |   'TC-SHOP-003 — Cart: adding multiple products updates the item count',
  128 |   async ({ page }) => {
  129 |     await epic('Shopping');
  130 |     await feature('Cart');
  131 |     await story('Add multiple products');
  132 |     await severity(Severity.NORMAL);
  133 |     const productsPage = new ProductsPage(page);
  134 |     const cartPage = new CartPage(page);
  135 | 
  136 |     // 1. Go to products
  137 |     await page.goto('/products');
  138 | 
  139 |     // 2. Add FIRST product
  140 |     await productsPage.hoverFirstProduct();
  141 |     await productsPage.addFirstProductToCart();
  142 |     await productsPage.waitForModal();
  143 | 
  144 |     await page.getByRole('button', { name: /continue shopping/i }).click();
  145 | 
  146 |     // 3. Add SECOND product
  147 |     const secondProduct = page.locator('.product-image-wrapper').nth(1);
  148 |     await secondProduct.hover();
  149 | 
  150 |     const secondAddBtn = secondProduct.locator('a.add-to-cart').first();
  151 |     await secondAddBtn.click();
  152 | 
  153 |     await productsPage.waitForModal();
  154 | 
  155 |     // 4. View cart
  156 |     await productsPage.goToCartFromModal();
  157 | 
  158 |     // 5. Assertions
  159 |     await cartPage.assertOnPage();
  160 | 
  161 |     await expect(cartPage.cartRows).toHaveCount(2);
  162 | 
  163 |     await expect(cartPage.productNames.first()).toBeVisible();
  164 |     await expect(cartPage.productNames.nth(1)).toBeVisible();
  165 | 
  166 |     await expect(cartPage.quantities.first()).toHaveText('1');
  167 |     await expect(cartPage.quantities.nth(1)).toHaveText('1');
  168 |   }
  169 | );
  170 | test(
  171 |   'TC-SHOP-004 — Cart: removing a product updates the cart',
  172 |   async ({ page }) => {
  173 |     await epic('Shopping');
  174 | await feature('Cart');
  175 | await story('Remove product');
  176 | await severity(Severity.NORMAL);
  177 |     const cartPage = new CartPage(page);
  178 |     const productsPage = new ProductsPage(page);
  179 | 
```