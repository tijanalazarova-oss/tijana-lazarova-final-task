# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:11:5

# Error details

```
TypeError: signupLoginPage.signup is not a function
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
        - textbox "Name" [ref=e53]
        - textbox "Email Address" [ref=e54]
        - button "Signup" [ref=e55] [cursor=pointer]
  - contentinfo [ref=e56]:
    - generic [ref=e61]:
      - heading "Subscription" [level=2] [ref=e62]
      - generic [ref=e63]:
        - textbox "Your email address" [ref=e64]
        - button "" [ref=e65] [cursor=pointer]:
          - generic [ref=e66]: 
        - paragraph [ref=e67]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e71]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  1  | import { test as base, Page, APIRequestContext, request } from '@playwright/test';
  2  | 
  3  | import { generateUser } from '../utils/generateUser';
  4  | import { ShopUser } from '../types/ShopUser';
  5  | 
  6  | import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
  7  | import { SignupLoginPage } from '../pages/automationExercise/SignupLoginPage';
  8  | import { AccountCreationPage } from '../pages/automationExercise/AccountCreationPage';
  9  | 
  10 | import { ShopApiClient } from '../utils/shopApiClient';
  11 | 
  12 | type AuthFixture = {
  13 |   authenticatedShopPage: Page;
  14 |   user: ShopUser;
  15 | };
  16 | 
  17 | export const test = base.extend<AuthFixture>({
  18 |   user: async ({}, use) => {
  19 |     const user = generateUser();
  20 |     await use(user);
  21 |   },
  22 | 
  23 |   authenticatedShopPage: async ({ page, user }, use) => {
  24 |     const homePage = new ShopHomePage(page);
  25 |     const signupLoginPage = new SignupLoginPage(page);
  26 |     const accountCreationPage = new AccountCreationPage(page);
  27 | 
  28 |     // 1. Go to home
  29 |     await homePage.goto('/');
  30 | 
  31 |     // 2. Go to Signup/Login
  32 |     await homePage.openSignupLogin();
  33 | 
  34 |     // 3. Signup step
> 35 |     await signupLoginPage.signup(user.name, user.email);
     |                           ^ TypeError: signupLoginPage.signup is not a function
  36 | 
  37 |     // 4. Fill account creation form
  38 |     await accountCreationPage.fillAccount({
  39 |       password: user.password,
  40 |       firstName: user.firstName,
  41 |       lastName: user.lastName,
  42 |       address: user.address,
  43 |       country: user.country,
  44 |       state: user.state,
  45 |       city: user.city,
  46 |       zip: user.zip,
  47 |       mobile: user.mobile,
  48 |     });
  49 | 
  50 |     await accountCreationPage.submit();
  51 | 
  52 |     // 5. Continue after account creation
  53 |     await page.getByText('Continue').click();
  54 | 
  55 |     await use(page);
  56 | 
  57 |     // =========================
  58 |     // CLEANUP (API DELETE)
  59 |     // =========================
  60 |     try {
  61 |       const apiContext: APIRequestContext = await request.newContext({
  62 |         baseURL: 'https://automationexercise.com',
  63 |       });
  64 | 
  65 |       const apiClient = new ShopApiClient(apiContext);
  66 | 
  67 |       await apiClient.deleteAccount(user.email, user.password);
  68 | 
  69 |       await apiContext.dispose();
  70 |     } catch (err) {
  71 |       console.warn('Cleanup failed:', err);
  72 |     }
  73 |   },
  74 | });
  75 | 
  76 | export { expect } from '@playwright/test';
```