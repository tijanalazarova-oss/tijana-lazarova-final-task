# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-004 — Cart: remove product updates cart total
- Location: tests/finalTask.spec.ts:154:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 20000ms exceeded.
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
        - textbox "Name" [ref=e53]: User1783350848143
        - textbox "Email Address" [ref=e54]: user_1783350848143@test.com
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
      - link "Free test cases" [ref=e80] [cursor=pointer]:
        - generic "Free test cases" [ref=e81]
        - img [ref=e83]
      - link "Web automation services" [ref=e85] [cursor=pointer]:
        - generic "Web automation services" [ref=e86]
        - img [ref=e88]
      - link "Software testing services" [ref=e90] [cursor=pointer]:
        - generic "Software testing services" [ref=e91]
        - img [ref=e93]
  - generic [ref=e95]:
    - generic [ref=e96] [cursor=pointer]:
      - img [ref=e98]
      - link "Go to shopping options for API testing courses" [ref=e100]: API testing courses
    - button "Close shopping anchor" [ref=e101]
```

# Test source

```ts
  1   | import { test as base, expect, Page, request } from '@playwright/test';
  2   | 
  3   | import { generateUser } from '../utils/generateUser';
  4   | import { ShopUser } from '../types/ShopUser';
  5   | 
  6   | import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
  7   | import { SignupLoginPage } from '../pages/automationExercise/SignupLoginPage';
  8   | import { AccountCreationPage } from '../pages/automationExercise/AccountCreationPage';
  9   | 
  10  | import { ShopApiClient } from '../utils/shopApiClient';
  11  | 
  12  | type AuthFixture = {
  13  |   authenticatedShopPage: Page;
  14  |   user: ShopUser;
  15  |   shopApiClient: ShopApiClient;
  16  | };
  17  | 
  18  | export const test = base.extend<AuthFixture>({
  19  |   user: async ({}, use) => {
  20  |     await use(generateUser());
  21  |   },
  22  | 
  23  |   shopApiClient: async ({ request }, use) => {
  24  |     const client = new ShopApiClient(request);
  25  |     await use(client);
  26  |   },
  27  | 
  28  |   authenticatedShopPage: async ({ page, user }, use) => {
  29  |     const homePage = new ShopHomePage(page);
  30  |     const signupLoginPage = new SignupLoginPage(page);
  31  |     const accountCreationPage = new AccountCreationPage(page);
  32  | 
  33  |     // Home
  34  |     await homePage.goto('/');
  35  |     await homePage.openSignupLogin();
  36  | 
  37  |     // Signup
  38  |     await signupLoginPage.nameInput.waitFor({
  39  |       state: 'visible',
  40  |       timeout: 15000,
  41  |     });
  42  | 
  43  |     await signupLoginPage.signup(user.name, user.email);
  44  | 
  45  |     // Wait until account creation form is ready
> 46  |     await accountCreationPage.password.waitFor({
      |                                        ^ TimeoutError: locator.waitFor: Timeout 20000ms exceeded.
  47  |       state: 'visible',
  48  |       timeout: 20000,
  49  |     });
  50  | 
  51  |     // Fill registration form
  52  |     await accountCreationPage.fillAccount({
  53  |       password: user.password,
  54  |       firstName: user.firstName,
  55  |       lastName: user.lastName,
  56  |       address: user.address,
  57  |       country: user.country,
  58  |       state: user.state,
  59  |       city: user.city,
  60  |       zip: user.zip,
  61  |       mobile: user.mobile,
  62  |     });
  63  | 
  64  |     // Create account
  65  |     await accountCreationPage.submit();
  66  | 
  67  |     // Wait for Account Created page
  68  |     await expect(page).toHaveURL(/account_created/, {
  69  |       timeout: 20000,
  70  |     });
  71  | 
  72  |     // Continue
  73  |     const continueButton = page.locator(
  74  |       '[data-qa="continue-button"]'
  75  |     );
  76  | 
  77  |     await expect(continueButton).toBeVisible({
  78  |       timeout: 20000,
  79  |     });
  80  | 
  81  |     await continueButton.click();
  82  | 
  83  |     // Wait until home page is loaded
  84  |     await expect(page).toHaveURL(/automationexercise\.com\/?$/, {
  85  |       timeout: 20000,
  86  |     });
  87  | 
  88  |     // Wait until login banner appears
  89  |     await expect(page.locator('body')).toContainText(
  90  |       'Logged in as',
  91  |       {
  92  |         timeout: 20000,
  93  |       }
  94  |     );
  95  | 
  96  |     // Give authenticated page to test
  97  |     await use(page);
  98  | 
  99  |     // Cleanup
  100 |     try {
  101 |       const apiContext = await request.newContext({
  102 |         baseURL: 'https://automationexercise.com',
  103 |       });
  104 | 
  105 |       const apiClient = new ShopApiClient(apiContext);
  106 | 
  107 |       await apiClient.deleteAccount(
  108 |         user.email,
  109 |         user.password
  110 |       );
  111 | 
  112 |       await apiContext.dispose();
  113 |     } catch (err) {
  114 |       console.warn('Cleanup failed:', err);
  115 |     }
  116 |   },
  117 | });
  118 | 
  119 | export { expect } from '@playwright/test';
```