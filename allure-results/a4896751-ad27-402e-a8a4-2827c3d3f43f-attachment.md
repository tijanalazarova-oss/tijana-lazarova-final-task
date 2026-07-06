# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:11:5

# Error details

```
TypeError: paymentPage.payAndConfirmOrder is not a function
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link "Website for automation practice" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link " Home" [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link " Products" [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link " Cart" [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link " Logout" [ref=e23] [cursor=pointer]:
            - /url: /logout
            - generic [ref=e24]: 
            - text: Logout
        - listitem [ref=e25]:
          - link " Delete Account" [ref=e26] [cursor=pointer]:
            - /url: /delete_account
            - generic [ref=e27]: 
            - text: Delete Account
        - listitem [ref=e28]:
          - link " Test Cases" [ref=e29] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e30]: 
            - text: Test Cases
        - listitem [ref=e31]:
          - link " API Testing" [ref=e32] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e33]: 
            - text: API Testing
        - listitem [ref=e34]:
          - link " Video Tutorials" [ref=e35] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e36]: 
            - text: Video Tutorials
        - listitem [ref=e37]:
          - link " Contact us" [ref=e38] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e39]: 
            - text: Contact us
        - listitem [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]: 
            - text: Logged in as User1783170503861
  - generic [ref=e44]:
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link "Home" [ref=e48] [cursor=pointer]:
          - /url: /
      - listitem [ref=e49]: Payment
    - heading "Payment" [level=2] [ref=e51]
    - generic [ref=e55]:
      - generic:
        - generic [ref=e56]:
          - generic [ref=e57]: Name on Card
          - textbox [ref=e58]: John Doe
        - generic [ref=e59]:
          - generic [ref=e60]: Card Number
          - textbox [ref=e61]: "4111111111111111"
        - generic:
          - generic [ref=e62]:
            - generic [ref=e63]: CVC
            - textbox "ex. 311" [ref=e64]: "123"
          - generic [ref=e65]:
            - generic [ref=e66]: Expiration
            - textbox "MM" [ref=e67]: "12"
          - textbox "YYYY" [active] [ref=e70]: "2028"
        - button "Pay and Confirm Order" [ref=e72] [cursor=pointer]
  - contentinfo [ref=e74]:
    - generic [ref=e79]:
      - heading "Subscription" [level=2] [ref=e80]
      - generic [ref=e81]:
        - textbox "Your email address" [ref=e82]
        - button "" [ref=e83] [cursor=pointer]:
          - generic [ref=e84]: 
        - paragraph [ref=e85]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - generic [ref=e86]:
      - paragraph [ref=e89]: Copyright © 2021 All rights reserved
      - insertion [ref=e91]
  - text: 
```

# Test source

```ts
  1  | import { test, expect } from '../fixtures/authenticatedShopPage';
  2  | import { allure } from 'allure-playwright';
  3  | 
  4  | import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
  5  | import { ProductsPage } from '../pages/automationExercise/ProductsPage';
  6  | import { CartPage } from '../pages/automationExercise/CartPage';
  7  | import { CheckoutPage } from '../pages/automationExercise/CheckoutPage';
  8  | import { PaymentPage } from '../pages/automationExercise/PaymentPage';
  9  | import { PaymentConfirmationPage } from '../pages/automationExercise/PaymentConfirmationPage';
  10 | test.use({ storageState: undefined });
  11 | test(
  12 |   'TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)',
  13 |   async ({ authenticatedShopPage, user }) => {
  14 |     // ✅ Allure metadata (CORRECT WAY)
  15 |     allure.epic('Shopping');
  16 |     allure.feature('Checkout');
  17 |     allure.story('Full E2E flow');
  18 |     allure.severity('critical');
  19 | 
  20 |     const page = authenticatedShopPage;
  21 | 
  22 |     const homePage = new ShopHomePage(page);
  23 |     const productsPage = new ProductsPage(page);
  24 |     const cartPage = new CartPage(page);
  25 |     const checkoutPage = new CheckoutPage(page);
  26 |     const paymentPage = new PaymentPage(page);
  27 |     const confirmationPage = new PaymentConfirmationPage(page);
  28 | 
  29 |     // 1. Verify logged in state
  30 |     await homePage.assertLoggedIn(user.name);
  31 | 
  32 |     // 2. Navigate to Products
  33 |     await homePage.goToProducts();
  34 | 
  35 |     // 3. Add first product
  36 |     await productsPage.hoverFirstProduct();
  37 |     await productsPage.addFirstProductToCart();
  38 | 
  39 |     // 4. Go to cart
  40 |     await productsPage.waitForModal();
  41 |     await productsPage.goToCartFromModal();
  42 | 
  43 |     // 5. Cart page
  44 |     await cartPage.assertOnPage();
  45 |     await cartPage.proceedToCheckout();
  46 | 
  47 |     // 6. Checkout
  48 |     await checkoutPage.assertOnPage();
  49 |     await checkoutPage.verifyDeliveryAddress({
  50 |   firstName: user.firstName,
  51 |   lastName: user.lastName,
  52 | });
  53 |     await checkoutPage.placeOrder();
  54 | 
  55 |     // 7. Payment
  56 |     await paymentPage.assertOnPage();
  57 | 
  58 |     await paymentPage.fillCardDetails({
  59 |   name: `${user.firstName} ${user.lastName}`,
  60 |   number: '4111111111111111',
  61 |   cvc: '123',
  62 |   month: '12',
  63 |   year: '2028',
  64 | });
  65 | 
> 66 |     await paymentPage.payAndConfirmOrder();
     |                       ^ TypeError: paymentPage.payAndConfirmOrder is not a function
  67 | 
  68 |     // 8. Confirmation
  69 |     await confirmationPage.assertOnPage();
  70 | await confirmationPage.verifyOrderSuccess();
  71 |   }
  72 | );
  73 | 
  74 | test(
  75 |   'TC-SHOP-002 — Search: keyword search returns only matching products',
  76 |   async ({ page }) => {
  77 |     const productsPage = new ProductsPage(page);
  78 | 
  79 |     await productsPage.goto('/products');
  80 | 
  81 |     await productsPage.searchProduct('dress');
  82 | 
  83 |     await productsPage.assertSearchResults('dress');
  84 |   }
  85 | );
```