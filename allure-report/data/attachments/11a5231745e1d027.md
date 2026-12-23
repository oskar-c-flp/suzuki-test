# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W ROI.spec.ts >> Find a dealer - Request a callback
- Location: tests\4W ROI.spec.ts:389:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Review details', exact: true }) resolved to 2 elements:
    1) <button type="button" class="styles_button_wrapper__M3BJg ">…</button> aka getByRole('button', { name: 'Review details' }).first()
    2) <button type="button" class="styles_button_wrapper__M3BJg ">…</button> aka getByRole('button', { name: 'Review details' }).nth(1)

Call log:
  - waiting for getByRole('button', { name: 'Review details', exact: true })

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
      - generic [ref=e43]:
        - generic [ref=e44]:
          - generic [ref=e46]:
            - generic [ref=e47]:
              - button "Back" [ref=e48] [cursor=pointer]
              - heading "Request a callback" [level=1] [ref=e49]
              - paragraph [ref=e50]: Step 2 of 3
            - heading "Your details" [level=2] [ref=e51]
          - generic [ref=e52]:
            - generic [ref=e55]:
              - 'group "Are you a Personal or Business Customer? More information: Enquiry Type" [ref=e56]':
                - generic [ref=e57]:
                  - generic [ref=e58]: Are you a Personal or Business Customer?
                  - 'button "More information: Enquiry Type" [ref=e59] [cursor=pointer]'
                - generic [ref=e61]:
                  - generic [ref=e63]:
                    - generic [ref=e64]: Personal
                    - radio "Customer type Personal" [checked] [ref=e65] [cursor=pointer]
                  - generic [ref=e67]:
                    - generic [ref=e68]: Business
                    - radio "Customer type Business" [ref=e69] [cursor=pointer]
              - paragraph
              - paragraph [ref=e72]: Please leave your details and we will call you with all the information you need
              - generic [ref=e74]:
                - generic [ref=e75]:
                  - generic [ref=e76]:
                    - generic [ref=e77]: List collapsed.
                    - generic:
                      - generic:
                        - text: Title
                        - generic: required
                        - generic: (required)
                    - combobox "Title required" [ref=e79] [cursor=pointer]:
                      - generic [ref=e80]: Mr
                  - paragraph
                - generic [ref=e81]:
                  - generic [ref=e82]:
                    - generic [ref=e83]:
                      - text: First name
                      - generic [ref=e84]: (required)
                      - text: (required)
                    - textbox "First name (required)" [ref=e85]:
                      - /placeholder: ""
                      - text: Test
                  - paragraph
                - generic [ref=e86]:
                  - generic [ref=e87]:
                    - generic [ref=e88]:
                      - text: Last name
                      - generic [ref=e89]: (required)
                      - text: (required)
                    - textbox "Last name (required)" [ref=e90]:
                      - /placeholder: ""
                      - text: Data
                  - paragraph
                - generic [ref=e92]:
                  - generic [ref=e93]:
                    - generic [ref=e94]:
                      - text: Eircode
                      - generic [ref=e95]: (required)
                      - text: (required)
                    - textbox "Eircode (required)" [ref=e96]:
                      - /placeholder: ""
                      - text: D02 Y006
                  - paragraph
                - generic [ref=e97]:
                  - generic [ref=e98]:
                    - generic [ref=e99]:
                      - text: Building number / name
                      - generic [ref=e100]: (required)
                      - text: (required)
                    - textbox "Building number / name (required)" [ref=e101]:
                      - /placeholder: ""
                      - text: 7E
                  - paragraph
                - generic [ref=e102]:
                  - generic [ref=e103]:
                    - generic [ref=e104]:
                      - text: Email
                      - generic [ref=e105]: (required)
                      - text: (required)
                    - textbox "Email (required)" [ref=e106]:
                      - /placeholder: ""
                      - text: test@gmail.com
                  - paragraph
                - generic [ref=e107]:
                  - generic [ref=e108]:
                    - generic [ref=e109]:
                      - text: Phone Number
                      - generic [ref=e110]: (required)
                      - text: (required)
                    - textbox "Phone Number (required)" [ref=e111]:
                      - /placeholder: ""
                      - text: "022845456"
                  - paragraph
              - generic [ref=e113]:
                - text: Suzuki GB PLC and our
                - link "authorised Dealer network (opens in new tab)" [ref=e115] [cursor=pointer]:
                  - /url: /find-a-dealer/
                  - text: authorised Dealer network
                  - generic [ref=e116]: (opens in new tab)
                - text: value your privacy and are committed to protecting your data. If you'd like to receive updates on news, offers, and services, simply OPT IN by checking the boxes below.
              - generic [ref=e117]:
                - generic [ref=e118]:
                  - generic [ref=e119]: Phone
                  - checkbox "Phone" [ref=e121] [cursor=pointer]
                - generic [ref=e122]:
                  - generic [ref=e123]: Email
                  - checkbox "Email" [checked] [active] [ref=e125] [cursor=pointer]
                - generic [ref=e126]:
                  - generic [ref=e127]: SMS
                  - checkbox "SMS" [ref=e129] [cursor=pointer]
              - generic [ref=e131]:
                - text: To find out more, please see
                - link "SGB’s Privacy Policy (opens in new tab)" [ref=e133] [cursor=pointer]:
                  - /url: /privacy/
                  - text: SGB’s Privacy Policy
                  - generic [ref=e134]: (opens in new tab)
                - text: . You can withdraw your consent to receiving communications at any time by emailing
                - link "customerservices@suzuki.co.uk" [ref=e135] [cursor=pointer]:
                  - /url: mailto:customerservices@suzuki.co.uk
                - text: .
            - button "Review details" [ref=e139] [cursor=pointer]
        - status [ref=e142]: Showing Personal customer form
      - button [ref=e144] [cursor=pointer]:
        - img "Back to Top" [ref=e145]
    - contentinfo [ref=e146]:
      - generic [ref=e147]:
        - paragraph [ref=e148]: Not finished? It's all here...
        - generic [ref=e149]:
          - button "Search for results" [ref=e150] [cursor=pointer]:
            - img "Search icon" [ref=e151]
          - searchbox "Search" [ref=e152]
        - generic [ref=e153]:
          - generic [ref=e154]: "Popular searches:"
          - list [ref=e155]:
            - listitem [ref=e156]:
              - link "Vitara" [ref=e157] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e159]:
              - link "Dealers" [ref=e160] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e162]:
              - link "Handbooks" [ref=e163] [cursor=pointer]:
                - /url: /search/?search=Handbooks&pageCount=1
            - listitem [ref=e165]:
              - link "Hybrid" [ref=e166] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e168]:
              - link "Contact" [ref=e169] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e171]:
              - link "Swift" [ref=e172] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
      - generic [ref=e175]:
        - generic [ref=e176]:
          - generic [ref=e177]: Models
          - list [ref=e178]:
            - listitem [ref=e179]:
              - link "e Vitara" [ref=e180] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/e-vitara/
            - listitem [ref=e181]:
              - link "Swift" [ref=e182] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swift/
            - listitem [ref=e183]:
              - link "Vitara" [ref=e184] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/vitara/
            - listitem [ref=e185]:
              - link "S-Cross" [ref=e186] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/s-cross/
            - listitem [ref=e187]:
              - link "Swace" [ref=e188] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swace/
            - listitem [ref=e189]:
              - link "Ignis" [ref=e190] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/ignis/
            - listitem [ref=e191]:
              - link "Jimny" [ref=e192] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/jimny/
        - generic [ref=e193]:
          - generic [ref=e194]: About Suzuki
          - list [ref=e195]:
            - listitem [ref=e196]:
              - link "About Us" [ref=e197] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/about-us/
            - listitem [ref=e198]:
              - link "Contact Us" [ref=e199] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
        - generic [ref=e200]:
          - generic [ref=e201]: Suzuki Global
          - list [ref=e202]:
            - listitem [ref=e203]:
              - link "Suzuki Marine, opens in new tab" [ref=e204] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/
                - text: Suzuki Marine
        - generic [ref=e205]:
          - generic [ref=e206]: Get your Suzuki
          - list [ref=e207]:
            - listitem [ref=e208]:
              - link "Download a Brochure" [ref=e209] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/
            - listitem [ref=e210]:
              - link "Find a Dealer" [ref=e211] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/
            - listitem [ref=e212]:
              - link "Book a Test Drive" [ref=e213] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/
            - listitem [ref=e214]:
              - link "Car Configurator" [ref=e215] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/configure/
        - generic [ref=e216]:
          - generic [ref=e217]: Useful Information
          - list [ref=e218]:
            - listitem [ref=e219]:
              - link "Contact Us" [ref=e220] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
            - listitem [ref=e221]:
              - link "Privacy Policy" [ref=e222] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/
            - listitem [ref=e223]:
              - link "Cookie Policy" [ref=e224] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/cookie-policy/
            - listitem [ref=e225]:
              - link "Quality Policy" [ref=e226] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
            - listitem [ref=e227]:
              - link "Legal" [ref=e228] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/terms-of-use/
            - listitem [ref=e229]:
              - link "Accessibility Statement" [ref=e230] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-gb-accessibility-statement-cars-suzuki-ie.pdf?isIrelandSite=true
            - listitem [ref=e231]:
              - link "Suzuki Sharing Data Service, opens in new tab" [ref=e232] [cursor=pointer]:
                - /url: https://www.globalsuzuki.com/cookies/confirm/index_datasharing.html
                - text: Suzuki Sharing Data Service
            - listitem [ref=e233]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e234] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
                - text: Human Trafficking Statement
            - listitem [ref=e235]:
              - link "Certificate of Conformity" [ref=e236] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/certificate-of-conformity/
            - listitem [ref=e237]:
              - link "Cyber Essentials Certificate" [ref=e238] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/cyber-essentials-certificate/
            - listitem [ref=e239]:
              - link "Sitemap" [ref=e240] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
            - listitem [ref=e241]:
              - link "Manage Cookies" [ref=e242] [cursor=pointer]:
                - /url: /request-a-callback/?dealer=YTEyYzgyZTQtNTU3Ni00YWE5LWFjMjAtZTA5MGE3MTBiNDgz&postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMENhbGwlMjBCYWNr#
        - generic [ref=e243]:
          - generic [ref=e244]: Suzuki on social media
          - generic [ref=e245]:
            - link "Visit our Facebook page" [ref=e246] [cursor=pointer]:
              - /url: https://www.facebook.com/suzukiireland/
            - link "Visit our X (formerly Twitter) page" [ref=e247] [cursor=pointer]:
              - /url: http://twitter.com/suzukiireland
            - link "Visit our Instagram page" [ref=e248] [cursor=pointer]:
              - /url: https://www.instagram.com/suzukiireland/
            - link "Visit our YouTube page" [ref=e249] [cursor=pointer]:
              - /url: http://www.youtube.com/user/suzukiireland
      - list "Legal and policy links" [ref=e250]:
        - listitem [ref=e251]:
          - link "Quality Policy" [ref=e252] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e253]:
          - link "Human Trafficking Statement" [ref=e254] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e255]:
          - link "Manage Cookies" [ref=e256] [cursor=pointer]:
            - /url: /request-a-callback/?dealer=YTEyYzgyZTQtNTU3Ni00YWE5LWFjMjAtZTA5MGE3MTBiNDgz&postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMENhbGwlMjBCYWNr#
        - listitem [ref=e257]:
          - link "Sitemap" [ref=e258] [cursor=pointer]:
            - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e259] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e260]
  - alert [ref=e261]: Request A Call Back | Suzuki Cars Ireland
