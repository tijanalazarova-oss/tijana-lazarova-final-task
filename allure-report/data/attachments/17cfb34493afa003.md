# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:11:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: locator('input[name="name_on_card"]')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 30000ms
  - waiting for locator('input[name="name_on_card"]')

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
            - text: Logged in as User1783175954592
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
        - generic [ref=e119]: Software
        - img [ref=e121]
      - link [ref=e123] [cursor=pointer]:
        - generic [ref=e124]: Development Tools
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
  - generic [ref=e151]:
    - generic [ref=e152] [cursor=pointer]:
      - img [ref=e154]
      - link [ref=e156]: Programming
    - button [ref=e157]
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | import { BaseShopPage } from './BaseShopPage';
  3  | 
  4  | export class CheckoutPage extends BaseShopPage {
  5  |   readonly placeOrderButton: Locator;
  6  |   readonly addressDetails: Locator;
  7  |   readonly orderCommentBox: Locator;
  8  | 
  9  |   constructor(page: Page) {
  10 |     super(page);
  11 | 
  12 |     this.placeOrderButton = page.getByText('Place Order');
  13 |     this.addressDetails = page.locator('#address_delivery, .address_firstname');
  14 |     this.orderCommentBox = page.locator('textarea[name="message"]');
  15 |   }
  16 | 
  17 |   async assertOnPage() {
  18 |     await expect(this.page).toHaveURL(/checkout/);
  19 |     await expect(this.placeOrderButton).toBeVisible();
  20 |   }
  21 | 
  22 |   async verifyDeliveryAddress(user: {
  23 |   firstName: string;
  24 |   lastName: string;
  25 | }) {
  26 |   await expect(this.addressDetails.first()).toContainText(
  27 |     `${user.firstName} ${user.lastName}`
  28 |   );
  29 | }
  30 | 
  31 |  async placeOrder() {
  32 |   const button = this.placeOrderButton;
  33 | 
  34 |   await expect(button).toBeVisible();
  35 |   await button.scrollIntoViewIfNeeded();
  36 | 
  37 |   await button.click();
  38 | 
  39 |   // 🔥 WAIT FOR ACTUAL PAGE TRANSITION SIGNAL
  40 |   await this.page.waitForLoadState('domcontentloaded');
  41 | 
  42 |   // 🔥 THEN CHECK REAL ELEMENT (NOT URL, NOT HEADING)
  43 |   const paymentInput = this.page.locator('input[name="name_on_card"]');
  44 | 
> 45 |   await expect(paymentInput).toBeVisible({ timeout: 30000 });
     |                              ^ Error: expect(locator).toBeVisible() failed
  46 | }
  47 |   async addComment(comment: string) {
  48 |     await this.orderCommentBox.fill(comment);
  49 |   }
  50 | }
```