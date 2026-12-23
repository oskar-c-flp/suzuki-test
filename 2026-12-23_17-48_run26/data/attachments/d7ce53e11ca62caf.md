# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W ROI.spec.ts >> Find a dealer - Request a callback
- Location: tests/4W ROI.spec.ts:389:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Request a Call Back' })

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
        - status [ref=e48]: No dealer results found for this search.
        - status [ref=e49]
        - generic [ref=e50]:
          - generic [ref=e51]:
            - heading "FIND A DEALER" [level=1] [ref=e53]
            - generic [ref=e55]:
              - generic [ref=e56]:
                - generic [ref=e57]:
                  - generic: County or town
                  - searchbox "County or town" [ref=e58]: D01 F5P2
                  - button "Search for dealers" [active] [ref=e59] [cursor=pointer]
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
            - paragraph [ref=e111]: other local dealers
        - generic [ref=e114]:
          - generic:
            - button "Keyboard shortcuts"
          - region "Map" [ref=e115]
          - generic [ref=e116]:
            - generic [ref=e195]:
              - generic:
                - generic:
                  - generic [ref=e197] [cursor=pointer]: "2"
                  - generic [ref=e199] [cursor=pointer]: "4"
                  - generic [ref=e201] [cursor=pointer]: "10"
                  - generic [ref=e203] [cursor=pointer]: "7"
                  - generic [ref=e205] [cursor=pointer]: "2"
                  - button [ref=e207] [cursor=pointer]
            - iframe [ref=e208]:
              
            - generic [ref=e210] [cursor=pointer]:
              - button "Zoom in" [ref=e211]
              - button "Zoom out" [ref=e213]
            - link "Open this area in Google Maps (opens a new window)" [ref=e215] [cursor=pointer]:
              - /url: https://maps.google.com/maps?ll=53.349333,-6.260659&z=6&t=m&hl=en-US&gl=US&mapclient=apiv3
              - img "Google" [ref=e217]
            - generic [ref=e218]:
              - button "Keyboard shortcuts" [ref=e224] [cursor=pointer]
              - generic [ref=e225]: Map data ©2026 GeoBasis-DE/BKG (©2009), Google, Inst. Geogr. Nacional
              - link "Terms (opens in new tab)" [ref=e234] [cursor=pointer]:
                - /url: https://www.google.com/intl/en-US_US/help/terms_maps.html
                - text: Terms
    - contentinfo [ref=e235]:
      - generic [ref=e236]:
        - paragraph [ref=e237]: Not finished? It's all here...
        - generic [ref=e238]:
          - button "Search for results" [ref=e239] [cursor=pointer]:
            - img "Search icon" [ref=e240]
          - searchbox "Search" [ref=e241]
        - generic [ref=e242]:
          - generic [ref=e243]: "Popular searches:"
          - list [ref=e244]:
            - listitem [ref=e245]:
              - link "Vitara" [ref=e246] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e248]:
              - link "Dealers" [ref=e249] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e251]:
              - link "Handbooks" [ref=e252] [cursor=pointer]:
                - /url: /search/?search=Handbooks&pageCount=1
            - listitem [ref=e254]:
              - link "Hybrid" [ref=e255] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e257]:
              - link "Contact" [ref=e258] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e260]:
              - link "Swift" [ref=e261] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
      - generic [ref=e264]:
        - generic [ref=e265]:
          - generic [ref=e266]: Models
          - list [ref=e267]:
            - listitem [ref=e268]:
              - link "e Vitara" [ref=e269] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/e-vitara/
            - listitem [ref=e270]:
              - link "Swift" [ref=e271] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swift/
            - listitem [ref=e272]:
              - link "Vitara" [ref=e273] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/vitara/
            - listitem [ref=e274]:
              - link "S-Cross" [ref=e275] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/s-cross/
            - listitem [ref=e276]:
              - link "Swace" [ref=e277] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swace/
            - listitem [ref=e278]:
              - link "Ignis" [ref=e279] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/ignis/
            - listitem [ref=e280]:
              - link "Jimny" [ref=e281] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/jimny/
        - generic [ref=e282]:
          - generic [ref=e283]: About Suzuki
          - list [ref=e284]:
            - listitem [ref=e285]:
              - link "About Us" [ref=e286] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/about-us/
            - listitem [ref=e287]:
              - link "Contact Us" [ref=e288] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
        - generic [ref=e289]:
          - generic [ref=e290]: Suzuki Global
          - list [ref=e291]:
            - listitem [ref=e292]:
              - link "Suzuki Marine, opens in new tab" [ref=e293] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/
                - text: Suzuki Marine
        - generic [ref=e294]:
          - generic [ref=e295]: Get your Suzuki
          - list [ref=e296]:
            - listitem [ref=e297]:
              - link "Download a Brochure" [ref=e298] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/
            - listitem [ref=e299]:
              - link "Find a Dealer" [ref=e300] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/
            - listitem [ref=e301]:
              - link "Book a Test Drive" [ref=e302] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/
            - listitem [ref=e303]:
              - link "Car Configurator" [ref=e304] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/configure/
        - generic [ref=e305]:
          - generic [ref=e306]: Useful Information
          - list [ref=e307]:
            - listitem [ref=e308]:
              - link "Contact Us" [ref=e309] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
            - listitem [ref=e310]:
              - link "Privacy Policy" [ref=e311] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/
            - listitem [ref=e312]:
              - link "Cookie Policy" [ref=e313] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/cookie-policy/
            - listitem [ref=e314]:
              - link "Quality Policy" [ref=e315] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
            - listitem [ref=e316]:
              - link "Legal" [ref=e317] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/terms-of-use/
            - listitem [ref=e318]:
              - link "Accessibility Statement" [ref=e319] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-gb-accessibility-statement-cars-suzuki-ie.pdf?isIrelandSite=true
            - listitem [ref=e320]:
              - link "Suzuki Sharing Data Service, opens in new tab" [ref=e321] [cursor=pointer]:
                - /url: https://www.globalsuzuki.com/cookies/confirm/index_datasharing.html
                - text: Suzuki Sharing Data Service
            - listitem [ref=e322]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e323] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
                - text: Human Trafficking Statement
            - listitem [ref=e324]:
              - link "Certificate of Conformity" [ref=e325] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/certificate-of-conformity/
            - listitem [ref=e326]:
              - link "Cyber Essentials Certificate" [ref=e327] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/cyber-essentials-certificate/
            - listitem [ref=e328]:
              - link "Sitemap" [ref=e329] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
            - listitem [ref=e330]:
              - link "Manage Cookies" [ref=e331] [cursor=pointer]:
                - /url: /find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - generic [ref=e332]:
          - generic [ref=e333]: Suzuki on social media
          - generic [ref=e334]:
            - link "Visit our Facebook page" [ref=e335] [cursor=pointer]:
              - /url: https://www.facebook.com/suzukiireland/
            - link "Visit our X (formerly Twitter) page" [ref=e336] [cursor=pointer]:
              - /url: http://twitter.com/suzukiireland
            - link "Visit our Instagram page" [ref=e337] [cursor=pointer]:
              - /url: https://www.instagram.com/suzukiireland/
            - link "Visit our YouTube page" [ref=e338] [cursor=pointer]:
              - /url: http://www.youtube.com/user/suzukiireland
      - list "Legal and policy links" [ref=e339]:
        - listitem [ref=e340]:
          - link "Quality Policy" [ref=e341] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e342]:
          - link "Human Trafficking Statement" [ref=e343] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e344]:
          - link "Manage Cookies" [ref=e345] [cursor=pointer]:
            - /url: /find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - listitem [ref=e346]:
          - link "Sitemap" [ref=e347] [cursor=pointer]:
            - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e348] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e349]
  - alert [ref=e350]
