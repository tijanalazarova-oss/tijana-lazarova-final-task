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

Locator: getByText('Place Order')
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for getByText('Place Order')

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
    - listitem:  Logged in as User1783250340537
- list:
  - listitem:
    - link "Home":
      - /url: /
  - listitem: Payment
- heading "Payment" [level=2]
- text: Name on Card
- textbox
- text: Card Number
- textbox
- text: CVC
- textbox "ex. 311"
- text: Expiration
- textbox "MM"
- textbox "YYYY"
- button "Pay and Confirm Order"
- contentinfo:
  - heading "Subscription" [level=2]
  - textbox "Your email address"
  - button ""
  - paragraph: Get the most recent updates from our site and be updated your self...
  - paragraph: Copyright © 2021 All rights reserved
- insertion:
  - iframe
- insertion:
  - iframe
- img
- link "Go to shopping options for Development Tools": Development Tools
- button "Close shopping anchor"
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
  18 |     await expect(this.page.locator('body')).toContainText(/address details/i, {
  19 |       timeout: 15000,
  20 |     });
  21 | 
  22 |     await expect(this.page.locator('body')).toContainText(/your delivery address/i, {
  23 |       timeout: 15000,
  24 |     });
  25 | 
  26 |     // 🔥 REAL STABILITY CHECK (important)
  27 |     await expect(this.placeOrderButton).toBeVisible({ timeout: 15000 });
  28 |   }
  29 | 
  30 |   async verifyDeliveryAddress(user: {
  31 |     firstName: string;
  32 |     lastName: string;
  33 |   }) {
  34 |     await expect(this.addressDetails.first()).toContainText(
  35 |       `${user.firstName} ${user.lastName}`
  36 |     );
  37 |   }
  38 | 
  39 |   async placeOrder() {
> 40 |     await expect(this.placeOrderButton).toBeVisible({ timeout: 15000 });
     |                                         ^ Error: expect(locator).toBeVisible() failed
  41 |     await this.placeOrderButton.click();
  42 |   }
  43 | 
  44 |   async addComment(comment: string) {
  45 |     await this.orderCommentBox.fill(comment);
  46 |   }
  47 | }
```