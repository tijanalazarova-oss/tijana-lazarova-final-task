# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)
- Location: tests/finalTask.spec.ts:21:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Expected pattern: /payment|card|name/i
Received string:  "······································································
								 Home
								 Products
								 Cart·········
								 Logout
								 Delete Account·········
								 Test Cases
								 API Testing
								 Video Tutorials
								 Contact us·········
								 Logged in as User1783249391643···························································
				  Home
				  Checkout··············
				Address Details···························
							Your delivery address
							. John Doe········
							Street 123········
							TestCity TestState
								10000
							United States
							0700000000··························
							Your billing address
							. John Doe········
							Street 123········
							TestCity TestState
								10000
							United States
							0700000000···························
				Review Your Order···························
							Item
							Description
							Price
							Quantity
							Total··········································································
								Blue Top
								Women > Tops················
								Rs. 500················
								1················
								Rs. 500······················································
								Total Amount················
								Rs. 500····································
				If you would like to add a comment about your order, please write it in the field below.·············
				Place Order···········
	Discover moreSoftwareDevelopment ToolsProgramming·························
							You have been successfully subscribed!··························
							Subscription···································
								Get the most recent updates from our site and be updated your self...··············································
					Copyright © 2021 All rights reserved············································
"

Call log:
  - Expect "toContainText" with timeout 20000ms
  - waiting for locator('body')
    6 × locator resolved to <body>…</body>
      - unexpected value "

	
		
			
				
					
						
							
						
					
					
						
							
								 Home
								 Products
								 Cart
								
								 Logout
								 Delete Account
								
								 Test Cases
								 API Testing
								 Video Tutorials
								 Contact us
								
								 Logged in as User1783249391643
								
							
						
					
				
			
		
	

	
		
			
				
				  Home
				  Checkout
				
			

			
				Address Details
			

			
				
					
						
							Your delivery address
							. John Doe
							
							Street 123
							
							TestCity TestState
								10000
							United States
							0700000000
						
					
					
						
							Your billing address
							. John Doe
							
							Street 123
							
							TestCity TestState
								10000
							United States
							0700000000
						
					
				
			

			
				Review Your Order
			

			
				
					
						
							Item
							Description
							Price
							Quantity
							Total
							
						
					
					
						
						
							
								
							
							
								Blue Top
								Women > Tops
							
							
								Rs. 500
							
							
								1
							
							
								Rs. 500
							
						
						

						
							
							
							
								Total Amount
							
							
								Rs. 500
							
						

					
				
			

			
				If you would like to add a comment about your order, please write it in the field below.
				
			
			
				Place Order
			
		
	 

	
		
			
				
					
						
							You have been successfully subscribed!
						
					
					
						
							Subscription
							
								
								
								
								Get the most recent updates from our site and be updated your self...
							
						
					

				
			
		
		
			
				
					Copyright © 2021 All rights reserved
				
			
		
	
	


    
	
    
    
    
	


"
    35 × locator resolved to <body>…</body>
       - unexpected value "

	
		
			
				
					
						
							
						
					
					
						
							
								 Home
								 Products
								 Cart
								
								 Logout
								 Delete Account
								
								 Test Cases
								 API Testing
								 Video Tutorials
								 Contact us
								
								 Logged in as User1783249391643
								
							
						
					
				
			
		
	

	
		
			
				
				  Home
				  Checkout
				
			

			
				Address Details
			

			
				
					
						
							Your delivery address
							. John Doe
							
							Street 123
							
							TestCity TestState
								10000
							United States
							0700000000
						
					
					
						
							Your billing address
							. John Doe
							
							Street 123
							
							TestCity TestState
								10000
							United States
							0700000000
						
					
				
			

			
				Review Your Order
			

			
				
					
						
							Item
							Description
							Price
							Quantity
							Total
							
						
					
					
						
						
							
								
							
							
								Blue Top
								Women > Tops
							
							
								Rs. 500
							
							
								1
							
							
								Rs. 500
							
						
						

						
							
							
							
								Total Amount
							
							
								Rs. 500
							
						

					
				
			

			
				If you would like to add a comment about your order, please write it in the field below.
				
			
			
				Place Order
			
		
	 

	Discover moreSoftwareDevelopment ToolsProgramming
		
			
				
					
						
							You have been successfully subscribed!
						
					
					
						
							Subscription
							
								
								
								
								Get the most recent updates from our site and be updated your self...
							
						
					

				
			
		
		
			
				
					Copyright © 2021 All rights reserved
				
			
		
	
	


    
	
    
    
    
	