```

# Test source

```ts
  312 |   //Personal details
  313 |   const businessDetailsForm = new BusinessDetailsFormROI(page);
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
> 412 |     await page.getByRole('link', { name: 'Request a Call Back' }).click();
      |                                                                   ^ Error: locator.click: Test timeout of 30000ms exceeded.
  413 |   });
  414 |   await allure.step("Select Personal", async () => {
  415 |     await page.getByRole("radio", { name: "Customer type Personal" }).check();
  416 |   });
  417 | 
  418 |   //Callback details
  419 |   const motabilityDetailsForm = new MotabilityDetailsFormROI(page);
  420 |   await motabilityDetailsForm.fillMotabilityDetailsROI();
  421 | 
  422 |   await allure.step("Accept Email opt in", async () => {
  423 |     await page.getByRole("checkbox", { name: "Email" }).check();
  424 |   });
  425 |   await allure.step("Click Review details", async () => {
  426 |     await page.getByRole("button", { name: "Review details", exact: true }).first().click();
  427 |   });
  428 |   await allure.step(
  429 |     "Verify Review your details heading is displayed",
  430 |     async () => {
  431 |       await expect(
  432 |         page.getByRole("heading", { name: "Review your details" }),
  433 |       ).toBeVisible();
  434 |     },
  435 |   );
  436 | });
  437 | test("Find a dealer - Request a test drive", async ({ page }) => { //captcha
  438 |   await allure.epic("Test Drive");
  439 |   await allure.feature("Requesting test drive");
  440 |   await allure.severity(Severity.CRITICAL);
  441 |   await allure.description(
  442 |     "User is able to find a dealer and request a test drive",
  443 |   );
  444 |   await allure.owner("QA Team");
  445 |   await allure.tag("smoke");
  446 |   await page.goto(
  447 |     "https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  448 |   );
  449 |   await acceptCookiesIfPresent(page);
  450 | 
  451 |   await allure.step("Enter postcode", async () => {
  452 |     await page
  453 |       .getByRole("searchbox", { name: "County or town" })
  454 |       .fill("D01 F5P2");
  455 |   });
  456 |   await allure.step("Click Search", async () => {
  457 |     await page.getByRole("button", { name: "Search for dealers" }).click();
  458 |   });
  459 |   await allure.step("Click Request A Test Drive", async () => {
  460 |     await page
  461 |       .locator("#main-content")
  462 |       .getByRole("link", { name: "Request A Test Drive" })
  463 |       .click();
  464 |   });
  465 |   await allure.step("Select Business type", async () => {
  466 |     await page.getByRole("radio", { name: "Customer type Business" }).check();
  467 |   });
  468 |   await allure.step("Select model", async () => {
  469 |     await page
  470 |       .locator(
  471 |         "label:nth-child(4) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
  472 |       )
  473 |       .click();
  474 |   });
  475 |   await allure.step("Click Review your booking", async () => {
  476 |     await page.getByRole("button", { name: "Review your booking" }).first().click();
  477 |   });
  478 |   
  479 |   //Business details
  480 |   const businessDetailsForm = new BusinessDetailsFormROI(page);
  481 |   await businessDetailsForm.fillBusinessDetailsROI();
  482 | 
  483 |   await allure.step("Accept Email opt in", async () => {
  484 |     await page.getByRole("checkbox", { name: "Email" }).check();
  485 |   });
  486 |   await allure.step("Click Review booking", async () => {
  487 |     await page.getByRole("button", { name: "Review booking" }).first().click();
  488 |   });
  489 |   await allure.step("Click Review booking again", async () => {
  490 |     await page.getByRole("button", { name: "Review booking" }).first().click();
  491 |   });
  492 | });
  493 | test("Business Enquiry - 24 cars", async ({ page }) => { // postcode instead of eircode
  494 |   await allure.epic("Business Enquiry");
  495 |   await allure.feature("Sending business enquiry for 24 cars");
  496 |   await allure.severity(Severity.CRITICAL);
  497 |   await allure.description("User is able to send a business enquiry for 24 cars");
  498 |   await allure.owner("QA Team");
  499 |   await allure.tag("smoke");
  500 |   await page.goto(
  501 |     "https://staging-cars-ireland.test-suzuki.co.uk/business-enquiry-form/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  502 |   );
  503 |   await acceptCookiesIfPresent(page);
  504 | 
  505 |   await allure.step("Select dealer option", async () => {
  506 |   await page.getByRole("radio", { name: "Up to 24 cars Your nearest" }).check();
  507 | });
  508 | await allure.step("Click Choose a Dealer", async () => {
  509 |   await page.getByRole("button", { name: "Choose a Dealer" }).click();
  510 | });
  511 | await allure.step("Enter postcode or location", async () => {
  512 |   await page.getByRole("searchbox", { name: "County or town" }).fill("D01 F5P2");
```