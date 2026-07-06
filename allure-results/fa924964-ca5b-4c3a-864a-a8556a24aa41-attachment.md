# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:26:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('#password') to be visible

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
        - textbox "Name" [ref=e53]: User1783286821620
        - textbox "Email Address" [ref=e54]: user_1783286821620@test.com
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
      - link "Automation consulting" [ref=e80] [cursor=pointer]:
        - generic "Automation consulting" [ref=e81]
        - img [ref=e83]
      - link "Handbags & Purses" [ref=e85] [cursor=pointer]:
        - generic "Handbags & Purses" [ref=e86]
        - img [ref=e88]
      - link "Website design services" [ref=e90] [cursor=pointer]:
        - generic "Website design services" [ref=e91]
        - img [ref=e93]
  - generic [ref=e95]:
    - generic [ref=e96] [cursor=pointer]:
      - img [ref=e98]
      - link "Go to shopping options for TV & Video Equipment" [ref=e100]: TV & Video Equipment
    - button "Close shopping anchor" [ref=e101]
```

# Test source

```ts
  1  | import { test as base, expect, Page, request } from '@playwright/test';
  2  | 
  3  | import { generateUser } from '../utils/generateUser';
  4  | import { ShopUser } from '../types/ShopUser';
  5  | 
  6  | import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
  7  | import { SignupLoginPage } from '../pages/automationExercise/SignupLoginPage';
  8  | import { AccountCreationPage } from '../pages/automationExercise/AccountCreationPage';
  9  | import { ShopApiClient } from '../utils/shopApiClient';
  10 | 
  11 | type AuthFixture = {
  12 |   authenticatedShopPage: Page;
  13 |   user: ShopUser;
  14 |   shopApiClient: ShopApiClient;
  15 | };
  16 | 
  17 | export const test = base.extend<AuthFixture>({
  18 |   user: async ({}, use) => {
  19 |     await use(generateUser());
  20 |   },
  21 |    shopApiClient: async ({ request }, use) => {
  22 |     const client = new ShopApiClient(request);
  23 |     await use(client);
  24 |   },
  25 | 
  26 |   authenticatedShopPage: async ({ page, user }, use) => {
  27 |     const homePage = new ShopHomePage(page);
  28 |     const signupLoginPage = new SignupLoginPage(page);
  29 |     const accountCreationPage = new AccountCreationPage(page);
  30 | 
  31 |     // 1. Go to app
  32 |     await homePage.goto('/');
  33 |     await homePage.openSignupLogin();
  34 | 
  35 |     // 2. Signup
  36 |     await signupLoginPage.signup(user.name, user.email);
  37 | 
  38 |     // 3. WAIT FOR FORM READY (NO URL ASSERTIONS)
> 39 |     await accountCreationPage.password.waitFor({ state: 'visible', timeout: 15000 });
     |                                        ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  40 | 
  41 |     // 4. Fill account
  42 |     await accountCreationPage.fillAccount({
  43 |       password: user.password,
  44 |       firstName: user.firstName,
  45 |       lastName: user.lastName,
  46 |       address: user.address,
  47 |       country: user.country,
  48 |       state: user.state,
  49 |       city: user.city,
  50 |       zip: user.zip,
  51 |       mobile: user.mobile,
  52 |     });
  53 | 
  54 |     // 5. Submit
  55 |     await accountCreationPage.submit();
  56 | 
  57 |     // 6. STABLE END STATE ONLY (NO "account created")
  58 |     await page.waitForLoadState('domcontentloaded');
  59 | 
  60 |     await use(page);
  61 | 
  62 |     // 7. CLEANUP (API safe)
  63 |     try {
  64 |       const apiContext = await request.newContext({
  65 |         baseURL: 'https://automationexercise.com',
  66 |       });
  67 | 
  68 |       const apiClient = new ShopApiClient(apiContext);
  69 |       await apiClient.deleteAccount(user.email, user.password);
  70 | 
  71 |       await apiContext.dispose();
  72 |     } catch (err) {
  73 |       console.warn('Cleanup failed:', err);
  74 |     }
  75 |   },
  76 | });
  77 | 
  78 | export { expect } from '@playwright/test';
```