"

```

```yaml
- banner:
  - link "Website for automation practice":
    - /url: /
    - img "Website for automation practice"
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
      - link " Logout":
        - /url: /logout
    - listitem:
      - link " Delete Account":
        - /url: /delete_account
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
    - listitem:  Logged in as User1783249391643
- list:
  - listitem:
    - link "Home":
      - /url: /
  - listitem: Checkout
- heading "Address Details" [level=2]
- list:
  - listitem:
    - heading "Your delivery address" [level=3]
  - listitem: . John Doe
  - listitem
  - listitem: Street 123
  - listitem
  - listitem: TestCity TestState 10000
  - listitem: United States
  - listitem: "0700000000"
- list:
  - listitem:
    - heading "Your billing address" [level=3]
  - listitem: . John Doe
  - listitem
  - listitem: Street 123
  - listitem
  - listitem: TestCity TestState 10000
  - listitem: United States
  - listitem: "0700000000"
- heading "Review Your Order" [level=2]
- table:
  - rowgroup:
    - row "Item Description Price Quantity Total":
      - cell "Item"
      - cell "Description"
      - cell "Price"
      - cell "Quantity"
      - cell "Total"
      - cell
  - rowgroup:
    - row "Product Image Blue Top Women > Tops Rs. 500 1 Rs. 500":
      - cell "Product Image":
        - link "Product Image":
          - /url: ""
          - img "Product Image"
      - cell "Blue Top Women > Tops":
        - heading "Blue Top" [level=4]:
          - link "Blue Top":
            - /url: /product_details/1
        - paragraph: Women > Tops
      - cell "Rs. 500":
        - paragraph: Rs. 500
      - cell "1":
        - button "1"
      - cell "Rs. 500":
        - paragraph: Rs. 500
    - row "Total Amount Rs. 500":
      - cell
      - cell
      - cell "Total Amount":
        - heading "Total Amount" [level=4]
      - cell "Rs. 500":
        - paragraph: Rs. 500
- text: If you would like to add a comment about your order, please write it in the field below.
- textbox
- link "Place Order":
  - /url: /payment
- insertion:
  - heading "These are topics related to the article that might interest you" [level=2]: Discover more
  - link "Software"
  - link "Development Tools"
  - link "Programming"
- contentinfo:
  - heading "Subscription" [level=2]
  - textbox "Your email address"
  - button ""
  - paragraph: Get the most recent updates from our site and be updated your self...
  - paragraph: Copyright © 2021 All rights reserved
- insertion:
  - iframe
