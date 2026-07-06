# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finalTask.spec.ts >> TC-SHOP-003 — Cart: add multiple products
- Location: tests/finalTask.spec.ts:126:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForResponse: Test timeout of 30000ms exceeded.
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
            - text: Logged in as User1783274503661
  - generic [ref=e44]:
    - img "Website for practice" [ref=e45]
    - textbox "Search Product" [ref=e46]
    - button "" [ref=e47] [cursor=pointer]:
      - generic [ref=e48]: 
  - generic [ref=e49]:
    - generic [ref=e51]:
      - generic [ref=e52]:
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
          - generic:
            - insertion:
              - iframe [ref=e75]:
                
          - generic [ref=e76]:
            - heading "Brands" [level=2] [ref=e77]:
              - link "Brands" [ref=e78] [cursor=pointer]:
                - /url: "#"
                - img [ref=e79]
                - text: Brands
            - list [ref=e82]:
              - listitem [ref=e83]:
                - link "(6) Polo" [ref=e84] [cursor=pointer]:
                  - /url: /brand_products/Polo
                  - generic [ref=e85]: (6)
                  - text: Polo
              - listitem [ref=e86]:
                - link "(5) H&M" [ref=e87] [cursor=pointer]:
                  - /url: /brand_products/H&M
                  - generic [ref=e88]: (5)
                  - text: H&M
              - listitem [ref=e89]:
                - link "(5) Madame" [ref=e90] [cursor=pointer]:
                  - /url: /brand_products/Madame
                  - generic [ref=e91]: (5)
                  - text: Madame
              - listitem [ref=e92]:
                - link "(3) Mast & Harbour" [ref=e93] [cursor=pointer]:
                  - /url: /brand_products/Mast & Harbour
                  - generic [ref=e94]: (3)
                  - text: Mast & Harbour
              - listitem [ref=e95]:
                - link "(4) Babyhug" [ref=e96] [cursor=pointer]:
                  - /url: /brand_products/Babyhug
                  - generic [ref=e97]: (4)
                  - text: Babyhug
              - listitem [ref=e98]:
                - link "(3) Allen Solly Junior" [ref=e99] [cursor=pointer]:
                  - /url: /brand_products/Allen Solly Junior
                  - generic [ref=e100]: (3)
                  - text: Allen Solly Junior
              - listitem [ref=e101]:
                - link "(3) Kookie Kids" [ref=e102] [cursor=pointer]:
                  - /url: /brand_products/Kookie Kids
                  - generic [ref=e103]: (3)
                  - text: Kookie Kids
              - listitem [ref=e104]:
                - link "(5) Biba" [ref=e105] [cursor=pointer]:
                  - /url: /brand_products/Biba
                  - generic [ref=e106]: (5)
                  - text: Biba
        - insertion [ref=e108]:
          - generic [ref=e111]:
            - heading "These are topics related to the article that might interest you" [level=2] [ref=e113]: Discover more
            - link "Men's Clothing" [ref=e114] [cursor=pointer]:
              - generic "Men's Clothing" [ref=e115]
              - img [ref=e117]
            - link "Men's Jeans" [ref=e119] [cursor=pointer]:
              - generic "Men's Jeans" [ref=e120]
              - img [ref=e122]
            - link "Retail Trade" [ref=e124] [cursor=pointer]:
              - generic "Retail Trade" [ref=e125]
              - img [ref=e127]
            - link "Kids' Shirts" [ref=e129] [cursor=pointer]:
              - generic "Kids' Shirts" [ref=e130]
              - img [ref=e132]
            - link "Polo Shirts" [ref=e134] [cursor=pointer]:
              - generic "Polo Shirts" [ref=e135]
              - img [ref=e137]
            - link "Jeans" [ref=e139] [cursor=pointer]:
              - generic "Jeans" [ref=e140]
              - img [ref=e142]
            - link "Building Materials & Supplies" [ref=e144] [cursor=pointer]:
              - generic "Building Materials & Supplies" [ref=e145]
              - img [ref=e147]
            - link "Casual Apparel" [ref=e149] [cursor=pointer]:
              - generic "Casual Apparel" [ref=e150]
              - img [ref=e152]
      - generic [ref=e155]:
        - heading "All Products" [level=2] [ref=e156]
        - generic [ref=e158]:
          - generic [ref=e159]:
            - generic [ref=e160]:
              - img "ecommerce website products" [ref=e161]
              - heading "Rs. 500" [level=2] [ref=e162]
              - paragraph [ref=e163]: Blue Top
              - generic [ref=e164] [cursor=pointer]:
                - generic [ref=e165]: 
                - text: Add to cart
            - generic [ref=e166]:
              - heading "Rs. 500" [level=2] [ref=e167]
              - paragraph [ref=e168]: Blue Top
              - generic [ref=e169] [cursor=pointer]:
                - generic [ref=e170]: 
                - text: Add to cart
          - list [ref=e172]:
            - listitem [ref=e173]:
              - link " View Product" [ref=e174] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e175]: 
                - text: View Product
        - generic [ref=e177]:
          - generic [ref=e178]:
            - generic [ref=e179]:
              - img "ecommerce website products" [ref=e180]
              - heading "Rs. 400" [level=2] [ref=e181]
              - paragraph [ref=e182]:
                - text: Men
                - link "Tshirt" [ref=e183] [cursor=pointer]:
                  - /url: "#"
                  - img [ref=e184]
                  - text: Tshirt
              - generic [ref=e186] [cursor=pointer]:
                - generic [ref=e187]: 
                - text: Add to cart
            - generic [ref=e188]:
              - heading "Rs. 400" [level=2] [ref=e189]
              - paragraph [ref=e190]: Men Tshirt
              - generic [ref=e191] [cursor=pointer]:
                - generic [ref=e192]: 
                - text: Add to cart
          - list [ref=e194]:
            - listitem [ref=e195]:
              - link " View Product" [ref=e196] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e197]: 
                - text: View Product
        - generic [ref=e199]:
          - generic [ref=e200]:
            - generic [ref=e201]:
              - img "ecommerce website products" [ref=e202]
              - heading "Rs. 1000" [level=2] [ref=e203]
              - paragraph [ref=e204]:
                - text: Sleeveless
                - link "Dress" [ref=e205] [cursor=pointer]:
                  - /url: "#"
                  - img [ref=e206]
                  - text: Dress
              - generic [ref=e208] [cursor=pointer]:
                - generic [ref=e209]: 
                - text: Add to cart
            - generic [ref=e210]:
              - heading "Rs. 1000" [level=2] [ref=e211]
              - paragraph [ref=e212]: Sleeveless Dress
              - generic [ref=e213] [cursor=pointer]:
                - generic [ref=e214]: 
                - text: Add to cart
          - list [ref=e216]:
            - listitem [ref=e217]:
              - link " View Product" [ref=e218] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=e219]: 
                - text: View Product
        - generic [ref=e221]:
          - generic [ref=e222]:
            - generic [ref=e223]:
              - img "ecommerce website products" [ref=e224]
              - heading "Rs. 1500" [level=2] [ref=e225]
              - paragraph [ref=e226]: Stylish Dress
              - generic [ref=e227] [cursor=pointer]:
                - generic [ref=e228]: 
                - text: Add to cart
            - generic [ref=e229]:
              - heading "Rs. 1500" [level=2] [ref=e230]
              - paragraph [ref=e231]: Stylish Dress
              - generic [ref=e232] [cursor=pointer]:
                - generic [ref=e233]: 
                - text: Add to cart
          - list [ref=e235]:
            - listitem [ref=e236]:
              - link " View Product" [ref=e237] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=e238]: 
                - text: View Product
        - generic [ref=e240]:
          - generic [ref=e241]:
            - generic [ref=e242]:
              - img "ecommerce website products" [ref=e243]
              - heading "Rs. 600" [level=2] [ref=e244]
              - paragraph [ref=e245]: Winter Top
              - generic [ref=e246] [cursor=pointer]:
                - generic [ref=e247]: 
                - text: Add to cart
            - generic [ref=e248]:
              - heading "Rs. 600" [level=2] [ref=e249]
              - paragraph [ref=e250]: Winter Top
              - generic [ref=e251] [cursor=pointer]:
                - generic [ref=e252]: 
                - text: Add to cart
          - list [ref=e254]:
            - listitem [ref=e255]:
              - link " View Product" [ref=e256] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e257]: 
                - text: View Product
        - generic [ref=e259]:
          - generic [ref=e260]:
            - generic [ref=e261]:
              - img "ecommerce website products" [ref=e262]
              - heading "Rs. 400" [level=2] [ref=e263]
              - paragraph [ref=e264]: Summer White Top
              - generic [ref=e265] [cursor=pointer]:
                - generic [ref=e266]: 
                - text: Add to cart
            - generic [ref=e267]:
              - heading "Rs. 400" [level=2] [ref=e268]
              - paragraph [ref=e269]: Summer White Top
              - generic [ref=e270] [cursor=pointer]:
                - generic [ref=e271]: 
                - text: Add to cart
          - list [ref=e273]:
            - listitem [ref=e274]:
              - link " View Product" [ref=e275] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=e276]: 
                - text: View Product
        - generic [ref=e278]:
          - generic [ref=e279]:
            - generic [ref=e280]:
              - img "ecommerce website products" [ref=e281]
              - heading "Rs. 1000" [level=2] [ref=e282]
              - paragraph [ref=e283]: Madame Top For Women
              - generic [ref=e284] [cursor=pointer]:
                - generic [ref=e285]: 
                - text: Add to cart
            - generic [ref=e286]:
              - heading "Rs. 1000" [level=2] [ref=e287]
              - paragraph [ref=e288]: Madame Top For Women
              - generic [ref=e289] [cursor=pointer]:
                - generic [ref=e290]: 
                - text: Add to cart
          - list [ref=e292]:
            - listitem [ref=e293]:
              - link " View Product" [ref=e294] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=e295]: 
                - text: View Product
        - generic [ref=e297]:
          - generic [ref=e298]:
            - generic [ref=e299]:
              - img "ecommerce website products" [ref=e300]
              - heading "Rs. 700" [level=2] [ref=e301]
              - paragraph [ref=e302]: Fancy Green Top
              - generic [ref=e303] [cursor=pointer]:
                - generic [ref=e304]: 
                - text: Add to cart
            - generic [ref=e305]:
              - heading "Rs. 700" [level=2] [ref=e306]
              - paragraph [ref=e307]: Fancy Green Top
              - generic [ref=e308] [cursor=pointer]:
                - generic [ref=e309]: 
                - text: Add to cart
          - list [ref=e311]:
            - listitem [ref=e312]:
              - link " View Product" [ref=e313] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e314]: 
                - text: View Product
        - generic [ref=e316]:
          - generic [ref=e317]:
            - generic [ref=e318]:
              - img "ecommerce website products" [ref=e319]
              - heading "Rs. 499" [level=2] [ref=e320]
              - paragraph [ref=e321]:
                - text: Sleeves Printed Top - White
                - link "Manufacturing" [ref=e322] [cursor=pointer]:
                  - img [ref=e324]
                  - text: Manufacturing
              - generic [ref=e326] [cursor=pointer]:
                - generic [ref=e327]: 
                - text: Add to cart
            - generic [ref=e328]:
              - heading "Rs. 499" [level=2] [ref=e329]
              - paragraph [ref=e330]: Sleeves Printed Top - White
              - generic [ref=e331] [cursor=pointer]:
                - generic [ref=e332]: 
                - text: Add to cart
          - list [ref=e334]:
            - listitem [ref=e335]:
              - link " View Product" [ref=e336] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=e337]: 
                - text: View Product
        - generic [ref=e339]:
          - generic [ref=e340]:
            - generic [ref=e341]:
              - img "ecommerce website products" [ref=e342]
              - heading "Rs. 359" [level=2] [ref=e343]
              - paragraph [ref=e344]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e345] [cursor=pointer]:
                - generic [ref=e346]: 
                - text: Add to cart
            - generic [ref=e347]:
              - heading "Rs. 359" [level=2] [ref=e348]
              - paragraph [ref=e349]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e350] [cursor=pointer]:
                - generic [ref=e351]: 
                - text: Add to cart
          - list [ref=e353]:
            - listitem [ref=e354]:
              - link " View Product" [ref=e355] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=e356]: 
                - text: View Product
        - generic [ref=e358]:
          - generic [ref=e359]:
            - generic [ref=e360]:
              - img "ecommerce website products" [ref=e361]
              - heading "Rs. 278" [level=2] [ref=e362]
              - paragraph [ref=e363]: Frozen Tops For Kids
              - generic [ref=e364] [cursor=pointer]:
                - generic [ref=e365]: 
                - text: Add to cart
            - generic [ref=e366]:
              - heading "Rs. 278" [level=2] [ref=e367]
              - paragraph [ref=e368]: Frozen Tops For Kids
              - generic [ref=e369] [cursor=pointer]:
                - generic [ref=e370]: 
                - text: Add to cart
          - list [ref=e372]:
            - listitem [ref=e373]:
              - link " View Product" [ref=e374] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e375]: 
                - text: View Product
        - generic [ref=e377]:
          - generic [ref=e378]:
            - generic [ref=e379]:
              - img "ecommerce website products" [ref=e380]
              - heading "Rs. 679" [level=2] [ref=e381]
              - paragraph [ref=e382]: Full Sleeves Top Cherry - Pink
              - generic [ref=e383] [cursor=pointer]:
                - generic [ref=e384]: 
                - text: Add to cart
            - generic [ref=e385]:
              - heading "Rs. 679" [level=2] [ref=e386]
              - paragraph [ref=e387]: Full Sleeves Top Cherry - Pink
              - generic [ref=e388] [cursor=pointer]:
                - generic [ref=e389]: 
                - text: Add to cart
          - list [ref=e391]:
            - listitem [ref=e392]:
              - link " View Product" [ref=e393] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e394]: 
                - text: View Product
        - generic [ref=e396]:
          - generic [ref=e397]:
            - generic [ref=e398]:
              - img "ecommerce website products" [ref=e399]
              - heading "Rs. 315" [level=2] [ref=e400]
              - paragraph [ref=e401]:
                - text: Printed Off Shoulder Top - White
                - link "Men's T-shirts" [ref=e402] [cursor=pointer]:
                  - img [ref=e404]
                  - text: Men's T-shirts
              - generic [ref=e406] [cursor=pointer]:
                - generic [ref=e407]: 
                - text: Add to cart
            - generic [ref=e408]:
              - heading "Rs. 315" [level=2] [ref=e409]
              - paragraph [ref=e410]: Printed Off Shoulder Top - White
              - generic [ref=e411] [cursor=pointer]:
                - generic [ref=e412]: 
                - text: Add to cart
          - list [ref=e414]:
            - listitem [ref=e415]:
              - link " View Product" [ref=e416] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e417]: 
                - text: View Product
        - generic [ref=e419]:
          - generic [ref=e420]:
            - generic [ref=e421]:
              - img "ecommerce website products" [ref=e422]
              - heading "Rs. 478" [level=2] [ref=e423]
              - paragraph [ref=e424]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e425] [cursor=pointer]:
                - generic [ref=e426]: 
                - text: Add to cart
            - generic [ref=e427]:
              - heading "Rs. 478" [level=2] [ref=e428]
              - paragraph [ref=e429]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e430] [cursor=pointer]:
                - generic [ref=e431]: 
                - text: Add to cart
          - list [ref=e433]:
            - listitem [ref=e434]:
              - link " View Product" [ref=e435] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e436]: 
                - text: View Product
        - generic [ref=e438]:
          - generic [ref=e439]:
            - generic [ref=e440]:
              - img "ecommerce website products" [ref=e441]
              - heading "Rs. 1200" [level=2] [ref=e442]
              - paragraph [ref=e443]: Little Girls Mr. Panda Shirt
              - generic [ref=e444] [cursor=pointer]:
                - generic [ref=e445]: 
                - text: Add to cart
            - generic [ref=e446]:
              - heading "Rs. 1200" [level=2] [ref=e447]
              - paragraph [ref=e448]: Little Girls Mr. Panda Shirt
              - generic [ref=e449] [cursor=pointer]:
                - generic [ref=e450]: 
                - text: Add to cart
          - list [ref=e452]:
            - listitem [ref=e453]:
              - link " View Product" [ref=e454] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=e455]: 
                - text: View Product
        - generic [ref=e457]:
          - generic [ref=e458]:
            - generic [ref=e459]:
              - img "ecommerce website products" [ref=e460]
              - heading "Rs. 1050" [level=2] [ref=e461]
              - paragraph [ref=e462]:
                - text: Sleeveless Unicorn Patch Gown - Pink
                - link "T-Shirts" [ref=e463] [cursor=pointer]:
                  - img [ref=e465]
                  - text: T-Shirts
              - generic [ref=e467] [cursor=pointer]:
                - generic [ref=e468]: 
                - text: Add to cart
            - generic [ref=e469]:
              - heading "Rs. 1050" [level=2] [ref=e470]
              - paragraph [ref=e471]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e472] [cursor=pointer]:
                - generic [ref=e473]: 
                - text: Add to cart
          - list [ref=e475]:
            - listitem [ref=e476]:
              - link " View Product" [ref=e477] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e478]: 
                - text: View Product
        - generic [ref=e480]:
          - generic [ref=e481]:
            - generic [ref=e482]:
              - img "ecommerce website products" [ref=e483]
              - heading "Rs. 1190" [level=2] [ref=e484]
              - paragraph [ref=e485]: Cotton Mull Embroidered Dress
              - generic [ref=e486] [cursor=pointer]:
                - generic [ref=e487]: 
                - text: Add to cart
            - generic [ref=e488]:
              - heading "Rs. 1190" [level=2] [ref=e489]
              - paragraph [ref=e490]: Cotton Mull Embroidered Dress
              - generic [ref=e491] [cursor=pointer]:
                - generic [ref=e492]: 
                - text: Add to cart
          - list [ref=e494]:
            - listitem [ref=e495]:
              - link " View Product" [ref=e496] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e497]: 
                - text: View Product
        - generic [ref=e499]:
          - generic [ref=e500]:
            - generic [ref=e501]:
              - img "ecommerce website products" [ref=e502]
              - heading "Rs. 1530" [level=2] [ref=e503]
              - paragraph [ref=e504]: Blue Cotton Indie Mickey Dress
              - generic [ref=e505] [cursor=pointer]:
                - generic [ref=e506]: 
                - text: Add to cart
            - generic [ref=e507]:
              - heading "Rs. 1530" [level=2] [ref=e508]
              - paragraph [ref=e509]: Blue Cotton Indie Mickey Dress
              - generic [ref=e510] [cursor=pointer]:
                - generic [ref=e511]: 
                - text: Add to cart
          - list [ref=e513]:
            - listitem [ref=e514]:
              - link " View Product" [ref=e515] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e516]: 
                - text: View Product
        - generic [ref=e518]:
          - generic [ref=e519]:
            - generic [ref=e520]:
              - img "ecommerce website products" [ref=e521]
              - heading "Rs. 1600" [level=2] [ref=e522]
              - paragraph [ref=e523]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e524] [cursor=pointer]:
                - generic [ref=e525]: 
                - text: Add to cart
            - generic [ref=e526]:
              - heading "Rs. 1600" [level=2] [ref=e527]
              - paragraph [ref=e528]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e529] [cursor=pointer]:
                - generic [ref=e530]: 
                - text: Add to cart
          - list [ref=e532]:
            - listitem [ref=e533]:
              - link " View Product" [ref=e534] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e535]: 
                - text: View Product
        - generic [ref=e537]:
          - generic [ref=e538]:
            - generic [ref=e539]:
              - img "ecommerce website products" [ref=e540]
              - heading "Rs. 1100" [level=2] [ref=e541]
              - paragraph [ref=e542]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e543] [cursor=pointer]:
                - generic [ref=e544]: 
                - text: Add to cart
            - generic [ref=e545]:
              - heading "Rs. 1100" [level=2] [ref=e546]
              - paragraph [ref=e547]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e548] [cursor=pointer]:
                - generic [ref=e549]: 
                - text: Add to cart
          - list [ref=e551]:
            - listitem [ref=e552]:
              - link " View Product" [ref=e553] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e554]: 
                - text: View Product
        - generic [ref=e556]:
          - generic [ref=e557]:
            - generic [ref=e558]:
              - img "ecommerce website products" [ref=e559]
              - heading "Rs. 849" [level=2] [ref=e560]
              - paragraph [ref=e561]:
                - text: Colour Blocked Shirt – Sky Blue
                - link "Women's Dresses" [ref=e562] [cursor=pointer]:
                  - img [ref=e564]
                  - text: Women's Dresses
              - generic [ref=e566] [cursor=pointer]:
                - generic [ref=e567]: 
                - text: Add to cart
            - generic [ref=e568]:
              - heading "Rs. 849" [level=2] [ref=e569]
              - paragraph [ref=e570]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e571] [cursor=pointer]:
                - generic [ref=e572]: 
                - text: Add to cart
          - list [ref=e574]:
            - listitem [ref=e575]:
              - link " View Product" [ref=e576] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e577]: 
                - text: View Product
        - generic [ref=e579]:
          - generic [ref=e580]:
            - generic [ref=e581]:
              - img "ecommerce website products" [ref=e582]
              - heading "Rs. 1299" [level=2] [ref=e583]
              - paragraph [ref=e584]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e585] [cursor=pointer]:
                - generic [ref=e586]: 
                - text: Add to cart
            - generic [ref=e587]:
              - heading "Rs. 1299" [level=2] [ref=e588]
              - paragraph [ref=e589]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e590] [cursor=pointer]:
                - generic [ref=e591]: 
                - text: Add to cart
          - list [ref=e593]:
            - listitem [ref=e594]:
              - link " View Product" [ref=e595] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e596]: 
                - text: View Product
        - generic [ref=e598]:
          - generic [ref=e599]:
            - generic [ref=e600]:
              - img "ecommerce website products" [ref=e601]
              - heading "Rs. 1000" [level=2] [ref=e602]
              - paragraph [ref=e603]: Green Side Placket Detail T-Shirt
              - generic [ref=e604] [cursor=pointer]:
                - generic [ref=e605]: 
                - text: Add to cart
            - generic [ref=e606]:
              - heading "Rs. 1000" [level=2] [ref=e607]
              - paragraph [ref=e608]: Green Side Placket Detail T-Shirt
              - generic [ref=e609] [cursor=pointer]:
                - generic [ref=e610]: 
                - text: Add to cart
          - list [ref=e612]:
            - listitem [ref=e613]:
              - link " View Product" [ref=e614] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e615]: 
                - text: View Product
        - generic [ref=e617]:
          - generic [ref=e618]:
            - generic [ref=e619]:
              - img "ecommerce website products" [ref=e620]
              - heading "Rs. 1500" [level=2] [ref=e621]
              - paragraph [ref=e622]: Premium Polo T-Shirts
              - generic [ref=e623] [cursor=pointer]:
                - generic [ref=e624]: 
                - text: Add to cart
            - generic [ref=e625]:
              - heading "Rs. 1500" [level=2] [ref=e626]
              - paragraph [ref=e627]: Premium Polo T-Shirts
              - generic [ref=e628] [cursor=pointer]:
                - generic [ref=e629]: 
                - text: Add to cart
          - list [ref=e631]:
            - listitem [ref=e632]:
              - link " View Product" [ref=e633] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e634]: 
                - text: View Product
        - generic [ref=e636]:
          - generic [ref=e637]:
            - generic [ref=e638]:
              - img "ecommerce website products" [ref=e639]
              - heading "Rs. 850" [level=2] [ref=e640]
              - paragraph [ref=e641]: Pure Cotton Neon Green Tshirt
              - generic [ref=e642] [cursor=pointer]:
                - generic [ref=e643]: 
                - text: Add to cart
            - generic [ref=e644]:
              - heading "Rs. 850" [level=2] [ref=e645]
              - paragraph [ref=e646]: Pure Cotton Neon Green Tshirt
              - generic [ref=e647] [cursor=pointer]:
                - generic [ref=e648]: 
                - text: Add to cart
          - list [ref=e650]:
            - listitem [ref=e651]:
              - link " View Product" [ref=e652] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e653]: 
                - text: View Product
        - generic [ref=e655]:
          - generic [ref=e656]:
            - generic [ref=e657]:
              - img "ecommerce website products" [ref=e658]
              - heading "Rs. 799" [level=2] [ref=e659]
              - paragraph [ref=e660]: Soft Stretch Jeans
              - generic [ref=e661] [cursor=pointer]:
                - generic [ref=e662]: 
                - text: Add to cart
            - generic [ref=e663]:
              - heading "Rs. 799" [level=2] [ref=e664]
              - paragraph [ref=e665]: Soft Stretch Jeans
              - generic [ref=e666] [cursor=pointer]:
                - generic [ref=e667]: 
                - text: Add to cart
          - list [ref=e669]:
            - listitem [ref=e670]:
              - link " View Product" [ref=e671] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e672]: 
                - text: View Product
        - generic [ref=e674]:
          - generic [ref=e675]:
            - generic [ref=e676]:
              - img "ecommerce website products" [ref=e677]
              - heading "Rs. 1200" [level=2] [ref=e678]
              - paragraph [ref=e679]: Regular Fit Straight Jeans
              - generic [ref=e680] [cursor=pointer]:
                - generic [ref=e681]: 
                - text: Add to cart
            - generic [ref=e682]:
              - heading "Rs. 1200" [level=2] [ref=e683]
              - paragraph [ref=e684]: Regular Fit Straight Jeans
              - generic [ref=e685] [cursor=pointer]:
                - generic [ref=e686]: 
                - text: Add to cart
          - list [ref=e688]:
            - listitem [ref=e689]:
              - link " View Product" [ref=e690] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e691]: 
                - text: View Product
        - generic [ref=e693]:
          - generic [ref=e694]:
            - generic [ref=e695]:
              - img "ecommerce website products" [ref=e696]
              - heading "Rs. 1400" [level=2] [ref=e697]
              - paragraph [ref=e698]: Grunt Blue Slim Fit Jeans
              - generic [ref=e699] [cursor=pointer]:
                - generic [ref=e700]: 
                - text: Add to cart
            - generic [ref=e701]:
              - heading "Rs. 1400" [level=2] [ref=e702]
              - paragraph [ref=e703]: Grunt Blue Slim Fit Jeans
              - generic [ref=e704] [cursor=pointer]:
                - generic [ref=e705]: 
                - text: Add to cart
          - list [ref=e707]:
            - listitem [ref=e708]:
              - link " View Product" [ref=e709] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e710]: 
                - text: View Product
        - generic [ref=e712]:
          - generic [ref=e713]:
            - generic [ref=e714]:
              - img "ecommerce website products" [ref=e715]
              - heading "Rs. 2300" [level=2] [ref=e716]
              - paragraph [ref=e717]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e718] [cursor=pointer]:
                - generic [ref=e719]: 
                - text: Add to cart
            - generic [ref=e720]:
              - heading "Rs. 2300" [level=2] [ref=e721]
              - paragraph [ref=e722]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e723] [cursor=pointer]:
                - generic [ref=e724]: 
                - text: Add to cart
          - list [ref=e726]:
            - listitem [ref=e727]:
              - link " View Product" [ref=e728] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e729]: 
                - text: View Product
        - generic [ref=e731]:
          - generic [ref=e732]:
            - generic [ref=e733]:
              - img "ecommerce website products" [ref=e734]
              - heading "Rs. 3000" [level=2] [ref=e735]
              - paragraph [ref=e736]: Cotton Silk Hand Block Print Saree
              - generic [ref=e737] [cursor=pointer]:
                - generic [ref=e738]: 
                - text: Add to cart
            - generic [ref=e739]:
              - heading "Rs. 3000" [level=2] [ref=e740]
              - paragraph [ref=e741]: Cotton Silk Hand Block Print Saree
              - generic [ref=e742] [cursor=pointer]:
                - generic [ref=e743]: 
                - text: Add to cart
          - list [ref=e745]:
            - listitem [ref=e746]:
              - link " View Product" [ref=e747] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e748]: 
                - text: View Product
        - generic [ref=e750]:
          - generic [ref=e751]:
            - generic [ref=e752]:
              - img "ecommerce website products" [ref=e753]
              - heading "Rs. 3500" [level=2] [ref=e754]
              - paragraph [ref=e755]: Rust Red Linen Saree
              - generic [ref=e756] [cursor=pointer]:
                - generic [ref=e757]: 
                - text: Add to cart
            - generic [ref=e758]:
              - heading "Rs. 3500" [level=2] [ref=e759]
              - paragraph [ref=e760]: Rust Red Linen Saree
              - generic [ref=e761] [cursor=pointer]:
                - generic [ref=e762]: 
                - text: Add to cart
          - list [ref=e764]:
            - listitem [ref=e765]:
              - link " View Product" [ref=e766] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e767]: 
                - text: View Product
        - generic [ref=e769]:
          - generic [ref=e770]:
            - generic [ref=e771]:
              - img "ecommerce website products" [ref=e772]
              - heading "Rs. 5000" [level=2] [ref=e773]
              - paragraph [ref=e774]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e775] [cursor=pointer]:
                - generic [ref=e776]: 
                - text: Add to cart
            - generic [ref=e777]:
              - heading "Rs. 5000" [level=2] [ref=e778]
              - paragraph [ref=e779]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e780] [cursor=pointer]:
                - generic [ref=e781]: 
                - text: Add to cart
          - list [ref=e783]:
            - listitem [ref=e784]:
              - link " View Product" [ref=e785] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e786]: 
                - text: View Product
        - generic [ref=e788]:
          - generic [ref=e789]:
            - generic [ref=e790]:
              - img "ecommerce website products" [ref=e791]
              - heading "Rs. 1400" [level=2] [ref=e792]
              - paragraph [ref=e793]: Lace Top For Women
              - generic [ref=e794] [cursor=pointer]:
                - generic [ref=e795]: 
                - text: Add to cart
            - generic [ref=e796]:
              - heading "Rs. 1400" [level=2] [ref=e797]
              - paragraph [ref=e798]: Lace Top For Women
              - generic [ref=e799] [cursor=pointer]:
                - generic [ref=e800]: 
                - text: Add to cart
          - list [ref=e802]:
            - listitem [ref=e803]:
              - link " View Product" [ref=e804] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e805]: 
                - text: View Product
        - generic [ref=e807]:
          - generic [ref=e808]:
            - generic [ref=e809]:
              - img "ecommerce website products" [ref=e810]
              - heading "Rs. 1389" [level=2] [ref=e811]
              - paragraph [ref=e812]:
                - text: GRAPHIC DESIGN MEN T SHIRT - BLUE
                - link "People & Society" [ref=e813] [cursor=pointer]:
                  - img [ref=e815]
                  - text: People & Society
              - generic [ref=e817] [cursor=pointer]:
                - generic [ref=e818]: 
                - text: Add to cart
            - generic [ref=e819]:
              - heading "Rs. 1389" [level=2] [ref=e820]
              - paragraph [ref=e821]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e822] [cursor=pointer]:
                - generic [ref=e823]: 
                - text: Add to cart
          - list [ref=e825]:
            - listitem [ref=e826]:
              - link " View Product" [ref=e827] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e828]: 
                - text: View Product
    - insertion [ref=e830]
  - contentinfo [ref=e832]:
    - generic [ref=e837]:
      - heading "Subscription" [level=2] [ref=e838]
      - generic [ref=e839]:
        - textbox "Your email address" [ref=e840]
        - button "" [ref=e841] [cursor=pointer]:
          - generic [ref=e842]: 
        - paragraph [ref=e843]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e847]: Copyright © 2021 All rights reserved
    - insertion [ref=e849]
  - text: 
  - generic [ref=e851]:
    - generic [ref=e852] [cursor=pointer]:
      - img [ref=e854]
      - link "Go to shopping options for T-Shirts" [ref=e856]: T-Shirts
    - button "Close shopping anchor" [ref=e857]
