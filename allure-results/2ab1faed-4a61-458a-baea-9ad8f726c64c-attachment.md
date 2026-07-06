# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:21:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /payment/
Received string:  "https://automationexercise.com/checkout"
Timeout: 15000ms

Call log:
  - Expect "toHaveURL" with timeout 15000ms
    33 × unexpected value "https://automationexercise.com/checkout"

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
    - listitem:  Logged in as User1783247823129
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
  - iframe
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
  43  |     // 1. Home / login state
  44  |     // -------------------------
  45  |     await homePage.assertLoggedIn(user.name);
  46  | 
  47  |     await homePage.goToProducts();
  48  |     await expect(shopPage).toHaveURL(/products/);
  49  | 
  50  |     // -------------------------
  51  |     // 2. Add product
  52  |     // -------------------------
  53  |     await productsPage.hoverFirstProduct();
  54  |     await productsPage.addFirstProductToCart();
  55  | 
  56  |     await productsPage.waitForModal();
  57  |     await productsPage.goToCartFromModal();
  58  | 
  59  |     // -------------------------
  60  |     // 3. Cart
  61  |     // -------------------------
  62  |     await cartPage.assertOnPage();
  63  |     await cartPage.proceedToCheckout();
  64  | 
  65  |     // -------------------------
  66  |     // 4. Checkout
  67  |     // -------------------------
  68  |     await checkoutPage.assertOnPage();
  69  | 
  70  |     await checkoutPage.verifyDeliveryAddress({
  71  |       firstName: user.firstName,
  72  |       lastName: user.lastName,
  73  |     });
  74  | 
  75  |     // 🔥 STABILITY FIX: wait for button BEFORE click
  76  |     await expect(checkoutPage.placeOrderButton).toBeVisible({ timeout: 15000 });
  77  | 
  78  |     await checkoutPage.placeOrder();
  79  | 
  80  |     // 🔥 STABILITY FIX: ads + navigation lag
  81  |     await shopPage.waitForLoadState('domcontentloaded');
> 82  |     await expect(shopPage).toHaveURL(/payment/, { timeout: 15000 });
      |                            ^ Error: expect(page).toHaveURL(expected) failed
  83  | 
  84  |     // -------------------------
  85  |     // 5. Payment
  86  |     // -------------------------
  87  |     await paymentPage.assertOnPage();
  88  | 
  89  |     await expect(paymentPage.nameOnCard).toBeVisible({ timeout: 15000 });
  90  | 
  91  |     await paymentPage.fillCardDetails({
  92  |       name: `${user.firstName} ${user.lastName}`,
  93  |       number: '4111111111111111',
  94  |       cvc: '123',
  95  |       month: '12',
  96  |       year: '2028',
  97  |     });
  98  | 
  99  |     await paymentPage.payAndConfirmOrder();
  100 | 
  101 |     // -------------------------
  102 |     // 6. Confirmation
  103 |     // -------------------------
  104 |     await confirmationPage.assertOnPage();
  105 |     await confirmationPage.verifyOrderSuccess();
  106 |   }
  107 | );
  108 | test(
  109 |   'TC-SHOP-002 — Search: keyword search returns only matching products',
  110 |   async ({ page }) => {
  111 | 
  112 |     // ✅ Allure metadata
  113 |     await epic('Shopping');
  114 |   await feature('Product Search');
  115 |   await story('Keyword search');
  116 |   await severity(Severity.NORMAL);
  117 | 
  118 |   await label('layer', 'ui');
  119 |   await description('Search products by keyword and validate results');
  120 |     
  121 | 
  122 |     const productsPage = new ProductsPage(page);
  123 | 
  124 |     await productsPage.goto('/products');
  125 | 
  126 |     await productsPage.searchProduct('dress');
  127 | 
  128 |     await productsPage.assertSearchResults('dress');
  129 |   }
  130 | );
  131 | test(
  132 |   'TC-SHOP-003 — Cart: adding multiple products updates the item count',
  133 |   {
  134 |     tag: ['@epic("Shopping")', '@feature("Cart")', '@story("Add multiple products")', '@severity("normal")'],
  135 |   },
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
  163 |     // 4. View cart
  164 |     await productsPage.goToCartFromModal();
  165 | 
  166 |     // 5. Assertions
  167 |     await cartPage.assertOnPage();
  168 | 
  169 |     await expect(cartPage.cartRows).toHaveCount(2);
  170 | 
  171 |     await expect(cartPage.productNames.first()).toBeVisible();
  172 |     await expect(cartPage.productNames.nth(1)).toBeVisible();
  173 | 
  174 |     await expect(cartPage.quantities.first()).toHaveText('1');
  175 |     await expect(cartPage.quantities.nth(1)).toHaveText('1');
  176 |   }
  177 | );
  178 | test(
  179 |   'TC-SHOP-004 — Cart: removing a product updates the cart',
  180 |   {
  181 |     tag: ['@epic("Shopping")', '@feature("Cart")', '@story("Remove product")', '@severity("normal")'],
  182 |   },
```