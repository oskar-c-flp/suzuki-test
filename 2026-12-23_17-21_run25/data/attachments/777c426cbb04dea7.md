# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W ROI.spec.ts >> Find a dealer - Request a callback
- Location: tests\4W ROI.spec.ts:389:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Request A Call Back', exact: true })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - alert [ref=e3]
    - status [ref=e4]
    - link "Skip to main content" [ref=e5] [cursor=pointer]:
      - /url: "#main-content"
    - banner [ref=e6]:
      - button "Close notification banner" [ref=e7] [cursor=pointer]
      - generic [ref=e9]:
        - navigation "Quick links" [ref=e10]:
          - list [ref=e11]:
            - listitem [ref=e12]:
              - link "Find A Dealer" [ref=e13] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/
                - generic [ref=e15]: Find a Dealer
            - listitem [ref=e16]:
              - link "Book A Test Drive" [ref=e17] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/
                - generic [ref=e19]: Book a Test Drive
            - listitem [ref=e20]:
              - link "Request a brochure" [ref=e21] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/
        - link "Suzuki homepage" [ref=e24] [cursor=pointer]:
          - /url: /
        - navigation "Main navigation" [ref=e26]:
          - generic [ref=e29]:
            - list [ref=e30]:
              - menuitem "NEW CARS, 1 of 5" [ref=e31] [cursor=pointer]: NEW CARS
              - menuitem "USED CARS, 2 of 5" [ref=e32] [cursor=pointer]: USED CARS
              - menuitem "OFFERS, 3 of 5" [ref=e33] [cursor=pointer]: OFFERS
              - menuitem "OWNERS, 4 of 5" [ref=e34] [cursor=pointer]: OWNERS
              - menuitem "NEWS" [ref=e35] [cursor=pointer]
            - generic [ref=e36]: "Do not rely on standard Tab (next element) to move through the menu; use Arrow keys and the shortcuts below. Main menu shortcuts: Arrow Left and Right move between items; Arrow Down or Enter open a submenu; Home and End go to first and last item; type a letter to jump to an item starting with that letter; Escape closes the submenu. Press question mark to hear these instructions again."
          - status [ref=e37]
          - button "Search Suzuki website. Focus moves to search field when activated." [ref=e38] [cursor=pointer]
    - main [ref=e42]:
      - generic [ref=e47]:
        - status [ref=e48]: 10 dealer results available, including 1 recommended dealer and 9 other local dealers.
        - status [ref=e49]
        - generic [ref=e50]:
          - generic [ref=e51]:
            - heading "FIND A DEALER" [level=1] [ref=e53]
            - generic [ref=e55]:
              - generic [ref=e56]:
                - generic [ref=e57]:
                  - generic: County or town
                  - searchbox "County or town" [ref=e58]: D01 F5P2
                  - button "Search for dealers" [ref=e59] [cursor=pointer]
                - button "Show filters" [ref=e61] [cursor=pointer]
              - button "Use my location" [ref=e64] [cursor=pointer]
          - list [ref=e68]:
            - listitem [ref=e69]:
              - paragraph [ref=e70]: Recommended dealer
              - generic [ref=e71]:
                - button "Gerry Caffrey Motors Ltd View details" [ref=e73] [cursor=pointer]:
                  - generic [ref=e74]:
                    - generic [ref=e77]: Gerry Caffrey Motors Ltd
                    - generic [ref=e79]:
                      - generic [ref=e80]: Distance
                      - generic [ref=e81]: 2.81 mi
                  - generic [ref=e82]: 106 - 112 Terenure Road North, Terenure, D6W WR13
                  - generic [ref=e83]: View details
                - generic [ref=e106]:
                  - link "01 4901134" [ref=e107] [cursor=pointer]:
                    - /url: tel:01 4901134
                  - generic [ref=e108]: •
                  - generic [ref=e109]: Open now
            - paragraph [ref=e111]: 9 other local dealers
            - listitem [ref=e113] [cursor=pointer]:
              - button "Mongey Plunkett Motors View details" [ref=e114]:
                - generic [ref=e117]:
                  - generic [ref=e118]: Mongey Plunkett Motors
                  - generic [ref=e119]: View details
                - generic [ref=e121]:
                  - generic [ref=e122]: Distance
                  - generic [ref=e123]: 3.89 mi
            - listitem [ref=e147] [cursor=pointer]:
              - button "Windsor Liffey Valley View details" [ref=e148]:
                - generic [ref=e151]:
                  - generic [ref=e152]: Windsor Liffey Valley
                  - generic [ref=e153]: View details
                - generic [ref=e155]:
                  - generic [ref=e156]: Distance
                  - generic [ref=e157]: 5.69 mi
            - listitem [ref=e181] [cursor=pointer]:
              - button "Windsor Airton View details" [ref=e182]:
                - generic [ref=e185]:
                  - generic [ref=e186]: Windsor Airton
                  - generic [ref=e187]: View details
                - generic [ref=e189]:
                  - generic [ref=e190]: Distance
                  - generic [ref=e191]: 5.73 mi
            - listitem [ref=e215] [cursor=pointer]:
              - button "Paschal Kennedy Motors View details" [ref=e216]:
                - generic [ref=e219]:
                  - generic [ref=e220]: Paschal Kennedy Motors
                  - generic [ref=e221]: View details
                - generic [ref=e223]:
                  - generic [ref=e224]: Distance
                  - generic [ref=e225]: 6.38 mi
            - listitem [ref=e249] [cursor=pointer]:
              - button "Bright Suzuki View details" [ref=e250]:
                - generic [ref=e253]:
                  - generic [ref=e254]: Bright Suzuki
                  - generic [ref=e255]: View details
                - generic [ref=e257]:
                  - generic [ref=e258]: Distance
                  - generic [ref=e259]: 6.75 mi
            - listitem [ref=e283] [cursor=pointer]:
              - button "P.G. Duffy & Sons View details" [ref=e284]:
                - generic [ref=e287]:
                  - generic [ref=e288]: P.G. Duffy & Sons
                  - generic [ref=e289]: View details
                - generic [ref=e291]:
                  - generic [ref=e292]: Distance
                  - generic [ref=e293]: 24.61 mi
            - listitem [ref=e317] [cursor=pointer]:
              - button "Frank Keane Suzuki View details" [ref=e318]:
                - generic [ref=e321]:
                  - generic [ref=e322]: Frank Keane Suzuki
                  - generic [ref=e323]: View details
                - generic [ref=e325]:
                  - generic [ref=e326]: Distance
                  - generic [ref=e327]: 26.36 mi
            - listitem [ref=e351] [cursor=pointer]:
              - button "Midland Suzuki View details" [ref=e352]:
                - generic [ref=e355]:
                  - generic [ref=e356]: Midland Suzuki
                  - generic [ref=e357]: View details
                - generic [ref=e358]:
                  - generic [ref=e359]:
                    - generic [ref=e360]: Distance
                    - generic [ref=e361]: 46.59 mi
                  - paragraph [ref=e363]: Reviews coming soon
            - listitem [ref=e365] [cursor=pointer]:
              - button "Downey's Suzuki View details" [ref=e366]:
                - generic [ref=e369]:
                  - generic [ref=e370]: Downey's Suzuki
                  - generic [ref=e371]: View details
                - generic [ref=e373]:
                  - generic [ref=e374]: Distance
                  - generic [ref=e375]: 46.80 mi
        - dialog [ref=e398]:
          - button "Close dealer details" [active] [ref=e400] [cursor=pointer]
          - generic [ref=e402]:
            - generic [ref=e403]:
              - generic [ref=e404]:
                - heading "Gerry Caffrey Motors Ltd" [level=2] [ref=e405]
                - generic [ref=e407]:
                  - term [ref=e408]: Distance
                  - definition [ref=e409]: 2.81 mi
              - generic [ref=e411]:
                - term [ref=e412]: Address
                - definition [ref=e414]:
                  - link "106 - 112 Terenure Road North, Terenure, D6W WR13 opens in a new tab" [ref=e415] [cursor=pointer]:
                    - /url: https://www.google.com/maps/search/?api=1&query=106%20-%20112%20Terenure%20Road%20North%2C%20Terenure%2C%20D6W%20WR13
                    - text: 106 - 112 Terenure Road North, Terenure, D6W WR13
                    - generic [ref=e416]: opens in a new tab
              - generic [ref=e417]:
                - link "35314901134" [ref=e419] [cursor=pointer]:
                  - /url: tel:35314901134
                - generic [ref=e420]: •
                - generic [ref=e421]: Open now
            - generic [ref=e423]:
              - link "View Dealer Page" [ref=e424] [cursor=pointer]:
                - /url: /dealers/gerry-caffrey-motors-ltd/?postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1WaWV3JTIwRGVhbGVyJTIwUGFnZQ
              - link "Request a Test Drive" [ref=e427] [cursor=pointer]:
                - /url: /request-a-test-drive/?dealer=YTEyYzgyZTQtNTU3Ni00YWE5LWFjMjAtZTA5MGE3MTBiNDgz&postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMFRlc3QlMjBEcml2ZQ
              - link "Request a Call Back" [ref=e430] [cursor=pointer]:
                - /url: /request-a-callback/?dealer=YTEyYzgyZTQtNTU3Ni00YWE5LWFjMjAtZTA5MGE3MTBiNDgz&postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMENhbGwlMjBCYWNr
              - link "Used cars" [ref=e434] [cursor=pointer]:
                - /url: https://ucl.suzuki.ie/usedcars/sellerid/8314?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1Vc2VkJTIwY2Fycw
            - generic [ref=e438]:
              - heading "Services" [level=3] [ref=e439]
              - list [ref=e440]:
                - listitem [ref=e441]:
                  - generic [ref=e443]: Service
                - listitem [ref=e444]:
                  - generic [ref=e446]: New car sales
                - listitem [ref=e447]:
                  - generic [ref=e449]: Used car sales
                - listitem [ref=e450]:
                  - generic [ref=e452]: Parts
                - listitem [ref=e453]:
                  - generic [ref=e455]: Bodyshop
                - listitem [ref=e456]:
                  - generic [ref=e458]: MOT/Pre-NCT
                - listitem [ref=e459]:
                  - generic [ref=e461]: Book a test drive
            - generic [ref=e462]:
              - heading "Opening times" [level=3] [ref=e463]
              - generic [ref=e464]:
                - generic [ref=e465]:
                  - term [ref=e466]: Monday
                  - definition [ref=e467]: 08:45 - 17:30
                - generic [ref=e468]:
                  - term [ref=e469]: Tuesday
                  - definition [ref=e470]: 08:45 - 17:30
                - generic [ref=e471]:
                  - term [ref=e472]: Wednesday
                  - definition [ref=e473]: 08:45 - 17:30
                - generic [ref=e474]:
                  - term [ref=e475]: Thursday
                  - definition [ref=e476]: 08:45 - 17:30
                - generic [ref=e477]:
                  - term [ref=e478]: Friday
                  - definition [ref=e479]: 08:45 - 17:30
                - generic [ref=e480]:
                  - term [ref=e481]: Saturday
                  - definition [ref=e482]: 10:00 - 13:00
                - generic [ref=e483]:
                  - term [ref=e484]: Sunday
                  - definition [ref=e485]: Closed
        - generic [ref=e488]:
          - generic:
            - button "Keyboard shortcuts"
          - region "Map" [ref=e489]
          - generic [ref=e490]:
            - generic [ref=e584]:
              - generic:
                - generic:
                  - button [ref=e586] [cursor=pointer]
                  - generic [ref=e587] [cursor=pointer]: "5"
                  - button [ref=e589] [cursor=pointer]
                  - button [ref=e590] [cursor=pointer]
                  - button [ref=e591] [cursor=pointer]
                  - button [ref=e592] [cursor=pointer]
                  - button [ref=e593] [cursor=pointer]
                  - button [ref=e594] [cursor=pointer]
                  - button [ref=e595] [cursor=pointer]
            - iframe [ref=e596]:
              
            - generic [ref=e598] [cursor=pointer]:
              - button "Zoom in" [ref=e599]
              - button "Zoom out" [ref=e601]
            - link "Open this area in Google Maps (opens a new window)" [ref=e603] [cursor=pointer]:
              - /url: https://maps.google.com/maps?ll=53.310995,-6.283649&z=9&t=m&hl=en-US&gl=US&mapclient=apiv3
              - img "Google" [ref=e605]
            - generic [ref=e606]:
              - button "Keyboard shortcuts" [ref=e612] [cursor=pointer]
              - generic [ref=e613]: Map data ©2026 Google
              - link "Terms (opens in new tab)" [ref=e622] [cursor=pointer]:
                - /url: https://www.google.com/intl/en-US_US/help/terms_maps.html
                - text: Terms
    - contentinfo [ref=e623]:
      - generic [ref=e624]:
        - paragraph [ref=e625]: Not finished? It's all here...
        - generic [ref=e626]:
          - button "Search for results" [ref=e627] [cursor=pointer]:
            - img "Search icon" [ref=e628]
          - searchbox "Search" [ref=e629]
        - generic [ref=e630]:
          - generic [ref=e631]: "Popular searches:"
          - list [ref=e632]:
            - listitem [ref=e633]:
              - link "Vitara" [ref=e634] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e636]:
              - link "Dealers" [ref=e637] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e639]:
              - link "Handbooks" [ref=e640] [cursor=pointer]:
                - /url: /search/?search=Handbooks&pageCount=1
            - listitem [ref=e642]:
              - link "Hybrid" [ref=e643] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e645]:
              - link "Contact" [ref=e646] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e648]:
              - link "Swift" [ref=e649] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
      - generic [ref=e652]:
        - generic [ref=e653]:
          - generic [ref=e654]: Models
          - list [ref=e655]:
            - listitem [ref=e656]:
              - link "e Vitara" [ref=e657] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/e-vitara/
            - listitem [ref=e658]:
              - link "Swift" [ref=e659] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swift/
            - listitem [ref=e660]:
              - link "Vitara" [ref=e661] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/vitara/
            - listitem [ref=e662]:
              - link "S-Cross" [ref=e663] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/s-cross/
            - listitem [ref=e664]:
              - link "Swace" [ref=e665] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swace/
            - listitem [ref=e666]:
              - link "Ignis" [ref=e667] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/ignis/
            - listitem [ref=e668]:
              - link "Jimny" [ref=e669] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/jimny/
        - generic [ref=e670]:
          - generic [ref=e671]: About Suzuki
          - list [ref=e672]:
            - listitem [ref=e673]:
              - link "About Us" [ref=e674] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/about-us/
            - listitem [ref=e675]:
              - link "Contact Us" [ref=e676] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
        - generic [ref=e677]:
          - generic [ref=e678]: Suzuki Global
          - list [ref=e679]:
            - listitem [ref=e680]:
              - link "Suzuki Marine, opens in new tab" [ref=e681] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/
                - text: Suzuki Marine
        - generic [ref=e682]:
          - generic [ref=e683]: Get your Suzuki
          - list [ref=e684]:
            - listitem [ref=e685]:
              - link "Download a Brochure" [ref=e686] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/
            - listitem [ref=e687]:
              - link "Find a Dealer" [ref=e688] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/
            - listitem [ref=e689]:
              - link "Book a Test Drive" [ref=e690] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/
            - listitem [ref=e691]:
              - link "Car Configurator" [ref=e692] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/configure/
        - generic [ref=e693]:
          - generic [ref=e694]: Useful Information
          - list [ref=e695]:
            - listitem [ref=e696]:
              - link "Contact Us" [ref=e697] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
            - listitem [ref=e698]:
              - link "Privacy Policy" [ref=e699] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/
            - listitem [ref=e700]:
              - link "Cookie Policy" [ref=e701] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/cookie-policy/
            - listitem [ref=e702]:
              - link "Quality Policy" [ref=e703] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
            - listitem [ref=e704]:
              - link "Legal" [ref=e705] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/terms-of-use/
            - listitem [ref=e706]:
              - link "Accessibility Statement" [ref=e707] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-gb-accessibility-statement-cars-suzuki-ie.pdf?isIrelandSite=true
            - listitem [ref=e708]:
              - link "Suzuki Sharing Data Service, opens in new tab" [ref=e709] [cursor=pointer]:
                - /url: https://www.globalsuzuki.com/cookies/confirm/index_datasharing.html
                - text: Suzuki Sharing Data Service
            - listitem [ref=e710]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e711] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
                - text: Human Trafficking Statement
            - listitem [ref=e712]:
              - link "Certificate of Conformity" [ref=e713] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/certificate-of-conformity/
            - listitem [ref=e714]:
              - link "Cyber Essentials Certificate" [ref=e715] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/cyber-essentials-certificate/
            - listitem [ref=e716]:
              - link "Sitemap" [ref=e717] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
            - listitem [ref=e718]:
              - link "Manage Cookies" [ref=e719] [cursor=pointer]:
                - /url: /find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - generic [ref=e720]:
          - generic [ref=e721]: Suzuki on social media
          - generic [ref=e722]:
            - link "Visit our Facebook page" [ref=e723] [cursor=pointer]:
              - /url: https://www.facebook.com/suzukiireland/
            - link "Visit our X (formerly Twitter) page" [ref=e724] [cursor=pointer]:
              - /url: http://twitter.com/suzukiireland
            - link "Visit our Instagram page" [ref=e725] [cursor=pointer]:
              - /url: https://www.instagram.com/suzukiireland/
            - link "Visit our YouTube page" [ref=e726] [cursor=pointer]:
              - /url: http://www.youtube.com/user/suzukiireland
      - list "Legal and policy links" [ref=e727]:
        - listitem [ref=e728]:
          - link "Quality Policy" [ref=e729] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e730]:
          - link "Human Trafficking Statement" [ref=e731] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e732]:
          - link "Manage Cookies" [ref=e733] [cursor=pointer]:
            - /url: /find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - listitem [ref=e734]:
          - link "Sitemap" [ref=e735] [cursor=pointer]:
            - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e736] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e737]
  - alert [ref=e738]
