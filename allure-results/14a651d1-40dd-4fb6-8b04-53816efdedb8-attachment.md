# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-004 — Cart: remove product updates cart total
- Location: tests/finalTask.spec.ts:148:5

# Error details

```
Error: expect(received).not.toBe(expected) // Object.is equality

Expected: not "Rs. 500"

Call Log:
- Timeout 5000ms exceeded while waiting on the predicate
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
          - link " Logout" [ref=e23] [cursor=pointer]:
            - /url: /logout
            - generic [ref=e24]: 
            - text: Logout
        - listitem [ref=e25]:
          - link " Delete Account" [ref=e26] [cursor=pointer]:
            - /url: /delete_account
            - generic [ref=e27]: 
            - text: Delete Account
        - listitem [ref=e28]:
          - link " Test Cases" [ref=e29] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e30]: 
            - text: Test Cases
        - listitem [ref=e31]:
          - link " API Testing" [ref=e32] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e33]: 
            - text: API Testing
        - listitem [ref=e34]:
          - link " Video Tutorials" [ref=e35] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e36]: 
            - text: Video Tutorials
        - listitem [ref=e37]:
          - link " Contact us" [ref=e38] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e39]: 
            - text: Contact us
        - listitem [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]: 
            - text: Logged in as User1783275295671
  - generic [ref=e44]:
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link "Home" [ref=e48] [cursor=pointer]:
          - /url: /
      - listitem [ref=e49]: Shopping Cart
    - paragraph [ref=e52]:
      - text: Cart is empty! Click
      - link "here" [ref=e53] [cursor=pointer]:
        - /url: /products
      - text: to buy products.
  - contentinfo [ref=e54]:
    - generic [ref=e59]:
      - heading "Subscription" [level=2] [ref=e60]
      - generic [ref=e61]:
        - textbox "Your email address" [ref=e62]
        - button "" [ref=e63] [cursor=pointer]:
          - generic [ref=e64]: 
        - paragraph [ref=e65]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e69]: Copyright © 2021 All rights reserved
  - text: 
  - insertion [ref=e71]:
    - generic [ref=e74]:
      - heading "These are topics related to the article that might interest you" [level=2] [ref=e76]: Discover more
      - link "API testing services" [ref=e77] [cursor=pointer]:
        - generic "API testing services" [ref=e78]
        - img [ref=e80]
      - link "Programming" [ref=e82] [cursor=pointer]:
        - generic "Programming" [ref=e83]
        - img [ref=e85]
      - link "Automation practice platform" [ref=e87] [cursor=pointer]:
        - generic "Automation practice platform" [ref=e88]
        - img [ref=e90]
```

# Test source

