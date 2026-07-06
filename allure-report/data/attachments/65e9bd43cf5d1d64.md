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

Locator:  locator('#payment-form')
Expected: visible
Received: hidden

Call log:
  - Expect "toBeVisible" with timeout 30000ms
  - waiting for locator('#payment-form')
    37 × locator resolved to <form method="POST" action="/payment" id="payment-form">…</form>
       - unexpected value "hidden"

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
    - listitem:  Logged in as User1783181196765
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
  - link "Software"
  - link "Development Tools"
  - link "Programming"
- img
- link "Go to shopping options for Development Tools": Development Tools
- button "Close shopping anchor"
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | import { BaseShopPage } from './BaseShopPage';
  3  | 
  4  | export class PaymentPage extends BaseShopPage {
  5  |   readonly nameOnCard: Locator;
  6  |   readonly cardNumber: Locator;
  7  |   readonly cvc: Locator;
  8  |   readonly expiryMonth: Locator;
  9  |   readonly expiryYear: Locator;
  10 |   readonly payButton: Locator;
  11 | 
  12 |   constructor(page: Page) {
  13 |     super(page);
  14 | 
  15 |     this.nameOnCard = page.locator('input[name="name_on_card"]');
  16 |     this.cardNumber = page.locator('input[name="card_number"]');
  17 |     this.cvc = page.locator('input[name="cvc"]');
  18 |     this.expiryMonth = page.locator('input[name="expiry_month"]');
  19 |     this.expiryYear = page.locator('input[name="expiry_year"]');
  20 |     this.payButton = page.locator('button:has-text("Pay and Confirm Order")');
  21 |   }
  22 | 
  23 |  async assertOnPage() {
  24 |   const form = this.page.locator('#payment-form');
  25 | 
  26 |   await form.scrollIntoViewIfNeeded();
  27 | 
> 28 |   await expect(form).toBeVisible({ timeout: 30000 });
     |                      ^ Error: expect(locator).toBeVisible() failed
  29 | }
  30 | 
  31 |   async fillCardDetails(data: {
  32 |     name: string;
  33 |     number: string;
  34 |     cvc: string;
  35 |     month: string;
  36 |     year: string;
  37 |   }) {
  38 |     await this.nameOnCard.fill(data.name);
  39 |     await this.cardNumber.fill(data.number);
  40 |     await this.cvc.fill(data.cvc);
  41 |     await this.expiryMonth.fill(data.month);
  42 |     await this.expiryYear.fill(data.year);
  43 |   }
  44 | 
  45 |   async submitPayment() {
  46 |     await this.payButton.click();
  47 |   }
  48 |   async payAndConfirmOrder() {
  49 |   const button = this.page.getByRole('button', {
  50 |     name: /pay and confirm order/i,
  51 |   });
  52 | 
  53 |   await expect(button).toBeVisible();
  54 |   await button.click();
  55 | }
  56 | }
```