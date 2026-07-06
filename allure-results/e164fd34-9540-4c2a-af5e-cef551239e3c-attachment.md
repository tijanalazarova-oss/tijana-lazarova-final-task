# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-010 — Auth: redirect logged-in user
- Location: tests/finalTask.spec.ts:348:5

# Error details

```
TimeoutError: page.waitForURL: Timeout 15000ms exceeded.
=========================== logs ===========================
waiting for navigation to "/" until "load"
============================================================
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
    - insertion [ref=e63]:
      - generic [ref=e66]:
        - heading "These are topics related to the article that might interest you" [level=2] [ref=e68]: Discover more
        - link "Contact us support" [ref=e69] [cursor=pointer]:
          - generic "Contact us support" [ref=e70]
          - img [ref=e72]
        - link "E commerce solutions" [ref=e74] [cursor=pointer]:
          - generic "E commerce solutions" [ref=e75]
          - img [ref=e77]
        - link "Programming" [ref=e79] [cursor=pointer]:
          - generic "Programming" [ref=e80]
          - img [ref=e82]
  - text: 
  - generic [ref=e84]:
    - generic [ref=e85] [cursor=pointer]:
      - img [ref=e87]
      - link "Go to shopping options for Contact us support" [ref=e89]: Contact us support
    - button "Close shopping anchor" [ref=e90]
```

# Test source

```ts
  261 | 
  262 |   // 2. products array validation
  263 |   expect(Array.isArray(data.products)).toBeTruthy();
  264 |   expect(data.products.length).toBeGreaterThan(0);
  265 | 
  266 |   const products = data.products;
  267 | 
  268 |   // 3. relaxed keyword validation (REALISTIC for this API)
  269 |   let matchCount = 0;
  270 | 
  271 |   for (const product of products) {
  272 |     expect(product.name).toBeDefined();
  273 |     expect(product.name).not.toBe('');
  274 | 
  275 |     const name = product.name.toLowerCase();
  276 | 
  277 |     if (name.includes(keyword.toLowerCase())) {
  278 |       matchCount++;
  279 |     }
  280 |   }
  281 | 
  282 |   // 4. meaningful assertion (API is inconsistent)
  283 |   expect(matchCount).toBeGreaterThan(0);
  284 | });
  285 | 
  286 | test('TC-SHOP-008 — API: POST /api/searchProduct with missing parameter returns 400', async ({ request }) => {
  287 |   await epic('API');
  288 | await feature('Products API');
  289 | await story('Missing parameter');
  290 | await severity(Severity.MINOR);
  291 |   const response = await request.post(
  292 |     'https://automationexercise.com/api/searchProduct',
  293 |     {
  294 |       form: {} // ❌ empty body (missing required parameter)
  295 |     }
  296 |   );
  297 | 
  298 |   expect(response.status()).toBe(200); // ⚠️ IMPORTANT: this API STILL returns 200 HTTP even on errors
  299 | 
  300 |   const body = await response.json();
  301 | 
  302 |   const data = typeof body === 'string' ? JSON.parse(body) : body;
  303 | 
  304 |   // 1. API-level error code (real validation)
  305 |   expect(data.responseCode).toBe(400);
  306 | 
  307 |   // 2. message validation
  308 |   expect(data.message).toBeDefined();
  309 |   expect(typeof data.message).toBe('string');
  310 |   expect(data.message.length).toBeGreaterThan(0);
  311 | 
  312 |   // Optional stronger check (if message format is stable)
  313 |   expect(data.message.toLowerCase()).toContain('search');
  314 | });
  315 | test('TC-SHOP-009 — Subscription: subscribing from footer shows success message', async ({
  316 |   page,
  317 | }) => {
  318 |   await epic('Marketing');
  319 | await feature('Newsletter');
  320 | await story('Footer subscription');
  321 | await severity(Severity.MINOR);
  322 | 
  323 |   // 1. Go to home page
  324 |   await page.goto('https://automationexercise.com');
  325 | 
  326 |   // 2. Scroll to footer subscription section
  327 |   const subscriptionText = page.getByText('Subscription');
  328 |   await subscriptionText.scrollIntoViewIfNeeded();
  329 | 
  330 |   // 3. Fill email
  331 |   const email = `test_${Date.now()}@mail.com`;
  332 | 
  333 |   const input = page.locator('#susbscribe_email'); // ⚠️ site typo is intentional
  334 |   await expect(input).toBeVisible();
  335 | 
  336 |   await input.fill(email);
  337 | 
  338 |   // 4. Click subscribe button
  339 |   const button = page.locator('#subscribe');
  340 |   await button.click();
  341 | 
  342 |   // 5. Verify success message
  343 |   const successMessage = page.locator('#success-subscribe');
  344 | 
  345 |   await expect(successMessage).toBeVisible();
  346 |   await expect(successMessage).toContainText('You have been successfully subscribed!');
  347 | });
  348 | test('TC-SHOP-010 — Auth: redirect logged-in user', async ({ authenticatedShopPage, user }) => {
  349 |   await epic('Auth');
  350 |   await feature('Session');
  351 |   await story('Redirect logged-in user');
  352 |   await severity(Severity.MINOR);
  353 | 
  354 |   const page = authenticatedShopPage;
  355 | 
  356 |   const homePage = new ShopHomePage(page);
  357 | 
  358 |   // -------------------------
  359 |   // Redirect after login
  360 |   // -------------------------
> 361 |   await page.waitForURL('/', { timeout: 15000 });
      |              ^ TimeoutError: page.waitForURL: Timeout 15000ms exceeded.
  362 | 
  363 |   // UI confirmation (logged-in state)
  364 |   await expect(homePage.loggedInBanner).toBeVisible();
  365 | 
  366 |   // -------------------------
  367 |   // Footer subscription (bonus but required pattern)
  368 |   // -------------------------
  369 |   await page.locator('input#susbscribe_email').fill('test@test.com');
  370 |   await page.locator('#subscribe').click();
  371 | 
  372 |   await expect(
  373 |     page.getByText(/you have been successfully subscribed/i)
  374 |   ).toBeVisible();
  375 | });
  376 | 
```