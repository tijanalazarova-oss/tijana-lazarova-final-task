# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:21:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('input[name="name_on_card"]')
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for locator('input[name="name_on_card"]')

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
    - listitem:  Logged in as User1783248626956
- list:
  - listitem:
    - link "Home":
      - /url: /
  - listitem: Checkout
- heading "Address Details" [level=2]
- list:
  - listitem:
    - heading "Your delivery address" [level=3]
  - listitem: . John Doe
  - listitem
  - listitem: Street 123
  - listitem
  - listitem: TestCity TestState 10000
  - listitem: United States
  - listitem: "0700000000"
- list:
  - listitem:
    - heading "Your billing address" [level=3]
  - listitem: . John Doe
  - listitem
  - listitem: Street 123
  - listitem
  - listitem: TestCity TestState 10000
  - listitem: United States
  - listitem: "0700000000"
- heading "Review Your Order" [level=2]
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
    - row "Product Image Blue Top Women > Tops Rs. 500 1 Rs. 500":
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
    - row "Total Amount Rs. 500":
      - cell
      - cell
      - cell "Total Amount":
        - heading "Total Amount" [level=4]
      - cell "Rs. 500":
        - paragraph: Rs. 500
- text: If you would like to add a comment about your order, please write it in the field below.
- textbox
- link "Place Order":
  - /url: /payment
- insertion:
  - heading "These are topics related to the article that might interest you" [level=2]: Discover more
  - link "Price Comparisons"
  - link "Directories & Listings"
  - link "Constitutional Law & Civil Rights"
- contentinfo:
  - heading "Subscription" [level=2]
  - textbox "Your email address"
  - button ""
  - paragraph: Get the most recent updates from our site and be updated your self...
  - paragraph: Copyright © 2021 All rights reserved
- insertion:
  - iframe
