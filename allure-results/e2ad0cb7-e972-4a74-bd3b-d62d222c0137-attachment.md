# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-003 — Cart: add multiple products
- Location: tests/finalTask.spec.ts:132:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "authenticatedShopPage".
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('button[data-qa="create-account"]')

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
  - generic [ref=e40]:
    - heading "Account Created!" [level=2] [ref=e41]
    - paragraph [ref=e42]: Congratulations! Your new account has been successfully created!
    - paragraph [ref=e43]: You can now take advantage of member privileges to enhance your online shopping experience with us.
    - link "Continue" [ref=e45] [cursor=pointer]:
      - /url: /
  - contentinfo [ref=e46]:
    - generic [ref=e51]:
      - heading "Subscription" [level=2] [ref=e52]
      - generic [ref=e53]:
        - textbox "Your email address" [ref=e54]
        - button "" [ref=e55] [cursor=pointer]:
          - generic [ref=e56]: 
        - paragraph [ref=e57]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e61]: Copyright © 2021 All rights reserved
  - text: 
  - insertion [ref=e63]:
    - generic [ref=e66]:
      - heading "These are topics related to the article that might interest you" [level=2] [ref=e68]: Discover more
      - link "Software" [ref=e69] [cursor=pointer]:
        - generic "Software" [ref=e70]
        - img [ref=e72]
      - link "Online shopping platform" [ref=e74] [cursor=pointer]:
        - generic "Online shopping platform" [ref=e75]
        - img [ref=e77]
      - link "Software testing courses" [ref=e79] [cursor=pointer]:
        - generic "Software testing courses" [ref=e80]
        - img [ref=e82]
  - generic [ref=e84]:
    - generic [ref=e85] [cursor=pointer]:
      - img [ref=e87]
      - link "Go to shopping options for Development Tools" [ref=e89]: Development Tools
    - button "Close shopping anchor" [ref=e90]
```

# Test source

```ts
  1  | import { BaseShopPage } from './BaseShopPage';
  2  | import { expect, Locator, Page } from '@playwright/test';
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
  42 |     await expect(this.password).toBeVisible({ timeout: 15000 });
  43 | await this.password.fill(user.password);
  44 |     await this.firstName.fill(user.firstName);
  45 |     await this.lastName.fill(user.lastName);
  46 |     await this.address.fill(user.address);
  47 |     await this.country.selectOption(user.country);
  48 |     await this.state.fill(user.state);
  49 |     await this.city.fill(user.city);
  50 |     await this.zip.fill(user.zip);
  51 |     await this.mobile.fill(user.mobile);
  52 |   }
  53 | 
  54 |   async submit() {
> 55 |     await this.createAccountButton.click();
     |                                    ^ Error: locator.click: Test timeout of 30000ms exceeded.
  56 |   }
  57 | }
```