# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-003 — Cart: add multiple products
- Location: tests/finalTask.spec.ts:126:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.modal-content, .modal, #cartModal')
Expected: visible
Error: strict mode violation: locator('.modal-content, .modal, #cartModal') resolved to 2 elements:
    1) <div id="cartModal" class="modal show">…</div> aka locator('#cartModal')
    2) <div class="modal-content">…</div> aka getByText(' Added! Your product has')

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('.modal-content, .modal, #cartModal')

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
            - text: Logged in as User1783274804815
  - generic [ref=e44]:
    - img "Website for practice" [ref=e45]
    - textbox "Search Product" [ref=e46]
    - button "" [ref=e47] [cursor=pointer]:
      - generic [ref=e48]: 
  - generic [ref=e51]:
    - generic [ref=e53]:
      - heading "Category" [level=2] [ref=e54]
      - generic [ref=e55]:
        - heading " Women" [level=4] [ref=e58]:
          - link " Women" [ref=e59] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e61]: 
            - text: Women
        - heading " Men" [level=4] [ref=e64]:
          - link " Men" [ref=e65] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e67]: 
            - text: Men
        - heading " Kids" [level=4] [ref=e70]:
          - link " Kids" [ref=e71] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e73]: 
            - text: Kids
      - insertion [ref=e75]:
        - generic [ref=e78]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e80]: Discover more
          - link "Men's Jeans" [ref=e81] [cursor=pointer]:
            - generic "Men's Jeans" [ref=e82]
            - img [ref=e84]
          - link "T-Shirts" [ref=e86] [cursor=pointer]:
            - generic "T-Shirts" [ref=e87]
            - img [ref=e89]
          - link "Dresses" [ref=e91] [cursor=pointer]:
            - generic "Dresses" [ref=e92]
            - img [ref=e94]
          - link "Biba Clothing" [ref=e96] [cursor=pointer]:
            - generic "Biba Clothing" [ref=e97]
            - img [ref=e99]
          - link "Development Tools" [ref=e101] [cursor=pointer]:
            - generic "Development Tools" [ref=e102]
            - img [ref=e104]
          - link "Online Shopping Cart" [ref=e106] [cursor=pointer]:
            - generic "Online Shopping Cart" [ref=e107]
            - img [ref=e109]
          - link "Tops & Shirts" [ref=e111] [cursor=pointer]:
            - generic "Tops & Shirts" [ref=e112]
            - img [ref=e114]
          - link "Kids' Shirts" [ref=e116] [cursor=pointer]:
            - generic "Kids' Shirts" [ref=e117]
            - img [ref=e119]
      - generic [ref=e121]:
        - heading "Brands" [level=2] [ref=e122]
        - list [ref=e124]:
          - listitem [ref=e125]:
            - link "(6) Polo" [ref=e126] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e127]: (6)
              - text: Polo
          - listitem [ref=e128]:
            - link "(5) H&M" [ref=e129] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e130]: (5)
              - text: H&M
          - listitem [ref=e131]:
            - link "(5) Madame" [ref=e132] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e133]: (5)
              - text: Madame
          - listitem [ref=e134]:
            - link "(3) Mast & Harbour" [ref=e135] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e136]: (3)
              - text: Mast & Harbour
          - listitem [ref=e137]:
            - link "(4) Babyhug" [ref=e138] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e139]: (4)
              - text: Babyhug
          - listitem [ref=e140]:
            - link "(3) Allen Solly Junior" [ref=e141] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e142]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e143]:
            - link "(3) Kookie Kids" [ref=e144] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e145]: (3)
              - text: Kookie Kids
          - listitem [ref=e146]:
            - link "(5) Biba" [ref=e147] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e148]: (5)
              - text: Biba
    - generic [ref=e150]:
      - heading "All Products" [level=2] [ref=e151]
      - generic [ref=e154]:
        - generic [ref=e155]:
          - generic [ref=e157]: 
          - heading "Added!" [level=4] [ref=e158]
        - generic [ref=e159]:
          - paragraph [ref=e160]: Your product has been added to cart.
          - paragraph [ref=e161]:
            - link "View Cart" [ref=e162] [cursor=pointer]:
              - /url: /view_cart
        - button "Continue Shopping" [ref=e164] [cursor=pointer]
      - generic [ref=e166]:
        - generic [ref=e167]:
          - generic [ref=e168]:
            - img "ecommerce website products" [ref=e169]
            - heading "Rs. 500" [level=2] [ref=e170]
            - paragraph [ref=e171]: Blue Top
            - generic [ref=e172] [cursor=pointer]:
              - generic [ref=e173]: 
              - text: Add to cart
          - generic [ref=e174]:
            - heading "Rs. 500" [level=2] [ref=e175]
            - paragraph [ref=e176]: Blue Top
            - generic [ref=e177] [cursor=pointer]:
              - generic [ref=e178]: 
              - text: Add to cart
        - list [ref=e180]:
          - listitem [ref=e181]:
            - link " View Product" [ref=e182] [cursor=pointer]:
              - /url: /product_details/1
              - generic [ref=e183]: 
              - text: View Product
      - generic [ref=e185]:
        - generic [ref=e186]:
          - generic [ref=e187]:
            - img "ecommerce website products" [ref=e188]
            - heading "Rs. 400" [level=2] [ref=e189]
            - paragraph [ref=e190]:
              - text: Men
              - link "Tshirt" [ref=e191] [cursor=pointer]:
                - /url: "#"
                - img [ref=e192]
                - text: Tshirt
            - generic [ref=e194] [cursor=pointer]:
              - generic [ref=e195]: 
              - text: Add to cart
          - generic [ref=e196]:
            - heading "Rs. 400" [level=2] [ref=e197]
            - paragraph [ref=e198]: Men Tshirt
            - generic [ref=e199] [cursor=pointer]:
              - generic [ref=e200]: 
              - text: Add to cart
        - list [ref=e202]:
          - listitem [ref=e203]:
            - link " View Product" [ref=e204] [cursor=pointer]:
              - /url: /product_details/2
              - generic [ref=e205]: 
              - text: View Product
      - generic [ref=e207]:
        - generic [ref=e208]:
          - generic [ref=e209]:
            - img "ecommerce website products" [ref=e210]
            - heading "Rs. 1000" [level=2] [ref=e211]
            - paragraph [ref=e212]:
              - text: Sleeveless
              - link "Dress" [ref=e213] [cursor=pointer]:
                - /url: "#"
                - img [ref=e214]
                - text: Dress
            - generic [ref=e216] [cursor=pointer]:
              - generic [ref=e217]: 
              - text: Add to cart
          - generic [ref=e218]:
            - heading "Rs. 1000" [level=2] [ref=e219]
            - paragraph [ref=e220]: Sleeveless Dress
            - generic [ref=e221] [cursor=pointer]:
              - generic [ref=e222]: 
              - text: Add to cart
        - list [ref=e224]:
          - listitem [ref=e225]:
            - link " View Product" [ref=e226] [cursor=pointer]:
              - /url: /product_details/3
              - generic [ref=e227]: 
              - text: View Product
      - generic [ref=e229]:
        - generic [ref=e230]:
          - generic [ref=e231]:
            - img "ecommerce website products" [ref=e232]
            - heading "Rs. 1500" [level=2] [ref=e233]
            - paragraph [ref=e234]: Stylish Dress
            - generic [ref=e235] [cursor=pointer]:
              - generic [ref=e236]: 
              - text: Add to cart
          - generic [ref=e237]:
            - heading "Rs. 1500" [level=2] [ref=e238]
            - paragraph [ref=e239]: Stylish Dress
            - generic [ref=e240] [cursor=pointer]:
              - generic [ref=e241]: 
              - text: Add to cart
        - list [ref=e243]:
          - listitem [ref=e244]:
            - link " View Product" [ref=e245] [cursor=pointer]:
              - /url: /product_details/4
              - generic [ref=e246]: 
              - text: View Product
      - generic [ref=e248]:
        - generic [ref=e249]:
          - generic [ref=e250]:
            - img "ecommerce website products" [ref=e251]
            - heading "Rs. 600" [level=2] [ref=e252]
            - paragraph [ref=e253]: Winter Top
            - generic [ref=e254] [cursor=pointer]:
              - generic [ref=e255]: 
              - text: Add to cart
          - generic [ref=e256]:
            - heading "Rs. 600" [level=2] [ref=e257]
            - paragraph [ref=e258]: Winter Top
            - generic [ref=e259] [cursor=pointer]:
              - generic [ref=e260]: 
              - text: Add to cart
        - list [ref=e262]:
          - listitem [ref=e263]:
            - link " View Product" [ref=e264] [cursor=pointer]:
              - /url: /product_details/5
              - generic [ref=e265]: 
              - text: View Product
      - generic [ref=e267]:
        - generic [ref=e268]:
          - generic [ref=e269]:
            - img "ecommerce website products" [ref=e270]
            - heading "Rs. 400" [level=2] [ref=e271]
            - paragraph [ref=e272]: Summer White Top
            - generic [ref=e273] [cursor=pointer]:
              - generic [ref=e274]: 
              - text: Add to cart
          - generic [ref=e275]:
            - heading "Rs. 400" [level=2] [ref=e276]
            - paragraph [ref=e277]: Summer White Top
            - generic [ref=e278] [cursor=pointer]:
              - generic [ref=e279]: 
              - text: Add to cart
        - list [ref=e281]:
          - listitem [ref=e282]:
            - link " View Product" [ref=e283] [cursor=pointer]:
              - /url: /product_details/6
              - generic [ref=e284]: 
              - text: View Product
      - generic [ref=e286]:
        - generic [ref=e287]:
          - generic [ref=e288]:
            - img "ecommerce website products" [ref=e289]
            - heading "Rs. 1000" [level=2] [ref=e290]
            - paragraph [ref=e291]: Madame Top For Women
            - generic [ref=e292] [cursor=pointer]:
              - generic [ref=e293]: 
              - text: Add to cart
          - generic [ref=e294]:
            - heading "Rs. 1000" [level=2] [ref=e295]
            - paragraph [ref=e296]: Madame Top For Women
            - generic [ref=e297] [cursor=pointer]:
              - generic [ref=e298]: 
              - text: Add to cart
        - list [ref=e300]:
          - listitem [ref=e301]:
            - link " View Product" [ref=e302] [cursor=pointer]:
              - /url: /product_details/7
              - generic [ref=e303]: 
              - text: View Product
      - generic [ref=e305]:
        - generic [ref=e306]:
          - generic [ref=e307]:
            - img "ecommerce website products" [ref=e308]
            - heading "Rs. 700" [level=2] [ref=e309]
            - paragraph [ref=e310]: Fancy Green Top
            - generic [ref=e311] [cursor=pointer]:
              - generic [ref=e312]: 
              - text: Add to cart
          - generic [ref=e313]:
            - heading "Rs. 700" [level=2] [ref=e314]
            - paragraph [ref=e315]: Fancy Green Top
            - generic [ref=e316] [cursor=pointer]:
              - generic [ref=e317]: 
              - text: Add to cart
        - list [ref=e319]:
          - listitem [ref=e320]:
            - link " View Product" [ref=e321] [cursor=pointer]:
              - /url: /product_details/8
              - generic [ref=e322]: 
              - text: View Product
      - generic [ref=e324]:
        - generic [ref=e325]:
          - generic [ref=e326]:
            - img "ecommerce website products" [ref=e327]
            - heading "Rs. 499" [level=2] [ref=e328]
            - paragraph [ref=e329]:
              - text: Sleeves Printed Top - White
              - link "Men's T-shirts" [ref=e330] [cursor=pointer]:
                - img [ref=e332]
                - text: Men's T-shirts
            - generic [ref=e334] [cursor=pointer]:
              - generic [ref=e335]: 
              - text: Add to cart
          - generic [ref=e336]:
            - heading "Rs. 499" [level=2] [ref=e337]
            - paragraph [ref=e338]: Sleeves Printed Top - White
            - generic [ref=e339] [cursor=pointer]:
              - generic [ref=e340]: 
              - text: Add to cart
        - list [ref=e342]:
          - listitem [ref=e343]:
            - link " View Product" [ref=e344] [cursor=pointer]:
              - /url: /product_details/11
              - generic [ref=e345]: 
              - text: View Product
      - generic [ref=e347]:
        - generic [ref=e348]:
          - generic [ref=e349]:
            - img "ecommerce website products" [ref=e350]
            - heading "Rs. 359" [level=2] [ref=e351]
            - paragraph [ref=e352]: Half Sleeves Top Schiffli Detailing - Pink
            - generic [ref=e353] [cursor=pointer]:
              - generic [ref=e354]: 
              - text: Add to cart
          - generic [ref=e355]:
            - heading "Rs. 359" [level=2] [ref=e356]
            - paragraph [ref=e357]: Half Sleeves Top Schiffli Detailing - Pink
            - generic [ref=e358] [cursor=pointer]:
              - generic [ref=e359]: 
              - text: Add to cart
        - list [ref=e361]:
          - listitem [ref=e362]:
            - link " View Product" [ref=e363] [cursor=pointer]:
              - /url: /product_details/12
              - generic [ref=e364]: 
              - text: View Product
      - generic [ref=e366]:
        - generic [ref=e367]:
          - generic [ref=e368]:
            - img "ecommerce website products" [ref=e369]
            - heading "Rs. 278" [level=2] [ref=e370]
            - paragraph [ref=e371]: Frozen Tops For Kids
            - generic [ref=e372] [cursor=pointer]:
              - generic [ref=e373]: 
              - text: Add to cart
          - generic [ref=e374]:
            - heading "Rs. 278" [level=2] [ref=e375]
            - paragraph [ref=e376]: Frozen Tops For Kids
            - generic [ref=e377] [cursor=pointer]:
              - generic [ref=e378]: 
              - text: Add to cart
        - list [ref=e380]:
          - listitem [ref=e381]:
            - link " View Product" [ref=e382] [cursor=pointer]:
              - /url: /product_details/13
              - generic [ref=e383]: 
              - text: View Product
      - generic [ref=e385]:
        - generic [ref=e386]:
          - generic [ref=e387]:
            - img "ecommerce website products" [ref=e388]
            - heading "Rs. 679" [level=2] [ref=e389]
            - paragraph [ref=e390]: Full Sleeves Top Cherry - Pink
            - generic [ref=e391] [cursor=pointer]:
              - generic [ref=e392]: 
              - text: Add to cart
          - generic [ref=e393]:
            - heading "Rs. 679" [level=2] [ref=e394]
            - paragraph [ref=e395]: Full Sleeves Top Cherry - Pink
            - generic [ref=e396] [cursor=pointer]:
              - generic [ref=e397]: 
              - text: Add to cart
        - list [ref=e399]:
          - listitem [ref=e400]:
            - link " View Product" [ref=e401] [cursor=pointer]:
              - /url: /product_details/14
              - generic [ref=e402]: 
              - text: View Product
      - generic [ref=e404]:
        - generic [ref=e405]:
          - generic [ref=e406]:
            - img "ecommerce website products" [ref=e407]
            - heading "Rs. 315" [level=2] [ref=e408]
            - paragraph [ref=e409]:
              - text: Printed Off Shoulder Top - White
              - link "Apparel" [ref=e410] [cursor=pointer]:
                - img [ref=e412]
                - text: Apparel
            - generic [ref=e414] [cursor=pointer]:
              - generic [ref=e415]: 
              - text: Add to cart
          - generic [ref=e416]:
            - heading "Rs. 315" [level=2] [ref=e417]
            - paragraph [ref=e418]: Printed Off Shoulder Top - White
            - generic [ref=e419] [cursor=pointer]:
              - generic [ref=e420]: 
              - text: Add to cart
        - list [ref=e422]:
          - listitem [ref=e423]:
            - link " View Product" [ref=e424] [cursor=pointer]:
              - /url: /product_details/15
              - generic [ref=e425]: 
              - text: View Product
      - generic [ref=e427]:
        - generic [ref=e428]:
          - generic [ref=e429]:
            - img "ecommerce website products" [ref=e430]
            - heading "Rs. 478" [level=2] [ref=e431]
            - paragraph [ref=e432]: Sleeves Top and Short - Blue & Pink
            - generic [ref=e433] [cursor=pointer]:
              - generic [ref=e434]: 
              - text: Add to cart
          - generic [ref=e435]:
            - heading "Rs. 478" [level=2] [ref=e436]
            - paragraph [ref=e437]: Sleeves Top and Short - Blue & Pink
            - generic [ref=e438] [cursor=pointer]:
              - generic [ref=e439]: 
              - text: Add to cart
        - list [ref=e441]:
          - listitem [ref=e442]:
            - link " View Product" [ref=e443] [cursor=pointer]:
              - /url: /product_details/16
              - generic [ref=e444]: 
              - text: View Product
      - generic [ref=e446]:
        - generic [ref=e447]:
          - generic [ref=e448]:
            - img "ecommerce website products" [ref=e449]
            - heading "Rs. 1200" [level=2] [ref=e450]
            - paragraph [ref=e451]: Little Girls Mr. Panda Shirt
            - generic [ref=e452] [cursor=pointer]:
              - generic [ref=e453]: 
              - text: Add to cart
          - generic [ref=e454]:
            - heading "Rs. 1200" [level=2] [ref=e455]
            - paragraph [ref=e456]: Little Girls Mr. Panda Shirt
            - generic [ref=e457] [cursor=pointer]:
              - generic [ref=e458]: 
              - text: Add to cart
        - list [ref=e460]:
          - listitem [ref=e461]:
            - link " View Product" [ref=e462] [cursor=pointer]:
              - /url: /product_details/18
              - generic [ref=e463]: 
              - text: View Product
      - generic [ref=e465]:
        - generic [ref=e466]:
          - generic [ref=e467]:
            - img "ecommerce website products" [ref=e468]
            - heading "Rs. 1050" [level=2] [ref=e469]
            - paragraph [ref=e470]: Sleeveless Unicorn Patch Gown - Pink
            - generic [ref=e471] [cursor=pointer]:
              - generic [ref=e472]: 
              - text: Add to cart
          - generic [ref=e473]:
            - heading "Rs. 1050" [level=2] [ref=e474]
            - paragraph [ref=e475]: Sleeveless Unicorn Patch Gown - Pink
            - generic [ref=e476] [cursor=pointer]:
              - generic [ref=e477]: 
              - text: Add to cart
        - list [ref=e479]:
          - listitem [ref=e480]:
            - link " View Product" [ref=e481] [cursor=pointer]:
              - /url: /product_details/19
              - generic [ref=e482]: 
              - text: View Product
      - generic [ref=e484]:
        - generic [ref=e485]:
          - generic [ref=e486]:
            - img "ecommerce website products" [ref=e487]
            - heading "Rs. 1190" [level=2] [ref=e488]
            - paragraph [ref=e489]: Cotton Mull Embroidered Dress
            - generic [ref=e490] [cursor=pointer]:
              - generic [ref=e491]: 
              - text: Add to cart
          - generic [ref=e492]:
            - heading "Rs. 1190" [level=2] [ref=e493]
            - paragraph [ref=e494]: Cotton Mull Embroidered Dress
            - generic [ref=e495] [cursor=pointer]:
              - generic [ref=e496]: 
              - text: Add to cart
        - list [ref=e498]:
          - listitem [ref=e499]:
            - link " View Product" [ref=e500] [cursor=pointer]:
              - /url: /product_details/20
              - generic [ref=e501]: 
              - text: View Product
      - generic [ref=e503]:
        - generic [ref=e504]:
          - generic [ref=e505]:
            - img "ecommerce website products" [ref=e506]
            - heading "Rs. 1530" [level=2] [ref=e507]
            - paragraph [ref=e508]: Blue Cotton Indie Mickey Dress
            - generic [ref=e509] [cursor=pointer]:
              - generic [ref=e510]: 
              - text: Add to cart
          - generic [ref=e511]:
            - heading "Rs. 1530" [level=2] [ref=e512]
            - paragraph [ref=e513]: Blue Cotton Indie Mickey Dress
            - generic [ref=e514] [cursor=pointer]:
              - generic [ref=e515]: 
              - text: Add to cart
        - list [ref=e517]:
          - listitem [ref=e518]:
            - link " View Product" [ref=e519] [cursor=pointer]:
              - /url: /product_details/21
              - generic [ref=e520]: 
              - text: View Product
      - generic [ref=e522]:
        - generic [ref=e523]:
          - generic [ref=e524]:
            - img "ecommerce website products" [ref=e525]
            - heading "Rs. 1600" [level=2] [ref=e526]
            - paragraph [ref=e527]:
              - text: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - link "Textiles & Nonwovens" [ref=e528] [cursor=pointer]:
                - img [ref=e530]
                - text: Textiles & Nonwovens
            - generic [ref=e532] [cursor=pointer]:
              - generic [ref=e533]: 
              - text: Add to cart
          - generic [ref=e534]:
            - heading "Rs. 1600" [level=2] [ref=e535]
            - paragraph [ref=e536]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
            - generic [ref=e537] [cursor=pointer]:
              - generic [ref=e538]: 
              - text: Add to cart
        - list [ref=e540]:
          - listitem [ref=e541]:
            - link " View Product" [ref=e542] [cursor=pointer]:
              - /url: /product_details/22
              - generic [ref=e543]: 
              - text: View Product
      - generic [ref=e545]:
        - generic [ref=e546]:
          - generic [ref=e547]:
            - img "ecommerce website products" [ref=e548]
            - heading "Rs. 1100" [level=2] [ref=e549]
            - paragraph [ref=e550]:
              - text: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - link "Apparel" [ref=e551] [cursor=pointer]:
                - img [ref=e553]
                - text: Apparel
            - generic [ref=e555] [cursor=pointer]:
              - generic [ref=e556]: 
              - text: Add to cart
          - generic [ref=e557]:
            - heading "Rs. 1100" [level=2] [ref=e558]
            - paragraph [ref=e559]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
            - generic [ref=e560] [cursor=pointer]:
              - generic [ref=e561]: 
              - text: Add to cart
        - list [ref=e563]:
          - listitem [ref=e564]:
            - link " View Product" [ref=e565] [cursor=pointer]:
              - /url: /product_details/23
              - generic [ref=e566]: 
              - text: View Product
      - generic [ref=e568]:
        - generic [ref=e569]:
          - generic [ref=e570]:
            - img "ecommerce website products" [ref=e571]
            - heading "Rs. 849" [level=2] [ref=e572]
            - paragraph [ref=e573]: Colour Blocked Shirt – Sky Blue
            - generic [ref=e574] [cursor=pointer]:
              - generic [ref=e575]: 
              - text: Add to cart
          - generic [ref=e576]:
            - heading "Rs. 849" [level=2] [ref=e577]
            - paragraph [ref=e578]: Colour Blocked Shirt – Sky Blue
            - generic [ref=e579] [cursor=pointer]:
              - generic [ref=e580]: 
              - text: Add to cart
        - list [ref=e582]:
          - listitem [ref=e583]:
            - link " View Product" [ref=e584] [cursor=pointer]:
              - /url: /product_details/24
              - generic [ref=e585]: 
              - text: View Product
      - generic [ref=e587]:
        - generic [ref=e588]:
          - generic [ref=e589]:
            - img "ecommerce website products" [ref=e590]
            - heading "Rs. 1299" [level=2] [ref=e591]
            - paragraph [ref=e592]:
              - text: Pure Cotton V-Neck
              - link "T-Shirt" [ref=e593] [cursor=pointer]:
                - /url: "#"
                - img [ref=e594]
                - text: T-Shirt
            - generic [ref=e596] [cursor=pointer]:
              - generic [ref=e597]: 
              - text: Add to cart
          - generic [ref=e598]:
            - heading "Rs. 1299" [level=2] [ref=e599]
            - paragraph [ref=e600]: Pure Cotton V-Neck T-Shirt
            - generic [ref=e601] [cursor=pointer]:
              - generic [ref=e602]: 
              - text: Add to cart
        - list [ref=e604]:
          - listitem [ref=e605]:
            - link " View Product" [ref=e606] [cursor=pointer]:
              - /url: /product_details/28
              - generic [ref=e607]: 
              - text: View Product
      - generic [ref=e609]:
        - generic [ref=e610]:
          - generic [ref=e611]:
            - img "ecommerce website products" [ref=e612]
            - heading "Rs. 1000" [level=2] [ref=e613]
            - paragraph [ref=e614]: Green Side Placket Detail T-Shirt
            - generic [ref=e615] [cursor=pointer]:
              - generic [ref=e616]: 
              - text: Add to cart
          - generic [ref=e617]:
            - heading "Rs. 1000" [level=2] [ref=e618]
            - paragraph [ref=e619]: Green Side Placket Detail T-Shirt
            - generic [ref=e620] [cursor=pointer]:
              - generic [ref=e621]: 
              - text: Add to cart
        - list [ref=e623]:
          - listitem [ref=e624]:
            - link " View Product" [ref=e625] [cursor=pointer]:
              - /url: /product_details/29
              - generic [ref=e626]: 
              - text: View Product
      - generic [ref=e628]:
        - generic [ref=e629]:
          - generic [ref=e630]:
            - img "ecommerce website products" [ref=e631]
            - heading "Rs. 1500" [level=2] [ref=e632]
            - paragraph [ref=e633]: Premium Polo T-Shirts
            - generic [ref=e634] [cursor=pointer]:
              - generic [ref=e635]: 
              - text: Add to cart
          - generic [ref=e636]:
            - heading "Rs. 1500" [level=2] [ref=e637]
            - paragraph [ref=e638]: Premium Polo T-Shirts
            - generic [ref=e639] [cursor=pointer]:
              - generic [ref=e640]: 
              - text: Add to cart
        - list [ref=e642]:
          - listitem [ref=e643]:
            - link " View Product" [ref=e644] [cursor=pointer]:
              - /url: /product_details/30
              - generic [ref=e645]: 
              - text: View Product
      - generic [ref=e647]:
        - generic [ref=e648]:
          - generic [ref=e649]:
            - img "ecommerce website products" [ref=e650]
            - heading "Rs. 850" [level=2] [ref=e651]
            - paragraph [ref=e652]: Pure Cotton Neon Green Tshirt
            - generic [ref=e653] [cursor=pointer]:
              - generic [ref=e654]: 
              - text: Add to cart
          - generic [ref=e655]:
            - heading "Rs. 850" [level=2] [ref=e656]
            - paragraph [ref=e657]: Pure Cotton Neon Green Tshirt
            - generic [ref=e658] [cursor=pointer]:
              - generic [ref=e659]: 
              - text: Add to cart
        - list [ref=e661]:
          - listitem [ref=e662]:
            - link " View Product" [ref=e663] [cursor=pointer]:
              - /url: /product_details/31
              - generic [ref=e664]: 
              - text: View Product
      - generic [ref=e666]:
        - generic [ref=e667]:
          - generic [ref=e668]:
            - img "ecommerce website products" [ref=e669]
            - heading "Rs. 799" [level=2] [ref=e670]
            - paragraph [ref=e671]: Soft Stretch Jeans
            - generic [ref=e672] [cursor=pointer]:
              - generic [ref=e673]: 
              - text: Add to cart
          - generic [ref=e674]:
            - heading "Rs. 799" [level=2] [ref=e675]
            - paragraph [ref=e676]: Soft Stretch Jeans
            - generic [ref=e677] [cursor=pointer]:
              - generic [ref=e678]: 
              - text: Add to cart
        - list [ref=e680]:
          - listitem [ref=e681]:
            - link " View Product" [ref=e682] [cursor=pointer]:
              - /url: /product_details/33
              - generic [ref=e683]: 
              - text: View Product
      - generic [ref=e685]:
        - generic [ref=e686]:
          - generic [ref=e687]:
            - img "ecommerce website products" [ref=e688]
            - heading "Rs. 1200" [level=2] [ref=e689]
            - paragraph [ref=e690]: Regular Fit Straight Jeans
            - generic [ref=e691] [cursor=pointer]:
              - generic [ref=e692]: 
              - text: Add to cart
          - generic [ref=e693]:
            - heading "Rs. 1200" [level=2] [ref=e694]
            - paragraph [ref=e695]: Regular Fit Straight Jeans
            - generic [ref=e696] [cursor=pointer]:
              - generic [ref=e697]: 
              - text: Add to cart
        - list [ref=e699]:
          - listitem [ref=e700]:
            - link " View Product" [ref=e701] [cursor=pointer]:
              - /url: /product_details/35
              - generic [ref=e702]: 
              - text: View Product
      - generic [ref=e704]:
        - generic [ref=e705]:
          - generic [ref=e706]:
            - img "ecommerce website products" [ref=e707]
            - heading "Rs. 1400" [level=2] [ref=e708]
            - paragraph [ref=e709]: Grunt Blue Slim Fit Jeans
            - generic [ref=e710] [cursor=pointer]:
              - generic [ref=e711]: 
              - text: Add to cart
          - generic [ref=e712]:
            - heading "Rs. 1400" [level=2] [ref=e713]
            - paragraph [ref=e714]: Grunt Blue Slim Fit Jeans
            - generic [ref=e715] [cursor=pointer]:
              - generic [ref=e716]: 
              - text: Add to cart
        - list [ref=e718]:
          - listitem [ref=e719]:
            - link " View Product" [ref=e720] [cursor=pointer]:
              - /url: /product_details/37
              - generic [ref=e721]: 
              - text: View Product
      - generic [ref=e723]:
        - generic [ref=e724]:
          - generic [ref=e725]:
            - img "ecommerce website products" [ref=e726]
            - heading "Rs. 2300" [level=2] [ref=e727]
            - paragraph [ref=e728]: Rose Pink Embroidered Maxi Dress
            - generic [ref=e729] [cursor=pointer]:
              - generic [ref=e730]: 
              - text: Add to cart
          - generic [ref=e731]:
            - heading "Rs. 2300" [level=2] [ref=e732]
            - paragraph [ref=e733]: Rose Pink Embroidered Maxi Dress
            - generic [ref=e734] [cursor=pointer]:
              - generic [ref=e735]: 
              - text: Add to cart
        - list [ref=e737]:
          - listitem [ref=e738]:
            - link " View Product" [ref=e739] [cursor=pointer]:
              - /url: /product_details/38
              - generic [ref=e740]: 
              - text: View Product
      - generic [ref=e742]:
        - generic [ref=e743]:
          - generic [ref=e744]:
            - img "ecommerce website products" [ref=e745]
            - heading "Rs. 3000" [level=2] [ref=e746]
            - paragraph [ref=e747]: Cotton Silk Hand Block Print Saree
            - generic [ref=e748] [cursor=pointer]:
              - generic [ref=e749]: 
              - text: Add to cart
          - generic [ref=e750]:
            - heading "Rs. 3000" [level=2] [ref=e751]
            - paragraph [ref=e752]: Cotton Silk Hand Block Print Saree
            - generic [ref=e753] [cursor=pointer]:
              - generic [ref=e754]: 
              - text: Add to cart
        - list [ref=e756]:
          - listitem [ref=e757]:
            - link " View Product" [ref=e758] [cursor=pointer]:
              - /url: /product_details/39
              - generic [ref=e759]: 
              - text: View Product
      - generic [ref=e761]:
        - generic [ref=e762]:
          - generic [ref=e763]:
            - img "ecommerce website products" [ref=e764]
            - heading "Rs. 3500" [level=2] [ref=e765]
            - paragraph [ref=e766]: Rust Red Linen Saree
            - generic [ref=e767] [cursor=pointer]:
              - generic [ref=e768]: 
              - text: Add to cart
          - generic [ref=e769]:
            - heading "Rs. 3500" [level=2] [ref=e770]
            - paragraph [ref=e771]: Rust Red Linen Saree
            - generic [ref=e772] [cursor=pointer]:
              - generic [ref=e773]: 
              - text: Add to cart
        - list [ref=e775]:
          - listitem [ref=e776]:
            - link " View Product" [ref=e777] [cursor=pointer]:
              - /url: /product_details/40
              - generic [ref=e778]: 
              - text: View Product
      - generic [ref=e780]:
        - generic [ref=e781]:
          - generic [ref=e782]:
            - img "ecommerce website products" [ref=e783]
            - heading "Rs. 5000" [level=2] [ref=e784]
            - paragraph [ref=e785]: Beautiful Peacock Blue Cotton Linen Saree
            - generic [ref=e786] [cursor=pointer]:
              - generic [ref=e787]: 
              - text: Add to cart
          - generic [ref=e788]:
            - heading "Rs. 5000" [level=2] [ref=e789]
            - paragraph [ref=e790]: Beautiful Peacock Blue Cotton Linen Saree
            - generic [ref=e791] [cursor=pointer]:
              - generic [ref=e792]: 
              - text: Add to cart
        - list [ref=e794]:
          - listitem [ref=e795]:
            - link " View Product" [ref=e796] [cursor=pointer]:
              - /url: /product_details/41
              - generic [ref=e797]: 
              - text: View Product
      - generic [ref=e799]:
        - generic [ref=e800]:
          - generic [ref=e801]:
            - img "ecommerce website products" [ref=e802]
            - heading "Rs. 1400" [level=2] [ref=e803]
            - paragraph [ref=e804]: Lace Top For Women
            - generic [ref=e805] [cursor=pointer]:
              - generic [ref=e806]: 
              - text: Add to cart
          - generic [ref=e807]:
            - heading "Rs. 1400" [level=2] [ref=e808]
            - paragraph [ref=e809]: Lace Top For Women
            - generic [ref=e810] [cursor=pointer]:
              - generic [ref=e811]: 
              - text: Add to cart
        - list [ref=e813]:
          - listitem [ref=e814]:
            - link " View Product" [ref=e815] [cursor=pointer]:
              - /url: /product_details/42
              - generic [ref=e816]: 
              - text: View Product
      - generic [ref=e818]:
        - generic [ref=e819]:
          - generic [ref=e820]:
            - img "ecommerce website products" [ref=e821]
            - heading "Rs. 1389" [level=2] [ref=e822]
            - paragraph [ref=e823]:
              - text: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - link "Apparel" [ref=e824] [cursor=pointer]:
                - img [ref=e826]
                - text: Apparel
            - generic [ref=e828] [cursor=pointer]:
              - generic [ref=e829]: 
              - text: Add to cart
          - generic [ref=e830]:
            - heading "Rs. 1389" [level=2] [ref=e831]
            - paragraph [ref=e832]: GRAPHIC DESIGN MEN T SHIRT - BLUE
            - generic [ref=e833] [cursor=pointer]:
              - generic [ref=e834]: 
              - text: Add to cart
        - list [ref=e836]:
          - listitem [ref=e837]:
            - link " View Product" [ref=e838] [cursor=pointer]:
              - /url: /product_details/43
              - generic [ref=e839]: 
              - text: View Product
  - insertion [ref=e841]
  - contentinfo [ref=e843]:
    - generic [ref=e848]:
      - heading "Subscription" [level=2] [ref=e849]
      - generic [ref=e850]:
        - textbox "Your email address" [ref=e851]
        - button "" [ref=e852] [cursor=pointer]:
          - generic [ref=e853]: 
        - paragraph [ref=e854]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e858]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  42  |     // 1. HOME
  43  |     // -------------------------
  44  |     await homePage.assertLoggedIn(user.name);
  45  | 
  46  |     // -------------------------
  47  |     // 2. PRODUCTS
  48  |     // -------------------------
  49  |     await homePage.goToProducts();
  50  |     await expect(shopPage).toHaveURL(/products/);
  51  | 
  52  |     await productsPage.hoverFirstProduct();
  53  |     await productsPage.addFirstProductToCart();
  54  |     await productsPage.waitForModal();
  55  |     await productsPage.goToCartFromModal();
  56  | 
  57  |     // -------------------------
  58  |     // 3. CART → CHECKOUT
  59  |     // -------------------------
  60  |     await cartPage.assertOnPage();
  61  | 
  62  |     await cartPage.proceedToCheckout();
  63  |     await expect(shopPage).toHaveURL(/checkout/, { timeout: 15000 });
  64  | 
  65  |     await checkoutPage.assertOnPage();
  66  | 
  67  |     await checkoutPage.verifyDeliveryAddress({
  68  |       firstName: user.firstName,
  69  |       lastName: user.lastName,
  70  |     });
  71  | 
  72  |     await expect(checkoutPage.placeOrderButton).toBeVisible({ timeout: 15000 });
  73  | 
  74  |     await checkoutPage.placeOrder();
  75  | 
  76  |     // -------------------------
  77  |     // 4. PAYMENT
  78  |     // -------------------------
  79  |     await expect(paymentPage.nameOnCard).toBeVisible({ timeout: 20000 });
  80  |     await expect(paymentPage.cardNumber).toBeVisible();
  81  |     await expect(paymentPage.cvc).toBeVisible();
  82  |     await expect(paymentPage.expiryMonth).toBeVisible();
  83  |     await expect(paymentPage.expiryYear).toBeVisible();
  84  |     await expect(paymentPage.payButton).toBeVisible();
  85  | 
  86  |     await paymentPage.fillCardDetails({
  87  |       name: `${user.firstName} ${user.lastName}`,
  88  |       number: '4111111111111111',
  89  |       cvc: '123',
  90  |       month: '12',
  91  |       year: '2028',
  92  |     });
  93  | 
  94  |     await paymentPage.payAndConfirmOrder();
  95  | 
  96  |     // -------------------------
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
> 142 |   await expect(productsPage.modalLocator).toBeVisible();
      |                                           ^ Error: expect(locator).toBeVisible() failed
  143 | 
  144 |   await productsPage.goToCartFromModal();
  145 | 
  146 |   await cartPage.assertOnPage();
  147 | });
  148 | test(
  149 |   'TC-SHOP-004 — Cart: removing a product updates the cart',
  150 |   async ({ page }) => {
  151 |     await epic('Shopping');
  152 | await feature('Cart');
  153 | await story('Remove product');
  154 | await severity(Severity.NORMAL);
  155 |     const cartPage = new CartPage(page);
  156 |     const productsPage = new ProductsPage(page);
  157 | 
  158 |     // 1. Ensure at least 1 product in cart (UI seed)
  159 |     await page.goto('/products');
  160 | 
  161 |     await productsPage.hoverFirstProduct();
  162 |     await productsPage.addFirstProductToCart();
  163 |     await productsPage.waitForModal();
  164 | 
  165 |     await productsPage.goToCartFromModal();
  166 | 
  167 |     // 2. Assert cart loaded
  168 |     await cartPage.assertOnPage();
  169 | 
  170 |     const initialRows = cartPage.cartRows;
  171 |     await expect(initialRows).toHaveCount(1);
  172 | 
  173 |     // 3. Delete first product
  174 |     const deleteButton = page.locator('#cart_info tbody tr').first().locator('a.cart_quantity_delete');
  175 | 
  176 |     await expect(deleteButton).toBeVisible();
  177 |     await deleteButton.click();
  178 | 
  179 |     // 4. Wait for row removal (IMPORTANT: avoid flaky timing)
  180 |     await expect(cartPage.cartRows).toHaveCount(0, { timeout: 10000 });
  181 | 
  182 |     // 5. Check empty cart message (if present)
  183 |     const emptyMessage = page.locator('text=Cart is empty');
  184 | 
  185 |     if (await emptyMessage.isVisible().catch(() => false)) {
  186 |       await expect(emptyMessage).toBeVisible();
  187 |     }
  188 |   }
  189 | );
  190 | 
  191 | test('TC-SHOP-005 — Product detail page shows correct data', async ({
  192 |   authenticatedShopPage,
  193 | }) => {
  194 |   await epic('Shopping');
  195 | await feature('Product Detail');
  196 | await story('View product info');
  197 | await severity(Severity.MINOR);
  198 |   const page = authenticatedShopPage;
  199 | 
  200 |   const homePage = new ShopHomePage(page);
  201 |   const productsPage = new ProductsPage(page);
  202 |   const productDetailPage = new ProductDetailPage(page);
  203 | 
  204 |   await homePage.goToProducts();
  205 | 
  206 |   await productsPage.openFirstProduct();
  207 | 
  208 |   await productDetailPage.assertOnPage();
  209 |   await productDetailPage.verifyProductInfo();
  210 | });
  211 | 
  212 | 
  213 | test('TC-SHOP-006 — API: GET products list', async ({ shopApiClient }) => {
  214 | 
  215 |   await epic('API');
  216 |   await feature('Products API');
  217 |   await story('List all products');
  218 |   await severity(Severity.CRITICAL);
  219 | 
  220 |   const response = await shopApiClient.getProducts();
  221 | 
  222 |   expect(response.responseCode).toBe(200);
  223 |   expect(response.products.length).toBeGreaterThan(0);
  224 | });
  225 | test('TC-SHOP-007 — API: POST /api/searchProduct returns matching results', async ({ request }) => {
  226 |   await epic('API');
  227 | await feature('Products API');
  228 | await story('Search products');
  229 | await severity(Severity.NORMAL);
  230 |   const keyword = 'top';
  231 | 
  232 |   const response = await request.post(
  233 |     'https://automationexercise.com/api/searchProduct',
  234 |     {
  235 |       form: {
  236 |         search_product: keyword,
  237 |       },
  238 |     }
  239 |   );
  240 | 
  241 |   expect(response.status()).toBe(200);
  242 | 
```