# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:11:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('p')
Expected pattern: /order/i
Error: strict mode violation: locator('p') resolved to 3 elements:
    1) <p>Congratulations! Your order has been confirmed!</p> aka getByText('Congratulations! Your order')
    2) <p>…</p> aka getByText('Get the most recent updates')
    3) <p class="pull-left">Copyright © 2021 All rights reserved</p> aka getByText('Copyright © 2021 All rights')

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('p')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link "Automation Exercise website" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Automation Exercise website" [ref=e9]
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
            - text: Logged in as User1783164046392
  - generic [ref=e46]:
    - heading "Order Placed!" [level=2] [ref=e47]
    - paragraph [ref=e48]:
      - text: Congratulations! Your order has been confirmed!
      - link "Business & Industrial" [ref=e49] [cursor=pointer]:
        - img [ref=e51]
        - text: Business & Industrial
    - link "Download Invoice" [ref=e53] [cursor=pointer]:
      - /url: /download_invoice/500
    - link "Continue" [ref=e55] [cursor=pointer]:
      - /url: /
  - contentinfo [ref=e56]:
    - generic [ref=e61]:
      - heading "Subscription" [level=2] [ref=e62]
      - generic [ref=e63]:
        - textbox "Your email address" [ref=e64]
        - button "" [ref=e65] [cursor=pointer]:
          - generic [ref=e66]: 
        - paragraph [ref=e67]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e71]: Copyright © 2021 All rights reserved
  - text: 
  - insertion [ref=e73]
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | import { BaseShopPage } from './BaseShopPage';
  3  | 
  4  | export class PaymentConfirmationPage extends BaseShopPage {
  5  |   readonly orderPlacedMessage: Locator;
  6  |   readonly orderId: Locator;
  7  |   readonly continueButton: Locator;
  8  | 
  9  |   constructor(page: Page) {
  10 |     super(page);
  11 | 
  12 |     this.orderPlacedMessage = page.locator('h2[data-qa="order-placed"]');
  13 |     this.orderId = page.locator('p');
  14 |     this.continueButton = page.locator('a[data-qa="continue-button"]');
  15 |   }
  16 | 
  17 |   async assertOnPage() {
  18 |     await expect(this.page).toHaveURL(/payment_done/);
  19 |     await expect(this.orderPlacedMessage).toBeVisible();
  20 |     await expect(this.orderPlacedMessage).toHaveText('Order Placed!');
  21 |   }
  22 | 
  23 |   async verifyOrderIdIsVisible() {
> 24 |     await expect(this.orderId).toContainText(/order/i);
     |                                ^ Error: expect(locator).toContainText(expected) failed
  25 |   }
  26 | 
  27 |   async clickContinue() {
  28 |     await this.continueButton.click();
  29 |   }
  30 | }
```