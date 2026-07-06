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

Locator: locator('body')
Timeout: 20000ms
- Expected substring  -  1
+ Received string     + 90

- Logged in as
+
+
+ 	
+ 		
+ 			
+ 				
+ 					
+ 						
+ 							
+ 						
+ 					
+ 					
+ 						
+ 							
+ 								 Home
+ 								 Products
+ 								 Cart
+ 								
+ 								 Signup / Login
+ 								
+ 								 Test Cases
+ 								 API Testing
+ 								 Video Tutorials
+ 								 Contact us
+ 								
+ 							
+ 						
+ 					
+ 				
+ 			
+ 		
+ 	
+ 	
+ 	
+ 		
+ 			
+ 				
+ 					Account Created!
+ 					Congratulations! Your new account has been successfully created!Crafts
+ 					You can now take advantage of member privileges to enhance your online  shopping experience with us.
+ 					Continue
+ 				
+ 			
+ 		
+ 	
+ 	
+ 	
+ 	
+ 		
+ 			
+ 				
+ 					
+ 						
+ 							You have been successfully subscribed!
+ 						
+ 					
+ 					
+ 						
+ 							Subscription
+ 							
+ 								
+ 								
+ 								
+ 								Get the most recent updates from our site and be updated your self...
+ 							
+ 						
+ 					
+
+ 				
+ 			
+ 		
+ 		
+ 			
+ 				
+ 					Copyright © 2021 All rights reserved
+ 				
+ 			
+ 		
+ 	
+
+   
+     
+     
+ 	
+     
+     
+ 	
+
+
+ Discover moreTV & Video EquipmentVisual Art & DesignConstitutional Law & Civil RightsCrafts

Call log:
  - Expect "toContainText" with timeout 20000ms
  - waiting for locator('body')
    15 × locator resolved to <body aria-hidden="false">…</body>
       - unexpected value "

	
		
			
				
					
						
							
						
					
					
						
							
								 Home
								 Products
								 Cart
								
								 Signup / Login
								
								 Test Cases
								 API Testing
								 Video Tutorials
								 Contact us
								
							
						
					
				
			
		
	
	
	
		
			
				
					Account Created!
					Congratulations! Your new account has been successfully created!Crafts
					You can now take advantage of member privileges to enhance your online  shopping experience with us.
					Continue
				
			
		
	
	
	
	
		
			
				
					
						
							You have been successfully subscribed!
						
					
					
						
							Subscription
							
								
								
								
								Get the most recent updates from our site and be updated your self...
							
						
					

				
			
		
		
			
				
					Copyright © 2021 All rights reserved
				
			
		
	

  
    
    
	
    
    
	


Discover moreTV & Video EquipmentVisual Art & DesignConstitutional Law & Civil Rights"
    25 × locator resolved to <body aria-hidden="false">…</body>
       - unexpected value "

	
		
			
				
					
						
							
						
					
					
						
							
								 Home
								 Products
								 Cart
								
								 Signup / Login
								
								 Test Cases
								 API Testing
								 Video Tutorials
								 Contact us
								
							
						
					
				
			
		
	
	
	
		
			
				
					Account Created!
					Congratulations! Your new account has been successfully created!Crafts
					You can now take advantage of member privileges to enhance your online  shopping experience with us.
					Continue
				
			
		
	
	
	
	
		
			
				
					
						
							You have been successfully subscribed!
						
					
					
						
							Subscription
							
								
								
								
								Get the most recent updates from our site and be updated your self...
							
						
					

				
			
		
		
			
				
					Copyright © 2021 All rights reserved
				
			
		
	

  
    
    
	
    
    
	


Discover moreTV & Video EquipmentVisual Art & DesignConstitutional Law & Civil RightsCrafts"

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
- paragraph:
  - text: Congratulations! Your new account has been successfully created!
  - link "Crafts":
    - img
    - text: Crafts
- paragraph:
  - text: You can now take advantage of member privileges to enhance your online
  - link "shopping":
    - /url: "#"
    - img
    - text: shopping
  - text: experience with us.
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
  - link "TV & Video Equipment"
  - link "Visual Art & Design"
  - link "Constitutional Law & Civil Rights"
- img
- link "Go to shopping options for Crafts": Crafts
- button "Close shopping anchor"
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
  36 |     await signupLoginPage.nameInput.waitFor({ state: 'visible', timeout: 15000 });
  37 | 
  38 | await signupLoginPage.signup(user.name, user.email);
  39 | 
  40 |     // 3. WAIT FOR FORM READY (NO URL ASSERTIONS)
  41 |     await accountCreationPage.password.waitFor({ state: 'visible', timeout: 20000 });
  42 | 
  43 |     // 4. Fill account
  44 |     await accountCreationPage.fillAccount({
  45 |       password: user.password,
  46 |       firstName: user.firstName,
  47 |       lastName: user.lastName,
  48 |       address: user.address,
  49 |       country: user.country,
  50 |       state: user.state,
  51 |       city: user.city,
  52 |       zip: user.zip,
  53 |       mobile: user.mobile,
  54 |     });
  55 | 
  56 |     // 5. Submit
  57 |    await accountCreationPage.submit();
  58 | 
  59 | // WAIT FOR NAVIGATION OR STABLE DOM CHANGE (NOT TEXT)
  60 | await page.waitForLoadState('domcontentloaded');
  61 | 
  62 | // fallback stability check
  63 | await page.waitForTimeout(1000);
> 64 | await expect(page.locator('body')).toContainText('Logged in as', {
     |                                    ^ Error: expect(locator).toContainText(expected) failed
  65 |   timeout: 20000,
  66 | });
  67 | 
  68 |     // 7. CLEANUP (API safe)
  69 |     try {
  70 |       const apiContext = await request.newContext({
  71 |         baseURL: 'https://automationexercise.com',
  72 |       });
  73 | 
  74 |       const apiClient = new ShopApiClient(apiContext);
  75 |       await apiClient.deleteAccount(user.email, user.password);
  76 | 
  77 |       await apiContext.dispose();
  78 |     } catch (err) {
  79 |       console.warn('Cleanup failed:', err);
  80 |     }
  81 |   },
  82 | });
  83 | 
  84 | export { expect } from '@playwright/test';
```