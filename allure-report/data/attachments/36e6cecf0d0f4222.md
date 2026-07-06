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

Locator: locator('input[name="name_on_card"]')
Expected: visible
Timeout: 20000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 20000ms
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
            - text: Logged in as User1783171426208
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
  - contentinfo [ref=e111]:
    - generic [ref=e116]:
      - heading [level=2] [ref=e117]: Subscription
      - generic [ref=e118]:
        - textbox [ref=e119]:
          - /placeholder: Your email address
        - button [ref=e120] [cursor=pointer]:
          - generic [ref=e121]: 
        - paragraph [ref=e122]: Get the most recent updates from our site and be updated your self...
    - generic [ref=e123]:
      - insertion [ref=e125]:
        - generic [ref=e128]:
          - heading [level=2] [ref=e130]: Discover more
          - link [ref=e131] [cursor=pointer]:
            - generic [ref=e132]: Security testing services
            - img [ref=e134]
          - link [ref=e136] [cursor=pointer]:
            - generic [ref=e137]: Website automation services
            - img [ref=e139]
          - link [ref=e141] [cursor=pointer]:
            - generic [ref=e142]: API test automation
            - img [ref=e144]
      - paragraph [ref=e148]: Copyright © 2021 All rights reserved
  - insertion [ref=e149]:
    - iframe [ref=e152]:
      - generic [active] [ref=f70e1]:
        - link [ref=f70e8] [cursor=pointer]:
          - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=CTb4faglJapTcOP7UxdwPseKyuQLf6vqRiAH546G78hXa2R4QASD9tJ6VAWCoBqAB4ouD3ALIAQKoAwHIA8kEqgT7AU_QiFEqyqTQD4Y9L3Kcr4qdoxddv4dbccchNqpCkE1qj1ysEUoGPzaeQk_QP4lubkIVoxTpQ1B5V0STlGYKGfSdG85aEMkgRGHhyVHalHoW6p2XEfJEWm_U3zCW7VJHdGfPYD3nG2ljxEdz4TpCEW1a3pa5lrEx_C2inEyxVLcp6mPSINZnGk8lps59cRgu1eN5GQk8PQPSyn1PSdkpbA7zYq98OFV0EdNCyNv0V3mDhdp1sASGCPsjRMmfp8meA0HHt48JIkS1-DAonYP_Sb4RR36_o3rtiAlzmOuNs-_UzF4I0hA6FxxbnYGBNV6mJQ56AYZUnGLi2YUswASB3_-d5gWIBf-Eke5YoAYCgAeG9PyjAagHp8yxAqgH4tixAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHAdIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYtqDOn4-5lQNgAbEJyENJ1Zq3V22ACgGYCwHICwGiDCsqCgoIjt-xApXisQJiAgoAahEKD2J1ZGkuc2lndXJuYS5ta3gBiAEBkAEBqg0CTUvIDQHqDRMI-8LPn4-5lQMVfmqRBR0xsSwn8A0CiA4J2BMD0BUBmBYByhYCCgD4FgGAFwGyFwQYAVAGuhcCOAGyGAkSAuhZGAIiAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMIlLnPn4-5lQMVfmqRBR0xsSwnEAEYASAAEgL4IfD_BwE&num=1&cid=CAQS9QEAEQoqgez4RwZPs7MpnC1qWu7Ot3RA7x6BuOUNFuMfPfR2na_w9dAjWPBk6QmzviNhdj03Stj50krOjHkmJnW1VVKAOLUXzPvrZzUSfZo0nkzMA5s7L3iw9zclu2RU5pATaIl6AX0zN0zI2kjFyOfBk_homcndb0lgJxixtg68rfa2vjOXiWa1m6crJbbSg7eCl1C35cQI98YJjNyrWnN-Ra1is5cAl_52MyN1SW3eYIWxmnedFgv0vbbllskFzpoJ4-zGMq2Z4l9Mowe1bcaOEVyk7DUPy4Ce8V8u19GR_ASNXbsHAeKJpw_SHGgSyVT-1iUZIRgB&sig=AOD64_0NRV1DKcaxDUigxdk9PZxvJBzHbA&client=ca-pub-1677597403311019&rf=1&nb=9&adurl=https://www.instagram.com/vivasokovi/%3Fgad_source%3D5%26gad_campaignid%3D23853286015%26gclid%3DEAIaIQobChMIlLnPn4-5lQMVfmqRBR0xsSwnEAEYASAAEgL4IfD_BwE
          - img [ref=f70e9]
        - img [ref=f70e13] [cursor=pointer]
        - button [ref=f70e15] [cursor=pointer]:
          - img [ref=f70e16]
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
  39 |   // 🔥 wait for REAL stable UI instead of function polling
  40 |   const paymentInput = this.page.locator('input[name="name_on_card"]');
  41 | 
> 42 |   await expect(paymentInput).toBeVisible({ timeout: 20000 });
     |                              ^ Error: expect(locator).toBeVisible() failed
  43 | }
  44 |   async addComment(comment: string) {
  45 |     await this.orderCommentBox.fill(comment);
  46 |   }
  47 | }
```