```

# Test source

```ts
  314 |   await businessDetailsForm.fillBusinessDetailsROI();
  315 | 
  316 |   await allure.step("Click Review booking", async () => {
  317 |     await page.getByRole("button", { name: "Review booking" }).first().click();
  318 |   });
  319 |   await allure.step("Click Confirm booking", async () => {
  320 |     await page.getByRole("button", { name: "Confirm booking" }).nth(1).click();
  321 |   });
  322 |   await allure.step(
  323 |     "Verify Booking confirmed heading is displayed",
  324 |     async () => {
  325 |       await expect(
  326 |         page.getByRole("heading", { name: "Booking confirmed" }),
  327 |       ).toBeVisible();
  328 |     },
  329 |   );
  330 | });
  331 | test("Request a test drive - 3 products", async ({ page }) => {
  332 |   await allure.epic("Test Drive");
  333 |   await allure.feature("Requesting test drive");
  334 |   await allure.severity(Severity.CRITICAL);
  335 |   await allure.description(
  336 |     "User is able to succesfully request a test drive - 3 products",
  337 |   );
  338 |   await allure.owner("QA Team");
  339 |   await allure.tag("smoke");
  340 |   await page.goto(
  341 |     "https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  342 |   );
  343 |   await acceptCookiesIfPresent(page);
  344 | 
  345 |   await allure.step("Select customer type Business", async () => {
  346 |     await page.locator('label').filter({ hasText: 'Business' }).click();
  347 |   });
  348 |   await allure.step("Select 3 models", async () => {
  349 |     await page.locator('#main-content').getByText('VITARA', { exact: true }).click();
  350 |     await page.locator('#main-content').getByText('e VITARA', { exact: true }).click();
  351 |     await page.locator('.styles_toggle__e0m3u > img').first().click();
  352 |   });
  353 |   await allure.step("Click Choose a Dealer", async () => {
  354 |     await page.getByRole("button", { name: "Choose a Dealer" }).click();
  355 |   });
  356 |   await allure.step("Enter postcode or location", async () => {
  357 |     await page
  358 |       .getByRole("searchbox", { name: "County or town" })
  359 |       .fill("D02 X285");
  360 |   });
  361 |   await allure.step("Click search", async () => {
  362 |     await page
  363 |       .getByRole("button", { name: "Search postcode or location" })
  364 |       .click();
  365 |   });
  366 |   await allure.step("Click Your Details", async () => {
  367 |     await page.getByRole("button", { name: "Your Details" }).nth(1).click();
  368 |   });
  369 |   
  370 |   //Personal details
  371 |   const businessDetailsForm = new BusinessDetailsFormROI(page);
  372 |   await businessDetailsForm.fillBusinessDetailsROI();
  373 | 
  374 |   await allure.step("Click Review booking", async () => {
  375 |     await page.getByRole("button", { name: "Review booking" }).first().click();
  376 |   });
  377 |   await allure.step("Click Confirm booking", async () => {
  378 |     await page.getByRole("button", { name: "Confirm booking" }).nth(1).click();
  379 |   });
  380 |   await allure.step(
  381 |     "Verify Booking confirmed heading is displayed",
  382 |     async () => {
  383 |       await expect(
  384 |         page.getByRole("heading", { name: "Booking confirmed" }),
  385 |       ).toBeVisible();
  386 |     },
  387 |   );
  388 | });
  389 | test("Find a dealer - Request a callback", async ({ page }) => {
  390 |   await allure.epic("Dealer");
  391 |   await allure.feature("Request a callback");
  392 |   await allure.severity(Severity.CRITICAL);
  393 |   await allure.description(
  394 |     "User is able to find a dealer and request a callback",
  395 |   );
  396 |   await allure.owner("QA Team");
  397 |   await allure.tag("smoke");
  398 |   await page.goto(
  399 |     "https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  400 |   );
  401 |   await acceptCookiesIfPresent(page);
  402 | 
  403 |   await allure.step("Enter postcode", async () => {
  404 |     await page
  405 |       .getByRole("searchbox", { name: "County or town" })
  406 |       .fill("D01 F5P2");
  407 |   });
  408 |   await allure.step("Click Search", async () => {
  409 |     await page.getByRole("button", { name: "Search for dealers" }).click();
  410 |   });
  411 |   await allure.step("Click Request A Callback", async () => {
  412 |     await page
  413 |       .getByRole("link", { name: "Request A Call Back", exact: true })
> 414 |       .click();
      |        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  415 |   });
  416 |   await allure.step("Select Personal", async () => {
  417 |     await page.getByRole("radio", { name: "Customer type Personal" }).check();
  418 |   });
  419 | 
  420 |   //Motability details
  421 |   const motabilityDetailsForm = new MotabilityDetailsForm(page);
  422 |   await motabilityDetailsForm.fillMotabilityDetails();
  423 | 
  424 |   await allure.step("Accept Email opt in", async () => {
  425 |     await page.getByRole("checkbox", { name: "Email" }).check();
  426 |   });
  427 |   await allure.step("Click Review details", async () => {
  428 |     await page.getByRole("button", { name: "Review details" }).click();
  429 |   });
  430 |   await allure.step(
  431 |     "Verify Review your details heading is displayed",
  432 |     async () => {
  433 |       await expect(
  434 |         page.getByRole("heading", { name: "Review your details" }),
  435 |       ).toBeVisible();
  436 |     },
  437 |   );
  438 | });
  439 | test("Find a dealer - Request a test drive", async ({ page }) => {
  440 |   await allure.epic("Test Drive");
  441 |   await allure.feature("Requesting test drive");
  442 |   await allure.severity(Severity.CRITICAL);
  443 |   await allure.description(
  444 |     "User is able to find a dealer and request a test drive",
  445 |   );
  446 |   await allure.owner("QA Team");
  447 |   await allure.tag("smoke");
  448 |   await page.goto(
  449 |     "https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  450 |   );
  451 |   await acceptCookiesIfPresent(page);
  452 | 
  453 |   await allure.step("Enter postcode", async () => {
  454 |     await page
  455 |       .getByRole("searchbox", { name: "County or town" })
  456 |       .fill("D01 F5P2");
  457 |   });
  458 |   await allure.step("Click Search", async () => {
  459 |     await page.getByRole("button", { name: "Search for dealers" }).click();
  460 |   });
  461 |   await allure.step("Click Request A Test Drive", async () => {
  462 |     await page
  463 |       .locator("#main-content")
  464 |       .getByRole("link", { name: "Request A Test Drive" })
  465 |       .click();
  466 |   });
  467 |   await allure.step("Select Business type", async () => {
  468 |     await page.getByRole("radio", { name: "Customer type Business" }).check();
  469 |   });
  470 |   await allure.step("Select model", async () => {
  471 |     await page
  472 |       .locator(
  473 |         "label:nth-child(4) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
  474 |       )
  475 |       .click();
  476 |   });
  477 |   await allure.step("Click Review your booking", async () => {
  478 |     await page.getByRole("button", { name: "Review your booking" }).click();
  479 |   });
  480 |   
  481 |   //Business details
  482 |   const businessDetailsForm = new BusinessDetailsFormROI(page);
  483 |   await businessDetailsForm.fillBusinessDetailsROI();
  484 | 
  485 |   await allure.step("Accept Email opt in", async () => {
  486 |     await page.getByRole("checkbox", { name: "Email" }).check();
  487 |   });
  488 |   await allure.step("Click Review booking", async () => {
  489 |     await page.getByRole("button", { name: "Review booking" }).click();
  490 |   });
  491 |   await allure.step("Click Review booking again", async () => {
  492 |     await page.getByRole("button", { name: "Review booking" }).click();
  493 |   });
  494 | });
  495 | test("Business Enquiry - 24 cars", async ({ page }) => {
  496 |   await allure.epic("Business Enquiry");
  497 |   await allure.feature("Sending business enquiry for 24 cars");
  498 |   await allure.severity(Severity.CRITICAL);
  499 |   await allure.description("User is able to send a business enquiry for 24 cars");
  500 |   await allure.owner("QA Team");
  501 |   await allure.tag("smoke");
  502 |   await page.goto(
  503 |     "https://staging-cars-ireland.test-suzuki.co.uk/business-enquiry-form/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  504 |   );
  505 |   await acceptCookiesIfPresent(page);
  506 | 
  507 |   await allure.step("Select dealer option", async () => {
  508 |   await page.getByRole("radio", { name: "Up to 24 cars Your nearest" }).check();
  509 | });
  510 | await allure.step("Click Choose a Dealer", async () => {
  511 |   await page.getByRole("button", { name: "Choose a Dealer" }).click();
  512 | });
  513 | await allure.step("Enter postcode or location", async () => {
  514 |   await page.getByRole("searchbox", { name: "County or town" }).fill("D01 F5P2");
```