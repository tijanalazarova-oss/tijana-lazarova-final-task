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

Locator: locator('text=Payment')
Expected: visible
Error: strict mode violation: locator('text=Payment') resolved to 2 elements:
    1) <li class="active">Payment</li> aka getByRole('listitem').filter({ hasText: 'Payment' })
    2) <h2 class="heading">Payment</h2> aka getByRole('heading', { name: 'Payment' })

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for locator('text=Payment')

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
            - text: Logged in as User1783168383737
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
  - insertion [ref=e91]:
    - generic [ref=e94]:
      - heading "These are topics related to the article that might interest you" [level=2] [ref=e96]: Discover more
      - link "Programming" [ref=e97] [cursor=pointer]:
        - generic "Programming" [ref=e98]
        - img [ref=e100]
      - link "E commerce cart" [ref=e102] [cursor=pointer]:
        - generic "E commerce cart" [ref=e103]
        - img [ref=e105]
      - link "QA consulting services" [ref=e107] [cursor=pointer]:
        - generic "QA consulting services" [ref=e108]
        - img [ref=e110]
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
  23 |   async assertOnPage() {
  24 |     // 🔥 IMPORTANT: don't rely only on URL
  25 |     await expect(
  26 |       this.page.locator('text=Payment')
> 27 |     ).toBeVisible({ timeout: 15000 });
     |       ^ Error: expect(locator).toBeVisible() failed
  28 | 
  29 |     await expect(this.nameOnCard).toBeVisible({ timeout: 15000 });
  30 |   }
  31 | 
  32 |   async fillCardDetails(data: {
  33 |     name: string;
  34 |     number: string;
  35 |     cvc: string;
  36 |     month: string;
  37 |     year: string;
  38 |   }) {
  39 |     await this.nameOnCard.fill(data.name);
  40 |     await this.cardNumber.fill(data.number);
  41 |     await this.cvc.fill(data.cvc);
  42 |     await this.expiryMonth.fill(data.month);
  43 |     await this.expiryYear.fill(data.year);
  44 |   }
  45 | 
  46 |   async submitPayment() {
  47 |     await this.payButton.click();
  48 |   }
  49 | }
```