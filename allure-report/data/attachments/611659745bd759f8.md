# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:11:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: input[name="name_on_card"], text=Payment
Expected: visible
Error: Unexpected token "=" while parsing css selector "input[name="name_on_card"], text=Payment". Did you mean to CSS.escape it?

Call log:
  - Expect "toBeVisible" with timeout 20000ms
  - waiting for input[name="name_on_card"], text=Payment

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
            - text: Logged in as User1783169937435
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
          - textbox [ref=e58]
        - generic [ref=e59]:
          - generic [ref=e60]: Card Number
          - textbox [ref=e61]
        - generic:
          - generic [ref=e62]:
            - generic [ref=e63]: CVC
            - textbox "ex. 311" [ref=e64]
          - generic [ref=e65]:
            - generic [ref=e66]: Expiration
            - textbox "MM" [ref=e67]
          - textbox "YYYY" [ref=e70]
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
    - paragraph [ref=e89]: Copyright © 2021 All rights reserved
  - text: 
  - insertion [ref=e91]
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
  39 |   // 🔥 DO NOT rely on URL or immediate navigation
  40 | 
  41 |   await expect(
  42 |     this.page.locator('input[name="name_on_card"], text=Payment')
> 43 |   ).toBeVisible({ timeout: 20000 });
     |     ^ Error: expect(locator).toBeVisible() failed
  44 | }
  45 | 
  46 |   async addComment(comment: string) {
  47 |     await this.orderCommentBox.fill(comment);
  48 |   }
  49 | }
```