# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-006 — API: GET products list
- Location: tests/finalTask.spec.ts:243:5

# Error details

```
TypeError: shopApiClient.getProductsList is not a function
```

# Test source

```ts
  150 |     await productsPage.waitForModal();
  151 | 
  152 |     await page.getByRole('button', { name: /continue shopping/i }).click();
  153 | 
  154 |     // 3. Add SECOND product
  155 |     const secondProduct = page.locator('.product-image-wrapper').nth(1);
  156 |     await secondProduct.hover();
  157 | 
  158 |     const secondAddBtn = secondProduct.locator('a.add-to-cart').first();
  159 |     await secondAddBtn.click();
  160 | 
  161 |     await productsPage.waitForModal();
  162 | 
  163 |     // 4. View cart
  164 |     await productsPage.goToCartFromModal();
  165 | 
  166 |     // 5. Assertions
  167 |     await cartPage.assertOnPage();
  168 | 
  169 |     await expect(cartPage.cartRows).toHaveCount(2);
  170 | 
  171 |     await expect(cartPage.productNames.first()).toBeVisible();
  172 |     await expect(cartPage.productNames.nth(1)).toBeVisible();
  173 | 
  174 |     await expect(cartPage.quantities.first()).toHaveText('1');
  175 |     await expect(cartPage.quantities.nth(1)).toHaveText('1');
  176 |   }
  177 | );
  178 | test(
  179 |   'TC-SHOP-004 — Cart: removing a product updates the cart',
  180 |   async ({ page }) => {
  181 |     await epic('Shopping');
  182 | await feature('Cart');
  183 | await story('Remove product');
  184 | await severity(Severity.NORMAL);
  185 |     const cartPage = new CartPage(page);
  186 |     const productsPage = new ProductsPage(page);
  187 | 
  188 |     // 1. Ensure at least 1 product in cart (UI seed)
  189 |     await page.goto('/products');
  190 | 
  191 |     await productsPage.hoverFirstProduct();
  192 |     await productsPage.addFirstProductToCart();
  193 |     await productsPage.waitForModal();
  194 | 
  195 |     await productsPage.goToCartFromModal();
  196 | 
  197 |     // 2. Assert cart loaded
  198 |     await cartPage.assertOnPage();
  199 | 
  200 |     const initialRows = cartPage.cartRows;
  201 |     await expect(initialRows).toHaveCount(1);
  202 | 
  203 |     // 3. Delete first product
  204 |     const deleteButton = page.locator('#cart_info tbody tr').first().locator('a.cart_quantity_delete');
  205 | 
  206 |     await expect(deleteButton).toBeVisible();
  207 |     await deleteButton.click();
  208 | 
  209 |     // 4. Wait for row removal (IMPORTANT: avoid flaky timing)
  210 |     await expect(cartPage.cartRows).toHaveCount(0, { timeout: 10000 });
  211 | 
  212 |     // 5. Check empty cart message (if present)
  213 |     const emptyMessage = page.locator('text=Cart is empty');
  214 | 
  215 |     if (await emptyMessage.isVisible().catch(() => false)) {
  216 |       await expect(emptyMessage).toBeVisible();
  217 |     }
  218 |   }
  219 | );
  220 | 
  221 | test('TC-SHOP-005 — Product detail page shows correct data', async ({
  222 |   authenticatedShopPage,
  223 | }) => {
  224 |   await epic('Shopping');
  225 | await feature('Product Detail');
  226 | await story('View product info');
  227 | await severity(Severity.MINOR);
  228 |   const page = authenticatedShopPage;
  229 | 
  230 |   const homePage = new ShopHomePage(page);
  231 |   const productsPage = new ProductsPage(page);
  232 |   const productDetailPage = new ProductDetailPage(page);
  233 | 
  234 |   await homePage.goToProducts();
  235 | 
  236 |   await productsPage.openFirstProduct();
  237 | 
  238 |   await productDetailPage.assertOnPage();
  239 |   await productDetailPage.verifyProductInfo();
  240 | });
  241 | 
  242 | 
  243 | test('TC-SHOP-006 — API: GET products list', async ({ shopApiClient }) => {
  244 | 
  245 |   await epic('API');
  246 |   await feature('Products API');
  247 |   await story('List all products');
  248 |   await severity(Severity.CRITICAL);
  249 | 
> 250 |   const response = await shopApiClient.getProductsList();
      |                                        ^ TypeError: shopApiClient.getProductsList is not a function
  251 | 
  252 |   expect(response.responseCode).toBe(200);
  253 |   expect(response.products.length).toBeGreaterThan(0);
  254 | });
  255 | test('TC-SHOP-007 — API: POST /api/searchProduct returns matching results', async ({ request }) => {
  256 |   await epic('API');
  257 | await feature('Products API');
  258 | await story('Search products');
  259 | await severity(Severity.NORMAL);
  260 |   const keyword = 'top';
  261 | 
  262 |   const response = await request.post(
  263 |     'https://automationexercise.com/api/searchProduct',
  264 |     {
  265 |       form: {
  266 |         search_product: keyword,
  267 |       },
  268 |     }
  269 |   );
  270 | 
  271 |   expect(response.status()).toBe(200);
  272 | 
  273 |   const body = await response.json();
  274 | 
  275 |   const data = typeof body === 'string' ? JSON.parse(body) : body;
  276 | 
  277 |   // 1. API response code check
  278 |   expect(data.responseCode).toBe(200);
  279 | 
  280 |   // 2. products array validation
  281 |   expect(Array.isArray(data.products)).toBeTruthy();
  282 |   expect(data.products.length).toBeGreaterThan(0);
  283 | 
  284 |   const products = data.products;
  285 | 
  286 |   // 3. relaxed keyword validation (REALISTIC for this API)
  287 |   let matchCount = 0;
  288 | 
  289 |   for (const product of products) {
  290 |     expect(product.name).toBeDefined();
  291 |     expect(product.name).not.toBe('');
  292 | 
  293 |     const name = product.name.toLowerCase();
  294 | 
  295 |     if (name.includes(keyword.toLowerCase())) {
  296 |       matchCount++;
  297 |     }
  298 |   }
  299 | 
  300 |   // 4. meaningful assertion (API is inconsistent)
  301 |   expect(matchCount).toBeGreaterThan(0);
  302 | });
  303 | 
  304 | test('TC-SHOP-008 — API: POST /api/searchProduct with missing parameter returns 400', async ({ request }) => {
  305 |   await epic('API');
  306 | await feature('Products API');
  307 | await story('Missing parameter');
  308 | await severity(Severity.MINOR);
  309 |   const response = await request.post(
  310 |     'https://automationexercise.com/api/searchProduct',
  311 |     {
  312 |       form: {} // ❌ empty body (missing required parameter)
  313 |     }
  314 |   );
  315 | 
  316 |   expect(response.status()).toBe(200); // ⚠️ IMPORTANT: this API STILL returns 200 HTTP even on errors
  317 | 
  318 |   const body = await response.json();
  319 | 
  320 |   const data = typeof body === 'string' ? JSON.parse(body) : body;
  321 | 
  322 |   // 1. API-level error code (real validation)
  323 |   expect(data.responseCode).toBe(400);
  324 | 
  325 |   // 2. message validation
  326 |   expect(data.message).toBeDefined();
  327 |   expect(typeof data.message).toBe('string');
  328 |   expect(data.message.length).toBeGreaterThan(0);
  329 | 
  330 |   // Optional stronger check (if message format is stable)
  331 |   expect(data.message.toLowerCase()).toContain('search');
  332 | });
  333 | test('TC-SHOP-009 — Subscription: subscribing from footer shows success message', async ({
  334 |   page,
  335 | }) => {
  336 |   await epic('Marketing');
  337 | await feature('Newsletter');
  338 | await story('Footer subscription');
  339 | await severity(Severity.MINOR);
  340 | 
  341 |   // 1. Go to home page
  342 |   await page.goto('https://automationexercise.com');
  343 | 
  344 |   // 2. Scroll to footer subscription section
  345 |   const subscriptionText = page.getByText('Subscription');
  346 |   await subscriptionText.scrollIntoViewIfNeeded();
  347 | 
  348 |   // 3. Fill email
  349 |   const email = `test_${Date.now()}@mail.com`;
  350 | 
```