```

# Test source

```ts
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
  412 |     await page.getByRole('link', { name: 'Request a Call Back' }).click();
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
> 426 |     await page.getByRole("button", { name: "Review details", exact: true }).click();
      |                                                                             ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Review details', exact: true }) resolved to 2 elements:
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
  437 | test("Find a dealer - Request a test drive", async ({ page }) => {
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
  476 |     await page.getByRole("button", { name: "Review your booking" }).click();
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
  487 |     await page.getByRole("button", { name: "Review booking" }).click();
  488 |   });
  489 |   await allure.step("Click Review booking again", async () => {
  490 |     await page.getByRole("button", { name: "Review booking" }).click();
  491 |   });
  492 | });
  493 | test("Business Enquiry - 24 cars", async ({ page }) => {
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
  513 | });
  514 | await allure.step("Click search", async () => {
  515 |   await page.getByRole("button", { name: "Search postcode or location" }).click();
  516 | });
  517 | await allure.step("Click Your details", async () => {
  518 |   await page.getByRole("button", { name: "Your details" }).nth(1).click();
  519 | });
  520 | 
  521 | //Business details
  522 | const businessDetailsForm = new BusinessDetailsFormROI(page);
  523 | await businessDetailsForm.fillBusinessDetailsROI();
  524 | 
  525 | await allure.step("Accept Email opt in", async () => {
  526 |   await page.getByRole("checkbox", { name: "Email" }).check();
```