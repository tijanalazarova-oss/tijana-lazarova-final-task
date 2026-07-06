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

Locator: locator('.check_out')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('.check_out')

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
    - listitem:  Logged in as User1783249557360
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
  - heading "These are topics related to the article that might interest you" [level=2]: Discover more
  - link "Mathematics"
  - link "Ancestry & Genealogy"
  - link "Compensation & Benefits"
- insertion:
  - iframe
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
  12 |     this.placeOrderButton = page.locator('.check_out');
  13 |     this.addressDetails = page.locator('#address_delivery, .address_firstname');
  14 |     this.orderCommentBox = page.locator('textarea[name="message"]');
  15 |   }
  16 | 
  17 |   async assertOnPage() {
  18 |   await expect(this.page).toHaveURL(/checkout/);
  19 | 
  20 |   await expect(this.placeOrderButton).toBeVisible({ timeout: 15000 });
  21 | }
  22 | 
  23 |   async verifyDeliveryAddress(user: {
  24 |   firstName: string;
  25 |   lastName: string;
  26 | }) {
  27 |   await expect(this.addressDetails.first()).toContainText(
  28 |     `${user.firstName} ${user.lastName}`
  29 |   );
  30 | }
  31 | 
  32 |  async placeOrder() {
> 33 |   await expect(this.placeOrderButton).toBeVisible();
     |                                       ^ Error: expect(locator).toBeVisible() failed
  34 |   await this.placeOrderButton.click();
  35 | 
  36 |   // If Google Ads intercepted navigation, go back to checkout
  37 |   if (this.page.url().includes('google_vignette')) {
  38 |     await this.page.goto('/view_cart');
  39 |     await expect(this.placeOrderButton).toBeVisible();
  40 |     await this.placeOrderButton.click();
  41 |   }
  42 | }
  43 |   async addComment(comment: string) {
  44 |     await this.orderCommentBox.fill(comment);
  45 |   }
  46 | }
```