# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:26:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('a:has-text("Logged in as")')
Expected substring: "User1783349658035"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('a:has-text("Logged in as")')

```

```yaml
- banner:
  - link "Automation Exercise website":
    - /url: /
    - img "Automation Exercise website"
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
      - link " Signup / Login":
        - /url: /login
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
- heading "Account Created!" [level=2]
- paragraph: Congratulations! Your new account has been successfully created!
- paragraph: You can now take advantage of member privileges to enhance your online shopping experience with us.
- link "Continue":
  - /url: /
- contentinfo:
  - heading "Subscription" [level=2]
  - textbox "Your email address"
  - button ""
  - paragraph: Get the most recent updates from our site and be updated your self...
  - paragraph: Copyright © 2021 All rights reserved
- insertion:
  - heading "These are topics related to the article that might interest you" [level=2]: Discover more
  - link "Website design services"
  - link "Home page design"
  - link "Online shopping platform"
```

# Test source

```ts
  1  | import { BaseShopPage } from './BaseShopPage';
  2  | import { Locator, Page, expect } from '@playwright/test';
  3  | 
  4  | export class ShopHomePage extends BaseShopPage {
  5  |   readonly signupLoginLink: Locator;
  6  |   readonly productsLink: Locator;
  7  |   readonly loggedInAs: Locator;
  8  |   readonly loggedInBanner: Locator;
  9  | 
  10 |   constructor(page: Page) {
  11 |     super(page);
  12 | 
  13 |     this.signupLoginLink = page.getByRole('link', { name: /signup \/ login/i });
  14 |     this.productsLink = page.getByRole('link', { name: /products/i });
  15 |     this.loggedInAs = page.locator('a:has-text("Logged in as")');
  16 |     this.loggedInBanner = page.getByText(/logged in as/i);
  17 |   }
  18 | 
  19 |   async openSignupLogin() {
  20 |     await this.signupLoginLink.click();
  21 |   }
  22 | 
  23 |   async goToProducts() {
  24 |     await this.productsLink.click();
  25 |   }
  26 | 
  27 |   async assertLoggedIn(username: string) {
> 28 |     await expect(this.loggedInAs).toContainText(username);
     |                                   ^ Error: expect(locator).toContainText(expected) failed
  29 |   }
  30 | }
```