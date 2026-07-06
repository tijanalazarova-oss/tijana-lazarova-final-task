# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:26:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "authenticatedShopPage".
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#password')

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
          - link " Signup / Login" [ref=e23] [cursor=pointer]:
            - /url: /login
            - generic [ref=e24]: 
            - text: Signup / Login
        - listitem [ref=e25]:
          - link " Test Cases" [ref=e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e27]: 
            - text: Test Cases
        - listitem [ref=e28]:
          - link " API Testing" [ref=e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e30]: 
            - text: API Testing
        - listitem [ref=e31]:
          - link " Video Tutorials" [ref=e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e33]: 
            - text: Video Tutorials
        - listitem [ref=e34]:
          - link " Contact us" [ref=e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e36]: 
            - text: Contact us
  - generic [ref=e39]:
    - generic [ref=e41]:
      - heading "Login to your account" [level=2] [ref=e42]
      - generic [ref=e43]:
        - textbox "Email Address" [ref=e44]
        - textbox "Password" [ref=e45]
        - button "Login" [ref=e46] [cursor=pointer]
    - heading "OR" [level=2] [ref=e48]
    - generic [ref=e50]:
      - heading "New User Signup!" [level=2] [ref=e51]
      - generic [ref=e52]:
        - textbox "Name" [ref=e53]: User1783278618216
        - textbox "Email Address" [ref=e54]: user_1783278618216@test.com
        - paragraph [ref=e55]: Email Address already exist!
        - button "Signup" [ref=e56] [cursor=pointer]
  - contentinfo [ref=e57]:
    - generic [ref=e62]:
      - heading "Subscription" [level=2] [ref=e63]
      - generic [ref=e64]:
        - textbox "Your email address" [ref=e65]
        - button "" [ref=e66] [cursor=pointer]:
          - generic [ref=e67]: 
        - paragraph [ref=e68]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e72]: Copyright © 2021 All rights reserved
  - text: 
  - insertion [ref=e74]:
    - generic [ref=e77]:
      - heading "These are topics related to the article that might interest you" [level=2] [ref=e79]: Discover more
      - link "Language Resources" [ref=e80] [cursor=pointer]:
        - generic "Language Resources" [ref=e81]
        - img [ref=e83]
      - link "TV & Video Equipment" [ref=e85] [cursor=pointer]:
        - generic "TV & Video Equipment" [ref=e86]
        - img [ref=e88]
      - link "Automation exercise platform" [ref=e90] [cursor=pointer]:
        - generic "Automation exercise platform" [ref=e91]
        - img [ref=e93]
  - generic [ref=e95]:
    - generic [ref=e96] [cursor=pointer]:
      - img [ref=e98]
      - link "Go to shopping options for Test automation tools" [ref=e100]: Test automation tools
    - button "Close shopping anchor" [ref=e101]
```

# Test source

```ts
  1  | import { BaseShopPage } from './BaseShopPage';
  2  | import { Locator, Page } from '@playwright/test';
  3  | 
  4  | export class AccountCreationPage extends BaseShopPage {
  5  |   readonly password: Locator;
  6  |   readonly firstName: Locator;
  7  |   readonly lastName: Locator;
  8  |   readonly address: Locator;
  9  |   readonly country: Locator;
  10 |   readonly state: Locator;
  11 |   readonly city: Locator;
  12 |   readonly zip: Locator;
  13 |   readonly mobile: Locator;
  14 |   readonly createAccountButton: Locator;
  15 | 
  16 |   constructor(page: Page) {
  17 |     super(page);
  18 | 
  19 |     this.password = page.locator('#password');
  20 |     this.firstName = page.locator('#first_name');
  21 |     this.lastName = page.locator('#last_name');
  22 |     this.address = page.locator('#address1');
  23 |     this.country = page.locator('#country');
  24 |     this.state = page.locator('#state');
  25 |     this.city = page.locator('#city');
  26 |     this.zip = page.locator('#zipcode');
  27 |     this.mobile = page.locator('#mobile_number');
  28 |     this.createAccountButton = page.locator('button[data-qa="create-account"]');
  29 |   }
  30 | 
  31 |   async fillAccount(user: {
  32 |     password: string;
  33 |     firstName: string;
  34 |     lastName: string;
  35 |     address: string;
  36 |     country: string;
  37 |     state: string;
  38 |     city: string;
  39 |     zip: string;
  40 |     mobile: string;
  41 |   }) {
> 42 |     await this.password.fill(user.password);
     |                         ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  43 |     await this.firstName.fill(user.firstName);
  44 |     await this.lastName.fill(user.lastName);
  45 |     await this.address.fill(user.address);
  46 |     await this.country.selectOption(user.country);
  47 |     await this.state.fill(user.state);
  48 |     await this.city.fill(user.city);
  49 |     await this.zip.fill(user.zip);
  50 |     await this.mobile.fill(user.mobile);
  51 |   }
  52 | 
  53 |   async submit() {
  54 |     await this.createAccountButton.click();
  55 |   }
  56 | }
```