```

# Test source

```ts
  1   | import { test, expect } from '../fixtures/authenticatedShopPage';
  2   | //import { allure } from 'allure-playwright';
  3   | 
  4   | import { ShopHomePage } from '../pages/automationExercise/ShopHomePage';
  5   | import { ProductsPage } from '../pages/automationExercise/ProductsPage';
  6   | import { CartPage } from '../pages/automationExercise/CartPage';
  7   | import { CheckoutPage } from '../pages/automationExercise/CheckoutPage';
  8   | import { PaymentPage } from '../pages/automationExercise/PaymentPage';
  9   | import { PaymentConfirmationPage } from '../pages/automationExercise/PaymentConfirmationPage';
  10  | import { ProductDetailPage } from '../pages/automationExercise/ProductDetailPage';
  11  | import {
  12  |   epic,
  13  |   feature,
  14  |   story,
  15  |   severity,
  16  |   label,
  17  |   description,
  18  |   Severity,
  19  | } from 'allure-js-commons';
  20  | //test.use({ storageState: undefined });
  21  | test(
  22  |   'TC-SHOP-001 — Happy path: full shopping flow (register -> browse -> checkout)',
  23  |   async ({ authenticatedShopPage, user }) => {
  24  | 
  25  |     await epic('Shopping');
  26  |     await feature('Checkout');
  27  |     await story('Full E2E flow');
  28  |     await severity(Severity.CRITICAL);
  29  | 
  30  |     await label('layer', 'ui');
  31  |     await description('Full checkout flow test');
  32  | 
  33  |     const shopPage = authenticatedShopPage;
  34  | 
  35  |     const homePage = new ShopHomePage(shopPage);
  36  |     const productsPage = new ProductsPage(shopPage);
  37  |     const cartPage = new CartPage(shopPage);
  38  |     const checkoutPage = new CheckoutPage(shopPage);
  39  |     const paymentPage = new PaymentPage(shopPage);
  40  |     const confirmationPage = new PaymentConfirmationPage(shopPage);
  41  | 
  42  |     // -------------------------
  43  |     // 1. Home / Login state
  44  |     // -------------------------
  45  |     await homePage.assertLoggedIn(user.name);
  46  | 
  47  |     await homePage.goToProducts();
  48  |     await expect(shopPage).toHaveURL(/products/);
  49  | 
  50  |     // -------------------------
  51  |     // 2. Add product
  52  |     // -------------------------
  53  |     await productsPage.hoverFirstProduct();
  54  |     await productsPage.addFirstProductToCart();
  55  | 
  56  |     await productsPage.waitForModal();
  57  |     await productsPage.goToCartFromModal();
  58  | 
  59  |     // -------------------------
  60  |     // 3. Cart → Checkout
  61  |     // -------------------------
  62  |     await cartPage.assertOnPage();
  63  |     await cartPage.proceedToCheckout();
  64  | 
  65  |     await checkoutPage.assertOnPage();
  66  | 
  67  |     await checkoutPage.verifyDeliveryAddress({
  68  |       firstName: user.firstName,
  69  |       lastName: user.lastName,
  70  |     });
  71  | 
  72  |     await expect(checkoutPage.placeOrderButton).toBeVisible({ timeout: 15000 });
  73  |     await checkoutPage.placeOrder();
  74  | 
  75  |     // -------------------------
  76  |     // 4. PAYMENT (FIXED STABLE VERSION)
  77  |     // -------------------------
  78  | 
  79  |     // IMPORTANT: wait for payment UI to stabilize (ads + delay safe)
> 80  |     await expect(shopPage.locator('body')).toContainText(
      |                                            ^ Error: expect(locator).toContainText(expected) failed
  81  |       /payment|card|name/i,
  82  |       { timeout: 20000 }
  83  |     );
  84  | 
  85  |     // now check real inputs (NOT form, NOT URL)
  86  |     await expect(paymentPage.nameOnCard).toBeVisible({ timeout: 20000 });
  87  |     await expect(paymentPage.cardNumber).toBeVisible({ timeout: 20000 });
  88  |     await expect(paymentPage.cvc).toBeVisible({ timeout: 20000 });
  89  |     await expect(paymentPage.expiryMonth).toBeVisible({ timeout: 20000 });
  90  |     await expect(paymentPage.expiryYear).toBeVisible({ timeout: 20000 });
  91  |     await expect(paymentPage.payButton).toBeVisible({ timeout: 20000 });
  92  | 
  93  |     // fill card
  94  |     await paymentPage.fillCardDetails({
  95  |       name: `${user.firstName} ${user.lastName}`,
  96  |       number: '4111111111111111',
  97  |       cvc: '123',
  98  |       month: '12',
  99  |       year: '2028',
  100 |     });
  101 | 
  102 |     await paymentPage.payAndConfirmOrder();
  103 | 
  104 |     // -------------------------
  105 |     // 5. Confirmation
  106 |     // -------------------------
  107 |     await confirmationPage.assertOnPage();
  108 |     await confirmationPage.verifyOrderSuccess();
  109 |   }
  110 | );
  111 | test(
  112 |   'TC-SHOP-002 — Search: keyword search returns only matching products',
  113 |   async ({ page }) => {
  114 | 
  115 |     // ✅ Allure metadata
  116 |     await epic('Shopping');
  117 |   await feature('Product Search');
  118 |   await story('Keyword search');
  119 |   await severity(Severity.NORMAL);
  120 | 
  121 |   await label('layer', 'ui');
  122 |   await description('Search products by keyword and validate results');
  123 |     
  124 | 
  125 |     const productsPage = new ProductsPage(page);
  126 | 
  127 |     await productsPage.goto('/products');
  128 | 
  129 |     await productsPage.searchProduct('dress');
  130 | 
  131 |     await productsPage.assertSearchResults('dress');
  132 |   }
  133 | );
  134 | test(
  135 |   'TC-SHOP-003 — Cart: adding multiple products updates the item count',
  136 |   async ({ page }) => {
  137 |     await epic('Shopping');
  138 |     await feature('Cart');
  139 |     await story('Add multiple products');
  140 |     await severity(Severity.NORMAL);
  141 |     const productsPage = new ProductsPage(page);
  142 |     const cartPage = new CartPage(page);
  143 | 
  144 |     // 1. Go to products
  145 |     await page.goto('/products');
  146 | 
  147 |     // 2. Add FIRST product
  148 |     await productsPage.hoverFirstProduct();
  149 |     await productsPage.addFirstProductToCart();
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
```