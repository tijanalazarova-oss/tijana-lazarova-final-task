# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-010 — Auth: redirect logged-in user
- Location: tests/finalTask.spec.ts:350:5

# Error details

```
Error: toBeVisible can be only used with Locator object, was called with undefined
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
            - text: Logged in as User1783272982120
  - generic [ref=e47]:
    - list [ref=e48]:
      - listitem [ref=e49] [cursor=pointer]
      - listitem [ref=e50] [cursor=pointer]
      - listitem [ref=e51] [cursor=pointer]
    - generic [ref=e52]:
      - generic:
        - generic [ref=e53]:
          - heading "AutomationExercise" [level=1] [ref=e54]
          - heading "Full-Fledged practice website for Automation Engineers" [level=2] [ref=e55]
          - paragraph [ref=e56]:
            - text: All QA engineers can use this website for automation practice and API testing either they are at beginner or advance level. This is for everybody to help them brush up their automation skills.
            - link "Automation training courses" [ref=e57] [cursor=pointer]:
              - img [ref=e59]
              - text: Automation training courses
          - link "Test Cases" [ref=e61] [cursor=pointer]:
            - /url: /test_cases
            - button "Test Cases" [ref=e62]
          - link "APIs list for practice" [ref=e63] [cursor=pointer]:
            - /url: /api_list
            - button "APIs list for practice" [ref=e64]
        - img "demo website for practice" [ref=e66]
    - link "" [ref=e67] [cursor=pointer]:
      - /url: "#slider-carousel"
      - generic [ref=e68]: 
    - link "" [ref=e69] [cursor=pointer]:
      - /url: "#slider-carousel"
      - generic [ref=e70]: 
  - generic [ref=e73]:
    - generic [ref=e75]:
      - heading "Category" [level=2] [ref=e76]
      - generic [ref=e77]:
        - heading " Women" [level=4] [ref=e80]:
          - link " Women" [ref=e81] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e83]: 
            - text: Women
        - heading " Men" [level=4] [ref=e86]:
          - link " Men" [ref=e87] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e89]: 
            - text: Men
        - heading " Kids" [level=4] [ref=e92]:
          - link " Kids" [ref=e93] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e95]: 
            - text: Kids
      - insertion [ref=e97]:
        - generic [ref=e100]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e102]: Discover more
          - link "Casual Apparel" [ref=e103] [cursor=pointer]:
            - generic "Casual Apparel" [ref=e104]
            - img [ref=e106]
          - link "Automation practice website" [ref=e108] [cursor=pointer]:
            - generic "Automation practice website" [ref=e109]
            - img [ref=e111]
          - link "Test case management" [ref=e113] [cursor=pointer]:
            - generic "Test case management" [ref=e114]
            - img [ref=e116]
          - link "Development Tools" [ref=e118] [cursor=pointer]:
            - generic "Development Tools" [ref=e119]
            - img [ref=e121]
          - link "Textiles & Nonwovens" [ref=e123] [cursor=pointer]:
            - generic "Textiles & Nonwovens" [ref=e124]
            - img [ref=e126]
          - link "T-Shirts" [ref=e128] [cursor=pointer]:
            - generic "T-Shirts" [ref=e129]
            - img [ref=e131]
          - link "Web design services" [ref=e133] [cursor=pointer]:
            - generic "Web design services" [ref=e134]
            - img [ref=e136]
          - link "Software" [ref=e138] [cursor=pointer]:
            - generic "Software" [ref=e139]
            - img [ref=e141]
      - generic [ref=e143]:
        - heading "Brands" [level=2] [ref=e144]
        - list [ref=e146]:
          - listitem [ref=e147]:
            - link "(6) Polo" [ref=e148] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e149]: (6)
              - text: Polo
          - listitem [ref=e150]:
            - link "(5) H&M" [ref=e151] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e152]: (5)
              - text: H&M
          - listitem [ref=e153]:
            - link "(5) Madame" [ref=e154] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e155]: (5)
              - text: Madame
          - listitem [ref=e156]:
            - link "(3) Mast & Harbour" [ref=e157] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e158]: (3)
              - text: Mast & Harbour
          - listitem [ref=e159]:
            - link "(4) Babyhug" [ref=e160] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e161]: (4)
              - text: Babyhug
          - listitem [ref=e162]:
            - link "(3) Allen Solly Junior" [ref=e163] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e164]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e165]:
            - link "(3) Kookie Kids" [ref=e166] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e167]: (3)
              - text: Kookie Kids
          - listitem [ref=e168]:
            - link "(5) Biba" [ref=e169] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e170]: (5)
              - text: Biba
    - generic [ref=e171]:
      - generic [ref=e172]:
        - heading "Features Items" [level=2] [ref=e173]
        - generic [ref=e175]:
          - generic [ref=e176]:
            - generic [ref=e177]:
              - img "ecommerce website products" [ref=e178]
              - heading "Rs. 500" [level=2] [ref=e179]
              - paragraph [ref=e180]: Blue Top
              - generic [ref=e181] [cursor=pointer]:
                - generic [ref=e182]: 
                - text: Add to cart
            - generic [ref=e183]:
              - heading "Rs. 500" [level=2] [ref=e184]
              - paragraph [ref=e185]: Blue Top
              - generic [ref=e186] [cursor=pointer]:
                - generic [ref=e187]: 
                - text: Add to cart
          - list [ref=e189]:
            - listitem [ref=e190]:
              - link " View Product" [ref=e191] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e192]: 
                - text: View Product
        - generic [ref=e194]:
          - generic [ref=e195]:
            - generic [ref=e196]:
              - img "ecommerce website products" [ref=e197]
              - heading "Rs. 400" [level=2] [ref=e198]
              - paragraph [ref=e199]:
                - text: Men
                - link "Tshirt" [ref=e200] [cursor=pointer]:
                  - /url: "#"
                  - img [ref=e201]
                  - text: Tshirt
              - generic [ref=e203] [cursor=pointer]:
                - generic [ref=e204]: 
                - text: Add to cart
            - generic [ref=e205]:
              - heading "Rs. 400" [level=2] [ref=e206]
              - paragraph [ref=e207]: Men Tshirt
              - generic [ref=e208] [cursor=pointer]:
                - generic [ref=e209]: 
                - text: Add to cart
          - list [ref=e211]:
            - listitem [ref=e212]:
              - link " View Product" [ref=e213] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e214]: 
                - text: View Product
        - generic [ref=e216]:
          - generic [ref=e217]:
            - generic [ref=e218]:
              - img "ecommerce website products" [ref=e219]
              - heading "Rs. 1000" [level=2] [ref=e220]
              - paragraph [ref=e221]:
                - text: Sleeveless
                - link "Dress" [ref=e222] [cursor=pointer]:
                  - /url: "#"
                  - img [ref=e223]
                  - text: Dress
              - generic [ref=e225] [cursor=pointer]:
                - generic [ref=e226]: 
                - text: Add to cart
            - generic [ref=e227]:
              - heading "Rs. 1000" [level=2] [ref=e228]
              - paragraph [ref=e229]: Sleeveless Dress
              - generic [ref=e230] [cursor=pointer]:
                - generic [ref=e231]: 
                - text: Add to cart
          - list [ref=e233]:
            - listitem [ref=e234]:
              - link " View Product" [ref=e235] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=e236]: 
                - text: View Product
        - generic [ref=e238]:
          - generic [ref=e239]:
            - generic [ref=e240]:
              - img "ecommerce website products" [ref=e241]
              - heading "Rs. 1500" [level=2] [ref=e242]
              - paragraph [ref=e243]: Stylish Dress
              - generic [ref=e244] [cursor=pointer]:
                - generic [ref=e245]: 
                - text: Add to cart
            - generic [ref=e246]:
              - heading "Rs. 1500" [level=2] [ref=e247]
              - paragraph [ref=e248]: Stylish Dress
              - generic [ref=e249] [cursor=pointer]:
                - generic [ref=e250]: 
                - text: Add to cart
          - list [ref=e252]:
            - listitem [ref=e253]:
              - link " View Product" [ref=e254] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=e255]: 
                - text: View Product
        - generic [ref=e257]:
          - generic [ref=e258]:
            - generic [ref=e259]:
              - img "ecommerce website products" [ref=e260]
              - heading "Rs. 600" [level=2] [ref=e261]
              - paragraph [ref=e262]: Winter Top
              - generic [ref=e263] [cursor=pointer]:
                - generic [ref=e264]: 
                - text: Add to cart
            - generic [ref=e265]:
              - heading "Rs. 600" [level=2] [ref=e266]
              - paragraph [ref=e267]: Winter Top
              - generic [ref=e268] [cursor=pointer]:
                - generic [ref=e269]: 
                - text: Add to cart
          - list [ref=e271]:
            - listitem [ref=e272]:
              - link " View Product" [ref=e273] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e274]: 
                - text: View Product
        - generic [ref=e276]:
          - generic [ref=e277]:
            - generic [ref=e278]:
              - img "ecommerce website products" [ref=e279]
              - heading "Rs. 400" [level=2] [ref=e280]
              - paragraph [ref=e281]: Summer White Top
              - generic [ref=e282] [cursor=pointer]:
                - generic [ref=e283]: 
                - text: Add to cart
            - generic [ref=e284]:
              - heading "Rs. 400" [level=2] [ref=e285]
              - paragraph [ref=e286]: Summer White Top
              - generic [ref=e287] [cursor=pointer]:
                - generic [ref=e288]: 
                - text: Add to cart
          - list [ref=e290]:
            - listitem [ref=e291]:
              - link " View Product" [ref=e292] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=e293]: 
                - text: View Product
        - generic [ref=e295]:
          - generic [ref=e296]:
            - generic [ref=e297]:
              - img "ecommerce website products" [ref=e298]
              - heading "Rs. 1000" [level=2] [ref=e299]
              - paragraph [ref=e300]: Madame Top For Women
              - generic [ref=e301] [cursor=pointer]:
                - generic [ref=e302]: 
                - text: Add to cart
            - generic [ref=e303]:
              - heading "Rs. 1000" [level=2] [ref=e304]
              - paragraph [ref=e305]: Madame Top For Women
              - generic [ref=e306] [cursor=pointer]:
                - generic [ref=e307]: 
                - text: Add to cart
          - list [ref=e309]:
            - listitem [ref=e310]:
              - link " View Product" [ref=e311] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=e312]: 
                - text: View Product
        - generic [ref=e314]:
          - generic [ref=e315]:
            - generic [ref=e316]:
              - img "ecommerce website products" [ref=e317]
              - heading "Rs. 700" [level=2] [ref=e318]
              - paragraph [ref=e319]: Fancy Green Top
              - generic [ref=e320] [cursor=pointer]:
                - generic [ref=e321]: 
                - text: Add to cart
            - generic [ref=e322]:
              - heading "Rs. 700" [level=2] [ref=e323]
              - paragraph [ref=e324]: Fancy Green Top
              - generic [ref=e325] [cursor=pointer]:
                - generic [ref=e326]: 
                - text: Add to cart
          - list [ref=e328]:
            - listitem [ref=e329]:
              - link " View Product" [ref=e330] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e331]: 
                - text: View Product
        - generic [ref=e333]:
          - generic [ref=e334]:
            - generic [ref=e335]:
              - img "ecommerce website products" [ref=e336]
              - heading "Rs. 499" [level=2] [ref=e337]
              - paragraph [ref=e338]:
                - text: Sleeves Printed Top - White
                - link "Internet & Telecom" [ref=e339] [cursor=pointer]:
                  - img [ref=e341]
                  - text: Internet & Telecom
              - generic [ref=e343] [cursor=pointer]:
                - generic [ref=e344]: 
                - text: Add to cart
            - generic [ref=e345]:
              - heading "Rs. 499" [level=2] [ref=e346]
              - paragraph [ref=e347]: Sleeves Printed Top - White
              - generic [ref=e348] [cursor=pointer]:
                - generic [ref=e349]: 
                - text: Add to cart
          - list [ref=e351]:
            - listitem [ref=e352]:
              - link " View Product" [ref=e353] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=e354]: 
                - text: View Product
        - generic [ref=e356]:
          - generic [ref=e357]:
            - generic [ref=e358]:
              - img "ecommerce website products" [ref=e359]
              - heading "Rs. 359" [level=2] [ref=e360]
              - paragraph [ref=e361]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e362] [cursor=pointer]:
                - generic [ref=e363]: 
                - text: Add to cart
            - generic [ref=e364]:
              - heading "Rs. 359" [level=2] [ref=e365]
              - paragraph [ref=e366]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e367] [cursor=pointer]:
                - generic [ref=e368]: 
                - text: Add to cart
          - list [ref=e370]:
            - listitem [ref=e371]:
              - link " View Product" [ref=e372] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=e373]: 
                - text: View Product
        - generic [ref=e375]:
          - generic [ref=e376]:
            - generic [ref=e377]:
              - img "ecommerce website products" [ref=e378]
              - heading "Rs. 278" [level=2] [ref=e379]
              - paragraph [ref=e380]: Frozen Tops For Kids
              - generic [ref=e381] [cursor=pointer]:
                - generic [ref=e382]: 
                - text: Add to cart
            - generic [ref=e383]:
              - heading "Rs. 278" [level=2] [ref=e384]
              - paragraph [ref=e385]: Frozen Tops For Kids
              - generic [ref=e386] [cursor=pointer]:
                - generic [ref=e387]: 
                - text: Add to cart
          - list [ref=e389]:
            - listitem [ref=e390]:
              - link " View Product" [ref=e391] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e392]: 
                - text: View Product
        - generic [ref=e394]:
          - generic [ref=e395]:
            - generic [ref=e396]:
              - img "ecommerce website products" [ref=e397]
              - heading "Rs. 679" [level=2] [ref=e398]
              - paragraph [ref=e399]: Full Sleeves Top Cherry - Pink
              - generic [ref=e400] [cursor=pointer]:
                - generic [ref=e401]: 
                - text: Add to cart
            - generic [ref=e402]:
              - heading "Rs. 679" [level=2] [ref=e403]
              - paragraph [ref=e404]: Full Sleeves Top Cherry - Pink
              - generic [ref=e405] [cursor=pointer]:
                - generic [ref=e406]: 
                - text: Add to cart
          - list [ref=e408]:
            - listitem [ref=e409]:
              - link " View Product" [ref=e410] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e411]: 
                - text: View Product
        - generic [ref=e413]:
          - generic [ref=e414]:
            - generic [ref=e415]:
              - img "ecommerce website products" [ref=e416]
              - heading "Rs. 315" [level=2] [ref=e417]
              - paragraph [ref=e418]: Printed Off Shoulder Top - White
              - generic [ref=e419] [cursor=pointer]:
                - generic [ref=e420]: 
                - text: Add to cart
            - generic [ref=e421]:
              - heading "Rs. 315" [level=2] [ref=e422]
              - paragraph [ref=e423]: Printed Off Shoulder Top - White
              - generic [ref=e424] [cursor=pointer]:
                - generic [ref=e425]: 
                - text: Add to cart
          - list [ref=e427]:
            - listitem [ref=e428]:
              - link " View Product" [ref=e429] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e430]: 
                - text: View Product
        - generic [ref=e432]:
          - generic [ref=e433]:
            - generic [ref=e434]:
              - img "ecommerce website products" [ref=e435]
              - heading "Rs. 478" [level=2] [ref=e436]
              - paragraph [ref=e437]:
                - text: Sleeves Top and Short - Blue & Pink
                - link "Quality assurance consulting" [ref=e438] [cursor=pointer]:
                  - img [ref=e440]
                  - text: Quality assurance consulting
              - generic [ref=e442] [cursor=pointer]:
                - generic [ref=e443]: 
                - text: Add to cart
            - generic [ref=e444]:
              - heading "Rs. 478" [level=2] [ref=e445]
              - paragraph [ref=e446]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e447] [cursor=pointer]:
                - generic [ref=e448]: 
                - text: Add to cart
          - list [ref=e450]:
            - listitem [ref=e451]:
              - link " View Product" [ref=e452] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e453]: 
                - text: View Product
        - generic [ref=e455]:
          - generic [ref=e456]:
            - generic [ref=e457]:
              - img "ecommerce website products" [ref=e458]
              - heading "Rs. 1200" [level=2] [ref=e459]
              - paragraph [ref=e460]: Little Girls Mr. Panda Shirt
              - generic [ref=e461] [cursor=pointer]:
                - generic [ref=e462]: 
                - text: Add to cart
            - generic [ref=e463]:
              - heading "Rs. 1200" [level=2] [ref=e464]
              - paragraph [ref=e465]: Little Girls Mr. Panda Shirt
              - generic [ref=e466] [cursor=pointer]:
                - generic [ref=e467]: 
                - text: Add to cart
          - list [ref=e469]:
            - listitem [ref=e470]:
              - link " View Product" [ref=e471] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=e472]: 
                - text: View Product
        - generic [ref=e474]:
          - generic [ref=e475]:
            - generic [ref=e476]:
              - img "ecommerce website products" [ref=e477]
              - heading "Rs. 1050" [level=2] [ref=e478]
              - paragraph [ref=e479]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e480] [cursor=pointer]:
                - generic [ref=e481]: 
                - text: Add to cart
            - generic [ref=e482]:
              - heading "Rs. 1050" [level=2] [ref=e483]
              - paragraph [ref=e484]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e485] [cursor=pointer]:
                - generic [ref=e486]: 
                - text: Add to cart
          - list [ref=e488]:
            - listitem [ref=e489]:
              - link " View Product" [ref=e490] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e491]: 
                - text: View Product
        - generic [ref=e493]:
          - generic [ref=e494]:
            - generic [ref=e495]:
              - img "ecommerce website products" [ref=e496]
              - heading "Rs. 1190" [level=2] [ref=e497]
              - paragraph [ref=e498]: Cotton Mull Embroidered Dress
              - generic [ref=e499] [cursor=pointer]:
                - generic [ref=e500]: 
                - text: Add to cart
            - generic [ref=e501]:
              - heading "Rs. 1190" [level=2] [ref=e502]
              - paragraph [ref=e503]: Cotton Mull Embroidered Dress
              - generic [ref=e504] [cursor=pointer]:
                - generic [ref=e505]: 
                - text: Add to cart
          - list [ref=e507]:
            - listitem [ref=e508]:
              - link " View Product" [ref=e509] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e510]: 
                - text: View Product
        - generic [ref=e512]:
          - generic [ref=e513]:
            - generic [ref=e514]:
              - img "ecommerce website products" [ref=e515]
              - heading "Rs. 1530" [level=2] [ref=e516]
              - paragraph [ref=e517]: Blue Cotton Indie Mickey Dress
              - generic [ref=e518] [cursor=pointer]:
                - generic [ref=e519]: 
                - text: Add to cart
            - generic [ref=e520]:
              - heading "Rs. 1530" [level=2] [ref=e521]
              - paragraph [ref=e522]: Blue Cotton Indie Mickey Dress
              - generic [ref=e523] [cursor=pointer]:
                - generic [ref=e524]: 
                - text: Add to cart
          - list [ref=e526]:
            - listitem [ref=e527]:
              - link " View Product" [ref=e528] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e529]: 
                - text: View Product
        - generic [ref=e531]:
          - generic [ref=e532]:
            - generic [ref=e533]:
              - img "ecommerce website products" [ref=e534]
              - heading "Rs. 1600" [level=2] [ref=e535]
              - paragraph [ref=e536]:
                - text: Long Maxi Tulle Fancy Dress Up Outfits -Pink
                - link "API testing tools" [ref=e537] [cursor=pointer]:
                  - img [ref=e539]
                  - text: API testing tools
              - generic [ref=e541] [cursor=pointer]:
                - generic [ref=e542]: 
                - text: Add to cart
            - generic [ref=e543]:
              - heading "Rs. 1600" [level=2] [ref=e544]
              - paragraph [ref=e545]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e546] [cursor=pointer]:
                - generic [ref=e547]: 
                - text: Add to cart
          - list [ref=e549]:
            - listitem [ref=e550]:
              - link " View Product" [ref=e551] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e552]: 
                - text: View Product
        - generic [ref=e554]:
          - generic [ref=e555]:
            - generic [ref=e556]:
              - img "ecommerce website products" [ref=e557]
              - heading "Rs. 1100" [level=2] [ref=e558]
              - paragraph [ref=e559]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e560] [cursor=pointer]:
                - generic [ref=e561]: 
                - text: Add to cart
            - generic [ref=e562]:
              - heading "Rs. 1100" [level=2] [ref=e563]
              - paragraph [ref=e564]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e565] [cursor=pointer]:
                - generic [ref=e566]: 
                - text: Add to cart
          - list [ref=e568]:
            - listitem [ref=e569]:
              - link " View Product" [ref=e570] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e571]: 
                - text: View Product
        - generic [ref=e573]:
          - generic [ref=e574]:
            - generic [ref=e575]:
              - img "ecommerce website products" [ref=e576]
              - heading "Rs. 849" [level=2] [ref=e577]
              - paragraph [ref=e578]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e579] [cursor=pointer]:
                - generic [ref=e580]: 
                - text: Add to cart
            - generic [ref=e581]:
              - heading "Rs. 849" [level=2] [ref=e582]
              - paragraph [ref=e583]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e584] [cursor=pointer]:
                - generic [ref=e585]: 
                - text: Add to cart
          - list [ref=e587]:
            - listitem [ref=e588]:
              - link " View Product" [ref=e589] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e590]: 
                - text: View Product
        - generic [ref=e592]:
          - generic [ref=e593]:
            - generic [ref=e594]:
              - img "ecommerce website products" [ref=e595]
              - heading "Rs. 1299" [level=2] [ref=e596]
              - paragraph [ref=e597]:
                - text: Pure Cotton V-Neck
                - link "T-Shirt" [ref=e598] [cursor=pointer]:
                  - /url: "#"
                  - img [ref=e599]
                  - text: T-Shirt
              - generic [ref=e601] [cursor=pointer]:
                - generic [ref=e602]: 
                - text: Add to cart
            - generic [ref=e603]:
              - heading "Rs. 1299" [level=2] [ref=e604]
              - paragraph [ref=e605]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e606] [cursor=pointer]:
                - generic [ref=e607]: 
                - text: Add to cart
          - list [ref=e609]:
            - listitem [ref=e610]:
              - link " View Product" [ref=e611] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e612]: 
                - text: View Product
        - generic [ref=e614]:
          - generic [ref=e615]:
            - generic [ref=e616]:
              - img "ecommerce website products" [ref=e617]
              - heading "Rs. 1000" [level=2] [ref=e618]
              - paragraph [ref=e619]: Green Side Placket Detail T-Shirt
              - generic [ref=e620] [cursor=pointer]:
                - generic [ref=e621]: 
                - text: Add to cart
            - generic [ref=e622]:
              - heading "Rs. 1000" [level=2] [ref=e623]
              - paragraph [ref=e624]: Green Side Placket Detail T-Shirt
              - generic [ref=e625] [cursor=pointer]:
                - generic [ref=e626]: 
                - text: Add to cart
          - list [ref=e628]:
            - listitem [ref=e629]:
              - link " View Product" [ref=e630] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e631]: 
                - text: View Product
        - generic [ref=e633]:
          - generic [ref=e634]:
            - generic [ref=e635]:
              - img "ecommerce website products" [ref=e636]
              - heading "Rs. 1500" [level=2] [ref=e637]
              - paragraph [ref=e638]: Premium Polo T-Shirts
              - generic [ref=e639] [cursor=pointer]:
                - generic [ref=e640]: 
                - text: Add to cart
            - generic [ref=e641]:
              - heading "Rs. 1500" [level=2] [ref=e642]
              - paragraph [ref=e643]: Premium Polo T-Shirts
              - generic [ref=e644] [cursor=pointer]:
                - generic [ref=e645]: 
                - text: Add to cart
          - list [ref=e647]:
            - listitem [ref=e648]:
              - link " View Product" [ref=e649] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e650]: 
                - text: View Product
        - generic [ref=e652]:
          - generic [ref=e653]:
            - generic [ref=e654]:
              - img "ecommerce website products" [ref=e655]
              - heading "Rs. 850" [level=2] [ref=e656]
              - paragraph [ref=e657]: Pure Cotton Neon Green Tshirt
              - generic [ref=e658] [cursor=pointer]:
                - generic [ref=e659]: 
                - text: Add to cart
            - generic [ref=e660]:
              - heading "Rs. 850" [level=2] [ref=e661]
              - paragraph [ref=e662]: Pure Cotton Neon Green Tshirt
              - generic [ref=e663] [cursor=pointer]:
                - generic [ref=e664]: 
                - text: Add to cart
          - list [ref=e666]:
            - listitem [ref=e667]:
              - link " View Product" [ref=e668] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e669]: 
                - text: View Product
        - generic [ref=e671]:
          - generic [ref=e672]:
            - generic [ref=e673]:
              - img "ecommerce website products" [ref=e674]
              - heading "Rs. 799" [level=2] [ref=e675]
              - paragraph [ref=e676]: Soft Stretch Jeans
              - generic [ref=e677] [cursor=pointer]:
                - generic [ref=e678]: 
                - text: Add to cart
            - generic [ref=e679]:
              - heading "Rs. 799" [level=2] [ref=e680]
              - paragraph [ref=e681]: Soft Stretch Jeans
              - generic [ref=e682] [cursor=pointer]:
                - generic [ref=e683]: 
                - text: Add to cart
          - list [ref=e685]:
            - listitem [ref=e686]:
              - link " View Product" [ref=e687] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e688]: 
                - text: View Product
        - generic [ref=e690]:
          - generic [ref=e691]:
            - generic [ref=e692]:
              - img "ecommerce website products" [ref=e693]
              - heading "Rs. 1200" [level=2] [ref=e694]
              - paragraph [ref=e695]: Regular Fit Straight Jeans
              - generic [ref=e696] [cursor=pointer]:
                - generic [ref=e697]: 
                - text: Add to cart
            - generic [ref=e698]:
              - heading "Rs. 1200" [level=2] [ref=e699]
              - paragraph [ref=e700]: Regular Fit Straight Jeans
              - generic [ref=e701] [cursor=pointer]:
                - generic [ref=e702]: 
                - text: Add to cart
          - list [ref=e704]:
            - listitem [ref=e705]:
              - link " View Product" [ref=e706] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e707]: 
                - text: View Product
        - generic [ref=e709]:
          - generic [ref=e710]:
            - generic [ref=e711]:
              - img "ecommerce website products" [ref=e712]
              - heading "Rs. 1400" [level=2] [ref=e713]
              - paragraph [ref=e714]: Grunt Blue Slim Fit Jeans
              - generic [ref=e715] [cursor=pointer]:
                - generic [ref=e716]: 
                - text: Add to cart
            - generic [ref=e717]:
              - heading "Rs. 1400" [level=2] [ref=e718]
              - paragraph [ref=e719]: Grunt Blue Slim Fit Jeans
              - generic [ref=e720] [cursor=pointer]:
                - generic [ref=e721]: 
                - text: Add to cart
          - list [ref=e723]:
            - listitem [ref=e724]:
              - link " View Product" [ref=e725] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e726]: 
                - text: View Product
        - generic [ref=e728]:
          - generic [ref=e729]:
            - generic [ref=e730]:
              - img "ecommerce website products" [ref=e731]
              - heading "Rs. 2300" [level=2] [ref=e732]
              - paragraph [ref=e733]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e734] [cursor=pointer]:
                - generic [ref=e735]: 
                - text: Add to cart
            - generic [ref=e736]:
              - heading "Rs. 2300" [level=2] [ref=e737]
              - paragraph [ref=e738]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e739] [cursor=pointer]:
                - generic [ref=e740]: 
                - text: Add to cart
          - list [ref=e742]:
            - listitem [ref=e743]:
              - link " View Product" [ref=e744] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e745]: 
                - text: View Product
        - generic [ref=e747]:
          - generic [ref=e748]:
            - generic [ref=e749]:
              - img "ecommerce website products" [ref=e750]
              - heading "Rs. 3000" [level=2] [ref=e751]
              - paragraph [ref=e752]: Cotton Silk Hand Block Print Saree
              - generic [ref=e753] [cursor=pointer]:
                - generic [ref=e754]: 
                - text: Add to cart
            - generic [ref=e755]:
              - heading "Rs. 3000" [level=2] [ref=e756]
              - paragraph [ref=e757]: Cotton Silk Hand Block Print Saree
              - generic [ref=e758] [cursor=pointer]:
                - generic [ref=e759]: 
                - text: Add to cart
          - list [ref=e761]:
            - listitem [ref=e762]:
              - link " View Product" [ref=e763] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e764]: 
                - text: View Product
        - generic [ref=e766]:
          - generic [ref=e767]:
            - generic [ref=e768]:
              - img "ecommerce website products" [ref=e769]
              - heading "Rs. 3500" [level=2] [ref=e770]
              - paragraph [ref=e771]: Rust Red Linen Saree
              - generic [ref=e772] [cursor=pointer]:
                - generic [ref=e773]: 
                - text: Add to cart
            - generic [ref=e774]:
              - heading "Rs. 3500" [level=2] [ref=e775]
              - paragraph [ref=e776]: Rust Red Linen Saree
              - generic [ref=e777] [cursor=pointer]:
                - generic [ref=e778]: 
                - text: Add to cart
          - list [ref=e780]:
            - listitem [ref=e781]:
              - link " View Product" [ref=e782] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e783]: 
                - text: View Product
        - generic [ref=e785]:
          - generic [ref=e786]:
            - generic [ref=e787]:
              - img "ecommerce website products" [ref=e788]
              - heading "Rs. 5000" [level=2] [ref=e789]
              - paragraph [ref=e790]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e791] [cursor=pointer]:
                - generic [ref=e792]: 
                - text: Add to cart
            - generic [ref=e793]:
              - heading "Rs. 5000" [level=2] [ref=e794]
              - paragraph [ref=e795]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e796] [cursor=pointer]:
                - generic [ref=e797]: 
                - text: Add to cart
          - list [ref=e799]:
            - listitem [ref=e800]:
              - link " View Product" [ref=e801] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e802]: 
                - text: View Product
        - generic [ref=e804]:
          - generic [ref=e805]:
            - generic [ref=e806]:
              - img "ecommerce website products" [ref=e807]
              - heading "Rs. 1400" [level=2] [ref=e808]
              - paragraph [ref=e809]: Lace Top For Women
              - generic [ref=e810] [cursor=pointer]:
                - generic [ref=e811]: 
                - text: Add to cart
            - generic [ref=e812]:
              - heading "Rs. 1400" [level=2] [ref=e813]
              - paragraph [ref=e814]: Lace Top For Women
              - generic [ref=e815] [cursor=pointer]:
                - generic [ref=e816]: 
                - text: Add to cart
          - list [ref=e818]:
            - listitem [ref=e819]:
              - link " View Product" [ref=e820] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e821]: 
                - text: View Product
        - generic [ref=e823]:
          - generic [ref=e824]:
            - generic [ref=e825]:
              - img "ecommerce website products" [ref=e826]
              - heading "Rs. 1389" [level=2] [ref=e827]
              - paragraph [ref=e828]:
                - text: GRAPHIC DESIGN MEN T SHIRT - BLUE
                - link "Software testing services" [ref=e829] [cursor=pointer]:
                  - img [ref=e831]
                  - text: Software testing services
              - generic [ref=e833] [cursor=pointer]:
                - generic [ref=e834]: 
                - text: Add to cart
            - generic [ref=e835]:
              - heading "Rs. 1389" [level=2] [ref=e836]
              - paragraph [ref=e837]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e838] [cursor=pointer]:
                - generic [ref=e839]: 
                - text: Add to cart
          - list [ref=e841]:
            - listitem [ref=e842]:
              - link " View Product" [ref=e843] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e844]: 
                - text: View Product
      - generic [ref=e845]:
        - heading "recommended items" [level=2] [ref=e846]
        - generic [ref=e847]:
          - generic [ref=e848]:
            - text:   
            - generic:
              - generic [ref=e852]:
                - img "ecommerce website products" [ref=e853]
                - heading "Rs. 1500" [level=2] [ref=e854]
                - paragraph [ref=e855]: Stylish Dress
                - generic [ref=e856] [cursor=pointer]:
                  - generic [ref=e857]: 
                  - text: Add to cart
              - generic [ref=e861]:
                - img "ecommerce website products" [ref=e862]
                - heading "Rs. 600" [level=2] [ref=e863]
                - paragraph [ref=e864]: Winter Top
                - generic [ref=e865] [cursor=pointer]:
                  - generic [ref=e866]: 
                  - text: Add to cart
              - generic [ref=e870]:
                - img "ecommerce website products" [ref=e871]
                - heading "Rs. 400" [level=2] [ref=e872]
                - paragraph [ref=e873]: Summer White Top
                - generic [ref=e874] [cursor=pointer]:
                  - generic [ref=e875]: 
                  - text: Add to cart
          - link "" [ref=e876] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
            - generic [ref=e877]: 
          - link "" [ref=e878] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
            - generic [ref=e879]: 
  - insertion [ref=e881]
  - contentinfo [ref=e883]:
    - generic [ref=e888]:
      - heading "Subscription" [level=2] [ref=e889]
      - generic [ref=e890]:
        - textbox "Your email address" [ref=e891]
        - button "" [ref=e892] [cursor=pointer]:
          - generic [ref=e893]: 
        - paragraph [ref=e894]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e898]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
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
  298 |   );
  299 | 
  300 |   expect(response.status()).toBe(200); // ⚠️ IMPORTANT: this API STILL returns 200 HTTP even on errors
  301 | 
  302 |   const body = await response.json();
  303 | 
  304 |   const data = typeof body === 'string' ? JSON.parse(body) : body;
  305 | 
  306 |   // 1. API-level error code (real validation)
  307 |   expect(data.responseCode).toBe(400);
  308 | 
  309 |   // 2. message validation
  310 |   expect(data.message).toBeDefined();
  311 |   expect(typeof data.message).toBe('string');
  312 |   expect(data.message.length).toBeGreaterThan(0);
  313 | 
  314 |   // Optional stronger check (if message format is stable)
  315 |   expect(data.message.toLowerCase()).toContain('search');
  316 | });
  317 | test('TC-SHOP-009 — Subscription: subscribing from footer shows success message', async ({
  318 |   page,
  319 | }) => {
  320 |   await epic('Marketing');
  321 | await feature('Newsletter');
  322 | await story('Footer subscription');
  323 | await severity(Severity.MINOR);
  324 | 
  325 |   // 1. Go to home page
  326 |   await page.goto('https://automationexercise.com');
  327 | 
  328 |   // 2. Scroll to footer subscription section
  329 |   const subscriptionText = page.getByText('Subscription');
  330 |   await subscriptionText.scrollIntoViewIfNeeded();
  331 | 
  332 |   // 3. Fill email
  333 |   const email = `test_${Date.now()}@mail.com`;
  334 | 
  335 |   const input = page.locator('#susbscribe_email'); // ⚠️ site typo is intentional
  336 |   await expect(input).toBeVisible();
  337 | 
  338 |   await input.fill(email);
  339 | 
  340 |   // 4. Click subscribe button
  341 |   const button = page.locator('#subscribe');
  342 |   await button.click();
  343 | 
  344 |   // 5. Verify success message
  345 |   const successMessage = page.locator('#success-subscribe');
  346 | 
  347 |   await expect(successMessage).toBeVisible();
  348 |   await expect(successMessage).toContainText('You have been successfully subscribed!');
  349 | });
  350 | test('TC-SHOP-010 — Auth: redirect logged-in user', async ({ authenticatedShopPage, user }) => {
  351 |   await epic('Auth');
  352 |   await feature('Session');
  353 |   await story('Redirect logged-in user');
  354 |   await severity(Severity.MINOR);
  355 | 
  356 |   const page = authenticatedShopPage;
  357 | 
  358 |   const homePage = new ShopHomePage(page);
  359 | 
  360 |   // -------------------------
  361 |   // Redirect after login
  362 |   // -------------------------
  363 |   await page.waitForURL('/', { timeout: 15000 });
  364 | 
  365 |   // UI confirmation (logged-in state)
> 366 |   await expect(homePage.loggedInBanner).toBeVisible();
      |                                         ^ Error: toBeVisible can be only used with Locator object, was called with undefined
  367 | 
  368 |   // -------------------------
  369 |   // Footer subscription (bonus but required pattern)
  370 |   // -------------------------
  371 |   await page.locator('input#susbscribe_email').fill('test@test.com');
  372 |   await page.locator('#subscribe').click();
  373 | 
  374 |   await expect(
  375 |     page.getByText(/you have been successfully subscribed/i)
  376 |   ).toBeVisible();
  377 | });
  378 | 
```