```

# Test source

```ts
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
  126 | test('TC-SHOP-003 — Cart: add multiple products', async ({ authenticatedShopPage, user }) => {
  127 |   await epic('Shopping');
  128 |   await feature('Cart');
  129 |   await story('Add multiple products');
  130 |   await severity(Severity.NORMAL);
  131 |   
  132 |   const page = authenticatedShopPage;
  133 | 
  134 |   const homePage = new ShopHomePage(page);
  135 |   const productsPage = new ProductsPage(page);
  136 |   const cartPage = new CartPage(page);
  137 | 
  138 |   // -------------------------
  139 |   // Product grid loading
  140 |   // -------------------------
  141 |   await homePage.goToProducts();
  142 | 
  143 | 
  144 |   
  145 | 
  146 |   await page.waitForResponse(res =>
  147 |     res.url().includes('/api/productsList') && res.status() === 200
> 148 |   );
      |              ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
  149 | 
  150 |   // -------------------------
  151 |   // Add first product
  152 |   // -------------------------
  153 |   await productsPage.hoverFirstProduct();
  154 |   await productsPage.addFirstProductToCart();
  155 | 
  156 |   // Modal must appear
  157 |   await productsPage.waitForModal();
  158 | 
  159 |   await expect(productsPage.modalLocator).toBeVisible();
  160 | 
  161 |   await productsPage.goToCartFromModal();
  162 | 
  163 |   await cartPage.assertOnPage();
  164 | });
  165 | test(
  166 |   'TC-SHOP-004 — Cart: removing a product updates the cart',
  167 |   async ({ page }) => {
  168 |     await epic('Shopping');
  169 | await feature('Cart');
  170 | await story('Remove product');
  171 | await severity(Severity.NORMAL);
  172 |     const cartPage = new CartPage(page);
  173 |     const productsPage = new ProductsPage(page);
  174 | 
  175 |     // 1. Ensure at least 1 product in cart (UI seed)
  176 |     await page.goto('/products');
  177 | 
  178 |     await productsPage.hoverFirstProduct();
  179 |     await productsPage.addFirstProductToCart();
  180 |     await productsPage.waitForModal();
  181 | 
  182 |     await productsPage.goToCartFromModal();
  183 | 
  184 |     // 2. Assert cart loaded
  185 |     await cartPage.assertOnPage();
  186 | 
  187 |     const initialRows = cartPage.cartRows;
  188 |     await expect(initialRows).toHaveCount(1);
  189 | 
  190 |     // 3. Delete first product
  191 |     const deleteButton = page.locator('#cart_info tbody tr').first().locator('a.cart_quantity_delete');
  192 | 
  193 |     await expect(deleteButton).toBeVisible();
  194 |     await deleteButton.click();
  195 | 
  196 |     // 4. Wait for row removal (IMPORTANT: avoid flaky timing)
  197 |     await expect(cartPage.cartRows).toHaveCount(0, { timeout: 10000 });
  198 | 
  199 |     // 5. Check empty cart message (if present)
  200 |     const emptyMessage = page.locator('text=Cart is empty');
  201 | 
  202 |     if (await emptyMessage.isVisible().catch(() => false)) {
  203 |       await expect(emptyMessage).toBeVisible();
  204 |     }
  205 |   }
  206 | );
  207 | 
  208 | test('TC-SHOP-005 — Product detail page shows correct data', async ({
  209 |   authenticatedShopPage,
  210 | }) => {
  211 |   await epic('Shopping');
  212 | await feature('Product Detail');
  213 | await story('View product info');
  214 | await severity(Severity.MINOR);
  215 |   const page = authenticatedShopPage;
  216 | 
  217 |   const homePage = new ShopHomePage(page);
  218 |   const productsPage = new ProductsPage(page);
  219 |   const productDetailPage = new ProductDetailPage(page);
  220 | 
  221 |   await homePage.goToProducts();
  222 | 
  223 |   await productsPage.openFirstProduct();
  224 | 
  225 |   await productDetailPage.assertOnPage();
  226 |   await productDetailPage.verifyProductInfo();
  227 | });
  228 | 
  229 | 
  230 | test('TC-SHOP-006 — API: GET products list', async ({ shopApiClient }) => {
  231 | 
  232 |   await epic('API');
  233 |   await feature('Products API');
  234 |   await story('List all products');
  235 |   await severity(Severity.CRITICAL);
  236 | 
  237 |   const response = await shopApiClient.getProducts();
  238 | 
  239 |   expect(response.responseCode).toBe(200);
  240 |   expect(response.products.length).toBeGreaterThan(0);
  241 | });
  242 | test('TC-SHOP-007 — API: POST /api/searchProduct returns matching results', async ({ request }) => {
  243 |   await epic('API');
  244 | await feature('Products API');
  245 | await story('Search products');
  246 | await severity(Severity.NORMAL);
  247 |   const keyword = 'top';
  248 | 
```