```ts
  97  |     // 5. CONFIRMATION
  98  |     // -------------------------
  99  |     await confirmationPage.assertOnPage();
  100 |     await confirmationPage.verifyOrderSuccess();
  101 |   }
  102 | );
  103 | test(
  104 |   'TC-SHOP-002 — Search: keyword search returns only matching products',
  105 |   async ({ page }) => {
  106 | 
  107 |     // ✅ Allure metadata
  108 |     await epic('Shopping');
  109 |   await feature('Product Search');
  110 |   await story('Keyword search');
  111 |   await severity(Severity.NORMAL);
  112 | 
  113 |   await label('layer', 'ui');
  114 |   await description('Search products by keyword and validate results');
  115 |     
  116 | 
  117 |     const productsPage = new ProductsPage(page);
  118 | 
  119 |     await productsPage.goto('/products');
  120 | 
  121 |     await productsPage.searchProduct('dress');
  122 | 
  123 |     await productsPage.assertSearchResults('dress');
  124 |   }
  125 | );
  126 | test('TC-SHOP-003 — Cart: add multiple products', async ({ authenticatedShopPage }) => {
  127 |   const page = authenticatedShopPage;
  128 | 
  129 |   const homePage = new ShopHomePage(page);
  130 |   const productsPage = new ProductsPage(page);
  131 |   const cartPage = new CartPage(page);
  132 | 
  133 |   await page.goto('/products');
  134 | 
  135 |   // ✅ REAL STABILITY POINT (instead of API wait)
  136 |   await expect(page.locator('.features_items')).toBeVisible({ timeout: 15000 });
  137 | 
  138 |   await productsPage.hoverFirstProduct();
  139 |   await productsPage.addFirstProductToCart();
  140 | 
  141 |   await productsPage.waitForModal();
  142 |   await expect(productsPage.modalLocator).toBeVisible();
  143 | 
  144 |   await productsPage.goToCartFromModal();
  145 | 
  146 |   await cartPage.assertOnPage();
  147 | });
  148 | test('TC-SHOP-004 — Cart: remove product updates cart total', async ({ authenticatedShopPage }) => {
  149 |   await epic('Shopping');
  150 |   await feature('Cart');
  151 |   await story('Remove product');
  152 |   await severity(Severity.NORMAL);
  153 | 
  154 |   const page = authenticatedShopPage;
  155 | 
  156 |   const productsPage = new ProductsPage(page);
  157 |   const cartPage = new CartPage(page);
  158 | 
  159 |   // -------------------------
  160 |   // 1. Go to products
  161 |   // -------------------------
  162 |   await page.goto('/products');
  163 | 
  164 |   await expect(page.locator('.features_items')).toBeVisible({ timeout: 15000 });
  165 | 
  166 |   // -------------------------
  167 |   // 2. Add product
  168 |   // -------------------------
  169 |   await productsPage.hoverFirstProduct();
  170 |   await productsPage.addFirstProductToCart();
  171 | 
  172 |   await productsPage.waitForModal();
  173 |   await expect(productsPage.modalLocator).toBeVisible();
  174 | 
  175 |   await productsPage.goToCartFromModal();
  176 | 
  177 |   await cartPage.assertOnPage();
  178 | 
  179 |   // -------------------------
  180 |   // 3. Capture initial state
  181 |   // -------------------------
  182 |   const initialTotal = await cartPage.getTotal();
  183 |   const initialCount = await cartPage.getCartItemCount();
  184 | 
  185 |   // -------------------------
  186 |   // 4. Remove product
  187 |   // -------------------------
  188 |   await cartPage.removeFirstItem();
  189 | 
  190 |   // -------------------------
  191 |   // 5. DYNAMIC UPDATE ASSERTION (IMPORTANT)
  192 |   // -------------------------
  193 | 
  194 |   // cart total changes
  195 |   await expect.poll(async () => {
  196 |     return await cartPage.getTotal();
> 197 |   }).not.toBe(initialTotal);
      |          ^ Error: expect(received).not.toBe(expected) // Object.is equality
  198 | 
  199 |   // cart count updates
  200 |   await expect.poll(async () => {
  201 |     return await cartPage.getCartItemCount();
  202 |   }).toBeLessThan(initialCount);
  203 | });
  204 | 
  205 | test('TC-SHOP-005 — Product detail page shows correct data', async ({
  206 |   authenticatedShopPage,
  207 | }) => {
  208 |   await epic('Shopping');
  209 | await feature('Product Detail');
  210 | await story('View product info');
  211 | await severity(Severity.MINOR);
  212 |   const page = authenticatedShopPage;
  213 | 
  214 |   const homePage = new ShopHomePage(page);
  215 |   const productsPage = new ProductsPage(page);
  216 |   const productDetailPage = new ProductDetailPage(page);
  217 | 
  218 |   await homePage.goToProducts();
  219 | 
  220 |   await productsPage.openFirstProduct();
  221 | 
  222 |   await productDetailPage.assertOnPage();
  223 |   await productDetailPage.verifyProductInfo();
  224 | });
  225 | 
  226 | 
  227 | test('TC-SHOP-006 — API: GET products list', async ({ shopApiClient }) => {
  228 | 
  229 |   await epic('API');
  230 |   await feature('Products API');
  231 |   await story('List all products');
  232 |   await severity(Severity.CRITICAL);
  233 | 
  234 |   const response = await shopApiClient.getProducts();
  235 | 
  236 |   expect(response.responseCode).toBe(200);
  237 |   expect(response.products.length).toBeGreaterThan(0);
  238 | });
  239 | test('TC-SHOP-007 — API: POST /api/searchProduct returns matching results', async ({ request }) => {
  240 |   await epic('API');
  241 | await feature('Products API');
  242 | await story('Search products');
  243 | await severity(Severity.NORMAL);
  244 |   const keyword = 'top';
  245 | 
  246 |   const response = await request.post(
  247 |     'https://automationexercise.com/api/searchProduct',
  248 |     {
  249 |       form: {
  250 |         search_product: keyword,
  251 |       },
  252 |     }
  253 |   );
  254 | 
  255 |   expect(response.status()).toBe(200);
  256 | 
  257 |   const body = await response.json();
  258 | 
  259 |   const data = typeof body === 'string' ? JSON.parse(body) : body;
  260 | 
  261 |   // 1. API response code check
  262 |   expect(data.responseCode).toBe(200);
  263 | 
  264 |   // 2. products array validation
  265 |   expect(Array.isArray(data.products)).toBeTruthy();
  266 |   expect(data.products.length).toBeGreaterThan(0);
  267 | 
  268 |   const products = data.products;
  269 | 
  270 |   // 3. relaxed keyword validation (REALISTIC for this API)
  271 |   let matchCount = 0;
  272 | 
  273 |   for (const product of products) {
  274 |     expect(product.name).toBeDefined();
  275 |     expect(product.name).not.toBe('');
  276 | 
  277 |     const name = product.name.toLowerCase();
  278 | 
  279 |     if (name.includes(keyword.toLowerCase())) {
  280 |       matchCount++;
  281 |     }
  282 |   }
  283 | 
  284 |   // 4. meaningful assertion (API is inconsistent)
  285 |   expect(matchCount).toBeGreaterThan(0);
  286 | });
  287 | 
  288 | test('TC-SHOP-008 — API: POST /api/searchProduct with missing parameter returns 400', async ({ request }) => {
  289 |   await epic('API');
  290 | await feature('Products API');
  291 | await story('Missing parameter');
  292 | await severity(Severity.MINOR);
  293 |   const response = await request.post(
  294 |     'https://automationexercise.com/api/searchProduct',
  295 |     {
  296 |       form: {} // ❌ empty body (missing required parameter)
  297 |     }
```