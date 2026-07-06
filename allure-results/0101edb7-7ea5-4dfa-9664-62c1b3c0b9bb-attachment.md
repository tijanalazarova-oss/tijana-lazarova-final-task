# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-005 — Product detail page shows correct data
- Location: tests/finalTask.spec.ts:203:5

# Error details

```
TypeError: productDetailPage.verifyProductInfo is not a function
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
            - text: Logged in as User1783278622145
  - generic [ref=e45]:
    - generic [ref=e47]:
      - heading "Category" [level=2] [ref=e48]
      - generic [ref=e49]:
        - heading " Women" [level=4] [ref=e52]:
          - link " Women" [ref=e53] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e55]: 
            - text: Women
        - heading " Men" [level=4] [ref=e58]:
          - link " Men" [ref=e59] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e61]: 
            - text: Men
        - heading " Kids" [level=4] [ref=e64]:
          - link " Kids" [ref=e65] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e67]: 
            - text: Kids
      - generic [ref=e68]:
        - heading "Brands" [level=2] [ref=e69]
        - list [ref=e71]:
          - listitem [ref=e72]:
            - link "(6) Polo" [ref=e73] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e74]: (6)
              - text: Polo
          - listitem [ref=e75]:
            - link "(5) H&M" [ref=e76] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e77]: (5)
              - text: H&M
          - listitem [ref=e78]:
            - link "(5) Madame" [ref=e79] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e80]: (5)
              - text: Madame
          - listitem [ref=e81]:
            - link "(3) Mast & Harbour" [ref=e82] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e83]: (3)
              - text: Mast & Harbour
          - listitem [ref=e84]:
            - link "(4) Babyhug" [ref=e85] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e86]: (4)
              - text: Babyhug
          - listitem [ref=e87]:
            - link "(3) Allen Solly Junior" [ref=e88] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e89]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e90]:
            - link "(3) Kookie Kids" [ref=e91] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e92]: (3)
              - text: Kookie Kids
          - listitem [ref=e93]:
            - link "(5) Biba" [ref=e94] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e95]: (5)
              - text: Biba
    - generic [ref=e96]:
      - generic [ref=e97]:
        - img "ecommerce website products" [ref=e100]
        - generic [ref=e102]:
          - img "ecommerce website products"
          - heading "Blue Top" [level=2] [ref=e103]
          - paragraph [ref=e104]: "Category: Women > Tops"
          - img "ecommerce website products"
          - generic [ref=e105]:
            - generic [ref=e106]: Rs. 500
            - generic [ref=e107]: "Quantity:"
            - spinbutton [ref=e108]: "1"
            - button " Add to cart" [ref=e109] [cursor=pointer]:
              - generic [ref=e110]: 
              - text: Add to cart
          - paragraph [ref=e111]: "Availability: In Stock"
          - paragraph [ref=e112]: "Condition: New"
          - paragraph [ref=e113]: "Brand: Polo"
      - generic [ref=e114]:
        - list [ref=e116]:
          - listitem [ref=e117]:
            - link "Write Your Review" [ref=e118]:
              - /url: "#reviews"
        - generic [ref=e120]:
          - generic [ref=e121]:
            - textbox "Your Name" [ref=e122]
            - textbox "Email Address" [ref=e123]
          - textbox "Add Review Here!" [ref=e124]
          - button "Submit" [ref=e125] [cursor=pointer]
  - contentinfo [ref=e126]:
    - generic [ref=e131]:
      - heading "Subscription" [level=2] [ref=e132]
      - generic [ref=e133]:
        - textbox "Your email address" [ref=e134]
        - button "" [ref=e135] [cursor=pointer]:
          - generic [ref=e136]: 
        - paragraph [ref=e137]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e141]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  121 |     
  122 | 
  123 |     const productsPage = new ProductsPage(page);
  124 | 
  125 |     await productsPage.goto('/products');
  126 | 
  127 |     await productsPage.searchProduct('dress');
  128 | 
  129 |     await productsPage.assertSearchResults('dress');
  130 |   }
  131 | );
  132 | test('TC-SHOP-003 — Cart: add multiple products', async ({ authenticatedShopPage }) => {
  133 |   const page = authenticatedShopPage;
  134 | 
  135 |   const homePage = new ShopHomePage(page);
  136 |   const productsPage = new ProductsPage(page);
  137 |   const cartPage = new CartPage(page);
  138 | 
  139 |   await page.goto('/products');
  140 | 
  141 |   // ✅ REAL STABILITY POINT (instead of API wait)
  142 |   await expect(page.locator('.features_items')).toBeVisible({ timeout: 15000 });
  143 | 
  144 |   await productsPage.hoverFirstProduct();
  145 |   await productsPage.addFirstProductToCart();
  146 | 
  147 |   await productsPage.waitForModal();
  148 |   await expect(productsPage.modalLocator).toBeVisible();
  149 | 
  150 |   await productsPage.goToCartFromModal();
  151 | 
  152 |   await cartPage.assertOnPage();
  153 | });
  154 | test('TC-SHOP-004 — Cart: remove product updates cart total', async ({ authenticatedShopPage }) => {
  155 |   await epic('Shopping');
  156 |   await feature('Cart');
  157 |   await story('Remove product');
  158 |   await severity(Severity.NORMAL);
  159 | 
  160 |   const page = authenticatedShopPage;
  161 | 
  162 |   const productsPage = new ProductsPage(page);
  163 |   const cartPage = new CartPage(page);
  164 | 
  165 |   // -------------------------
  166 |   // 1. Go to products
  167 |   // -------------------------
  168 |   await page.goto('/products');
  169 | 
  170 |   await expect(page.locator('.features_items')).toBeVisible({ timeout: 15000 });
  171 | 
  172 |   // -------------------------
  173 |   // 2. Add product
  174 |   // -------------------------
  175 |   await productsPage.hoverFirstProduct();
  176 |   await productsPage.addFirstProductToCart();
  177 | 
  178 |   await productsPage.waitForModal();
  179 |   await expect(productsPage.modalLocator).toBeVisible();
  180 | 
  181 |   await productsPage.goToCartFromModal();
  182 | 
  183 |   await cartPage.assertOnPage();
  184 | 
  185 |   // -------------------------
  186 |   // 3. Capture state BEFORE removal
  187 |   // -------------------------
  188 |   const initialCount = await cartPage.getCartItemCount();
  189 | 
  190 |   // -------------------------
  191 |   // 4. Remove product
  192 |   // -------------------------
  193 |   await cartPage.removeFirstItem();
  194 | 
  195 |   // -------------------------
  196 |   // 5. ASSERT STATE CHANGE (CORRECT STRATEGY)
  197 |   // -------------------------
  198 |   await expect.poll(async () => {
  199 |     return await cartPage.getCartItemCount();
  200 |   }).toBeLessThan(initialCount);
  201 | });
  202 | 
  203 | test('TC-SHOP-005 — Product detail page shows correct data', async ({
  204 |   authenticatedShopPage,
  205 | }) => {
  206 |   await epic('Shopping');
  207 | await feature('Product Detail');
  208 | await story('View product info');
  209 | await severity(Severity.MINOR);
  210 |   const page = authenticatedShopPage;
  211 | 
  212 |   const homePage = new ShopHomePage(page);
  213 |   const productsPage = new ProductsPage(page);
  214 |   const productDetailPage = new ProductDetailPage(page);
  215 | 
  216 |   await homePage.goToProducts();
  217 | 
  218 |   await productsPage.openFirstProduct();
  219 | 
  220 |   await productDetailPage.assertOnPage();
> 221 |   await productDetailPage.verifyProductInfo();
      |                           ^ TypeError: productDetailPage.verifyProductInfo is not a function
  222 | });
  223 | 
  224 | 
  225 | test('TC-SHOP-006 — API: GET products list', async ({ shopApiClient }) => {
  226 | 
  227 |   await epic('API');
  228 |   await feature('Products API');
  229 |   await story('List all products');
  230 |   await severity(Severity.CRITICAL);
  231 | 
  232 |   const response = await shopApiClient.getProducts();
  233 | 
  234 |   expect(response.responseCode).toBe(200);
  235 |   expect(response.products.length).toBeGreaterThan(0);
  236 | });
  237 | test('TC-SHOP-007 — API: POST /api/searchProduct returns matching results', async ({ request }) => {
  238 |   await epic('API');
  239 | await feature('Products API');
  240 | await story('Search products');
  241 | await severity(Severity.NORMAL);
  242 |   const keyword = 'top';
  243 | 
  244 |   const response = await request.post(
  245 |     'https://automationexercise.com/api/searchProduct',
  246 |     {
  247 |       form: {
  248 |         search_product: keyword,
  249 |       },
  250 |     }
  251 |   );
  252 | 
  253 |   expect(response.status()).toBe(200);
  254 | 
  255 |   const body = await response.json();
  256 | 
  257 |   const data = typeof body === 'string' ? JSON.parse(body) : body;
  258 | 
  259 |   // 1. API response code check
  260 |   expect(data.responseCode).toBe(200);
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
```