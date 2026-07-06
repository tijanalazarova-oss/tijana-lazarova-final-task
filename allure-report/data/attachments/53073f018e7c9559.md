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
            - text: Logged in as User1783180638245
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
        - generic [ref=e119]: Dictionaries & Encyclopedias
        - img [ref=e121]
      - link [ref=e123] [cursor=pointer]:
        - generic [ref=e124]: Mathematics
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
    - generic [ref=e145]:
      - paragraph [ref=e148]: Copyright © 2021 All rights reserved
      - iframe [ref=e150]:
        
  - link [ref=e151] [cursor=pointer]:
    - /url: "#top"
    - generic [ref=e152]: 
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
  24 |   const cardInput = this.page.locator('input[name="name_on_card"]');
  25 | 
> 26 |   await expect(cardInput).toBeVisible({ timeout: 30000 });
     |                           ^ Error: expect(locator).toBeVisible() failed
  27 | }
  28 | 
  29 |   async fillCardDetails(data: {
  30 |     name: string;
  31 |     number: string;
  32 |     cvc: string;
  33 |     month: string;
  34 |     year: string;
  35 |   }) {
  36 |     await this.nameOnCard.fill(data.name);
  37 |     await this.cardNumber.fill(data.number);
  38 |     await this.cvc.fill(data.cvc);
  39 |     await this.expiryMonth.fill(data.month);
  40 |     await this.expiryYear.fill(data.year);
  41 |   }
  42 | 
  43 |   async submitPayment() {
  44 |     await this.payButton.click();
  45 |   }
  46 |   async payAndConfirmOrder() {
  47 |   const button = this.page.getByRole('button', {
  48 |     name: /pay and confirm order/i,
  49 |   });
  50 | 
  51 |   await expect(button).toBeVisible();
  52 |   await button.click();
  53 | }
  54 | }
```