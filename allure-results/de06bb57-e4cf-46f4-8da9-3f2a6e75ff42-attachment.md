# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:11:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /payment/
Received string:  "https://automationexercise.com/checkout#google_vignette"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × unexpected value "https://automationexercise.com/checkout#google_vignette"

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
            - text: Logged in as User1783164019528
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
        - generic [ref=e119]: Performance testing tools
        - img [ref=e121]
      - link [ref=e123] [cursor=pointer]:
        - generic [ref=e124]: API integration consulting
        - img [ref=e126]
      - link [ref=e128] [cursor=pointer]:
        - generic [ref=e129]: TV & Video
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
  - insertion [ref=e149]:
    - iframe [ref=e152]:
      - generic [active] [ref=f63e1]:
        - link [ref=f63e8] [cursor=pointer]:
          - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=Cvhgre-xIap73ELyVjuwPu7WO4QfylLeXiAH376qB_hXGuZ-MjQ4QASD9tJ6VAWCoBqABwMzI5SrIAQKpAgd71N8uMLM-qAMByAPJBKoE-AFP0PwIHtd_6OKSaJexG8X5ja0_IRoBrH1WX39IgZDemrt4IUa5kQJhh5Kl__cB-ZnNOAkjQB1vrDLiMGs8JdfcJPVcBj9E7go4qU8RSzUS_NOzee30ASMbv3pWkDP6eS1jjs_U8wsDLS8fRFVefJ9Yi6YugFsFProflb_QQyXWFuuJV_-ckk63bQWGN0XQ1TRMdf1H-KZyus7xaXJzPOgo3fYnDFUwtCxYwy4o4pkIByZ0byvoDTBjNeDpyQwF1pVMX8wlzJ4AJBRmRYK2jbqu7o_IiLnJoFxVlSDR-7ODOzHqPdsFBBWWJwritr_Sh0D-IAn8s0-aAMAEmfGpqd8FiAXk07ijT6AGAoAHwISZxQWoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwHSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WO7hr9PzuJUDYAGxCS8GNEjlwwFigAoBmAsByAsBogwDkAEBqg0CTUvIDQHqDRMIi6aw0_O4lQMVvIqDBx27miN88A0CiA4J2BMD0BUBmBYByhYCCgD4FgGAFwGyFwQYAVAGuhcCOAGyGAkSAqVRGAIiAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI3qCw0_O4lQMVvIqDBx27miN8EAEYASAAEgLNfvD_BwE&num=1&cid=CAQS9QEAEQoqgQ3ZDyuNLntO6l01FywYj3xb-qoxY4GIhJfl7iVoELNtgb8wyjfoesL2XixX_AwGPbCxycfzw-hrDb5xkxv8NZr-w-QXMO6-xB3xcb_-51G4tceIYQN-o-gex6MThjn8Zn-8qCRd9zVFTEIXRx4f0wVRBybYawIGpc8LYFp_jQfIFxN4TosKWRkktJ7nOk_lV2yC22YYdwv42kBQGkEQw8OrRbVCaBvfU0xrxpOe6MzxA8id3yzxXXs5A3Ph9_9XduWJCz6gBRTMdzIS2VFvvbsPsU8CojNxnKkKsWXVthN2jt7fNq_l6l-wqHx0U8QTuhgB&sig=AOD64_2cHM285O88MAjw2KK3cfqCXdyPhQ&client=ca-pub-1677597403311019&rf=1&nb=9&adurl=https://www.prima-mebel.mk/blog/mebel-po-fabricki-cenii/%3Fgad_source%3D5%26gad_campaignid%3D21280729572%26gclid%3DEAIaIQobChMI3qCw0_O4lQMVvIqDBx27miN8EAEYASAAEgLNfvD_BwE
          - img [ref=f63e9]
        - img [ref=f63e13] [cursor=pointer]
        - button [ref=f63e15] [cursor=pointer]:
          - img [ref=f63e16]
        - iframe
  - link [ref=e153] [cursor=pointer]:
    - /url: "#top"
    - generic [ref=e154]: 
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | import { BaseShopPage } from './BaseShopPage';
  3  | 
  4  | export class PaymentPage extends BaseShopPage {
  5  |   readonly nameOnCardInput: Locator;
  6  |   readonly cardNumberInput: Locator;
  7  |   readonly cvcInput: Locator;
  8  |   readonly expiryMonthInput: Locator;
  9  |   readonly expiryYearInput: Locator;
  10 |   readonly payAndConfirmOrderButton: Locator;
  11 | 
  12 |   constructor(page: Page) {
  13 |     super(page);
  14 | 
  15 |     this.nameOnCardInput = page.locator('input[data-qa="name-on-card"]');
  16 |     this.cardNumberInput = page.locator('input[data-qa="card-number"]');
  17 |     this.cvcInput = page.locator('input[data-qa="cvc"]');
  18 |     this.expiryMonthInput = page.locator('input[data-qa="expiry-month"]');
  19 |     this.expiryYearInput = page.locator('input[data-qa="expiry-year"]');
  20 |     this.payAndConfirmOrderButton = page.locator(
  21 |       'button[data-qa="pay-button"]'
  22 |     );
  23 |   }
  24 | 
  25 |   async assertOnPage() {
> 26 |     await expect(this.page).toHaveURL(/payment/);
     |                             ^ Error: expect(page).toHaveURL(expected) failed
  27 |     await expect(this.payAndConfirmOrderButton).toBeVisible();
  28 |   }
  29 | 
  30 |   async fillCardDetails(
  31 |     nameOnCard: string,
  32 |     cardNumber: string,
  33 |     cvc: string,
  34 |     expiryMonth: string,
  35 |     expiryYear: string
  36 |   ) {
  37 |     await this.nameOnCardInput.fill(nameOnCard);
  38 |     await this.cardNumberInput.fill(cardNumber);
  39 |     await this.cvcInput.fill(cvc);
  40 |     await this.expiryMonthInput.fill(expiryMonth);
  41 |     await this.expiryYearInput.fill(expiryYear);
  42 |   }
  43 | 
  44 |   async payAndConfirmOrder() {
  45 |     await this.payAndConfirmOrderButton.click();
  46 |   }
  47 | }
```