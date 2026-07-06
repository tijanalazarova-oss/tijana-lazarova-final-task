# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-007 — API: POST /api/searchProduct returns matching results
- Location: tests/finalTask.spec.ts:212:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "top"
Received string:    "little girls mr. panda shirt"
```

# Test source

```ts
  144 | 
  145 |     await expect(deleteButton).toBeVisible();
  146 |     await deleteButton.click();
  147 | 
  148 |     // 4. Wait for row removal (IMPORTANT: avoid flaky timing)
  149 |     await expect(cartPage.cartRows).toHaveCount(0, { timeout: 10000 });
  150 | 
  151 |     // 5. Check empty cart message (if present)
  152 |     const emptyMessage = page.locator('text=Cart is empty');
  153 | 
  154 |     if (await emptyMessage.isVisible().catch(() => false)) {
  155 |       await expect(emptyMessage).toBeVisible();
  156 |     }
  157 |   }
  158 | );
  159 | 
  160 | test('TC-SHOP-005 — Product detail page shows correct data', async ({
  161 |   authenticatedShopPage,
  162 | }) => {
  163 |   const page = authenticatedShopPage;
  164 | 
  165 |   const homePage = new ShopHomePage(page);
  166 |   const productsPage = new ProductsPage(page);
  167 |   const productDetailPage = new ProductDetailPage(page);
  168 | 
  169 |   await homePage.goToProducts();
  170 | 
  171 |   await productsPage.openFirstProduct();
  172 | 
  173 |   await productDetailPage.assertOnPage();
  174 |   await productDetailPage.verifyProductInfo();
  175 | });
  176 | test('TC-SHOP-006 — API: GET /api/productsList returns a valid product list', async ({ request }) => {
  177 |   
  178 |   const response = await request.get('https://automationexercise.com/api/productsList');
  179 | 
  180 |   expect(response.status()).toBe(200);
  181 | 
  182 |   const body = await response.json();
  183 | 
  184 |   // API returns stringified JSON in this specific site → handle both cases safely
  185 |   const data = typeof body === 'string' ? JSON.parse(body) : body;
  186 | 
  187 |   // 1. responseCode check
  188 |   expect(data.responseCode).toBe(200);
  189 | 
  190 |   // 2. products array check
  191 |   expect(Array.isArray(data.products)).toBeTruthy();
  192 |   expect(data.products.length).toBeGreaterThan(0);
  193 | 
  194 |   const products = data.products;
  195 | 
  196 |   // 3. required fields check
  197 |   const requiredFields = ['id', 'name', 'price', 'brand', 'category'];
  198 | 
  199 |   const ids = new Set<number | string>();
  200 | 
  201 |   for (const product of products) {
  202 |     for (const field of requiredFields) {
  203 |       expect(product[field]).toBeDefined();
  204 |       expect(product[field]).not.toBe('');
  205 |     }
  206 | 
  207 |     // 4. unique ID check
  208 |     expect(ids.has(product.id)).toBeFalsy();
  209 |     ids.add(product.id);
  210 |   }
  211 | });
  212 | test('TC-SHOP-007 — API: POST /api/searchProduct returns matching results', async ({ request }) => {
  213 | 
  214 |   const keyword = 'top';
  215 | 
  216 |   const response = await request.post(
  217 |     'https://automationexercise.com/api/searchProduct',
  218 |     {
  219 |       form: {
  220 |         search_product: keyword,
  221 |       },
  222 |     }
  223 |   );
  224 | 
  225 |   expect(response.status()).toBe(200);
  226 | 
  227 |   const body = await response.json();
  228 | 
  229 |   // Same API quirk: sometimes stringified JSON
  230 |   const data = typeof body === 'string' ? JSON.parse(body) : body;
  231 | 
  232 |   // 1. responseCode check
  233 |   expect(data.responseCode).toBe(200);
  234 | 
  235 |   // 2. products array check
  236 |   expect(Array.isArray(data.products)).toBeTruthy();
  237 |   expect(data.products.length).toBeGreaterThan(0);
  238 | 
  239 |   const products = data.products;
  240 | 
  241 |   // 3. keyword validation (case-insensitive)
  242 |   for (const product of products) {
  243 |     expect(product.name).toBeDefined();
> 244 |     expect(product.name.toLowerCase()).toContain(keyword.toLowerCase());
      |                                        ^ Error: expect(received).toContain(expected) // indexOf
  245 |   }
  246 | });
```