```

# Test source

```ts
  1   | import { test, expect } from '../fixtures/authenticatedShopPage';
  2   | //import { allure } from 'allure-playwright';
  3   | 
  4   | import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
  5   | import { ProductsPage } from '../pages/automationExercise/ProductsPage';
  6   | import { CartPage } from '../pages/automationExercise/CartPage';
  7   | import { CheckoutPage } from '../pages/automationExercise/CheckoutPage';
  8   | import { PaymentPage } from '../pages/automationExercise/PaymentPage';
  9   | import { PaymentConfirmationPage } from '../pages/automationExercise/PaymentConfirmationPage';
  10  | import { ProductDetailPage } from '../pages/automationExercise/ProductDetailPage';
  11  | import {
  12  |   epic,
  13  |   feature,
  14  |   story,
  15  |   severity,
  16  |   label,
  17  |   description,
  18  |   Severity,
  19  | } from 'allure-js-commons';
  20  | //test.use({ storageState: undefined });
  21  | test(
  22  |   'TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)',
  23  |   async ({ authenticatedShopPage, user }) => {
  24  | 
  25  |     await epic('Shopping');
  26  |     await feature('Checkout');
  27  |     await story('Full E2E flow');
  28  |     await severity(Severity.CRITICAL);
  29  | 
  30  |     await label('layer', 'ui');
  31  |     await description('Full checkout flow test');
  32  | 
  33  |     const shopPage = authenticatedShopPage;
  34  | 
  35  |     const homePage = new ShopHomePage(shopPage);
  36  |     const productsPage = new ProductsPage(shopPage);
  37  |     const cartPage = new CartPage(shopPage);
  38  |     const checkoutPage = new CheckoutPage(shopPage);
  39  |     const paymentPage = new PaymentPage(shopPage);
  40  |     const confirmationPage = new PaymentConfirmationPage(shopPage);
  41  | 
  42  |     // -------------------------
  43  |     // 1. Verify login
  44  |     // -------------------------
  45  |     await homePage.assertLoggedIn(user.name);
  46  | 
  47  |     // -------------------------
  48  |     // 2. Go to products
  49  |     // -------------------------
  50  |     await homePage.goToProducts();
  51  |     await expect(shopPage).toHaveURL(/products/);
  52  | 
  53  |     // -------------------------
  54  |     // 3. Add product
  55  |     // -------------------------
  56  |     await productsPage.hoverFirstProduct();
  57  |     await productsPage.addFirstProductToCart();
  58  | 
  59  |     await productsPage.waitForModal();
  60  |     await productsPage.goToCartFromModal();
  61  | 
  62  |     // -------------------------
  63  |     // 4. Cart → Checkout
  64  |     // -------------------------
  65  |     await cartPage.assertOnPage();
  66  |     await cartPage.proceedToCheckout();
  67  | 
  68  |     await checkoutPage.assertOnPage();
  69  | 
  70  |     await checkoutPage.verifyDeliveryAddress({
  71  |       firstName: user.firstName,
  72  |       lastName: user.lastName,
  73  |     });
  74  | 
  75  |     await expect(checkoutPage.placeOrderButton).toBeVisible({ timeout: 15000 });
  76  |     await checkoutPage.placeOrder();
  77  | 
  78  |     // -------------------------
  79  |     // 5. Payment (IMPORTANT FIX)
  80  |     // -------------------------
> 81  |     await expect(paymentPage.nameOnCard).toBeVisible({ timeout: 15000 });
      |                                          ^ Error: expect(locator).toBeVisible() failed
  82  |     await expect(paymentPage.cardNumber).toBeVisible({ timeout: 15000 });
  83  |     await expect(paymentPage.payButton).toBeVisible({ timeout: 15000 });
  84  | 
  85  |     await paymentPage.fillCardDetails({
  86  |       name: `${user.firstName} ${user.lastName}`,
  87  |       number: '4111111111111111',
  88  |       cvc: '123',
  89  |       month: '12',
  90  |       year: '2028',
  91  |     });
  92  | 
  93  |     await paymentPage.payAndConfirmOrder();
  94  | 
  95  |     // -------------------------
  96  |     // 6. Confirmation
  97  |     // -------------------------
  98  |     await confirmationPage.assertOnPage();
  99  |     await confirmationPage.verifyOrderSuccess();
  100 |   }
  101 | );
  102 | test(
  103 |   'TC-SHOP-002 — Search: keyword search returns only matching products',
  104 |   async ({ page }) => {
  105 | 
  106 |     // ✅ Allure metadata
  107 |     await epic('Shopping');
  108 |   await feature('Product Search');
  109 |   await story('Keyword search');
  110 |   await severity(Severity.NORMAL);
  111 | 
  112 |   await label('layer', 'ui');
  113 |   await description('Search products by keyword and validate results');
  114 |     
  115 | 
  116 |     const productsPage = new ProductsPage(page);
  117 | 
  118 |     await productsPage.goto('/products');
  119 | 
  120 |     await productsPage.searchProduct('dress');
  121 | 
  122 |     await productsPage.assertSearchResults('dress');
  123 |   }
  124 | );
  125 | test(
  126 |   'TC-SHOP-003 — Cart: adding multiple products updates the item count',
  127 |   async ({ page }) => {
  128 |     await epic('Shopping');
  129 |     await feature('Cart');
  130 |     await story('Add multiple products');
  131 |     await severity(Severity.NORMAL);
  132 |     const productsPage = new ProductsPage(page);
  133 |     const cartPage = new CartPage(page);
  134 | 
  135 |     // 1. Go to products
  136 |     await page.goto('/products');
  137 | 
  138 |     // 2. Add FIRST product
  139 |     await productsPage.hoverFirstProduct();
  140 |     await productsPage.addFirstProductToCart();
  141 |     await productsPage.waitForModal();
  142 | 
  143 |     await page.getByRole('button', { name: /continue shopping/i }).click();
  144 | 
  145 |     // 3. Add SECOND product
  146 |     const secondProduct = page.locator('.product-image-wrapper').nth(1);
  147 |     await secondProduct.hover();
  148 | 
  149 |     const secondAddBtn = secondProduct.locator('a.add-to-cart').first();
  150 |     await secondAddBtn.click();
  151 | 
  152 |     await productsPage.waitForModal();
  153 | 
  154 |     // 4. View cart
  155 |     await productsPage.goToCartFromModal();
  156 | 
  157 |     // 5. Assertions
  158 |     await cartPage.assertOnPage();
  159 | 
  160 |     await expect(cartPage.cartRows).toHaveCount(2);
  161 | 
  162 |     await expect(cartPage.productNames.first()).toBeVisible();
  163 |     await expect(cartPage.productNames.nth(1)).toBeVisible();
  164 | 
  165 |     await expect(cartPage.quantities.first()).toHaveText('1');
  166 |     await expect(cartPage.quantities.nth(1)).toHaveText('1');
  167 |   }
  168 | );
  169 | test(
  170 |   'TC-SHOP-004 — Cart: removing a product updates the cart',
  171 |   async ({ page }) => {
  172 |     await epic('Shopping');
  173 | await feature('Cart');
  174 | await story('Remove product');
  175 | await severity(Severity.NORMAL);
  176 |     const cartPage = new CartPage(page);
  177 |     const productsPage = new ProductsPage(page);
  178 | 
  179 |     // 1. Ensure at least 1 product in cart (UI seed)
  180 |     await page.goto('/products');
  181 | 
```