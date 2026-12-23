# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W ROI.spec.ts >> Find a dealer - Request a test drive
- Location: tests\4W ROI.spec.ts:437:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Review your booking' }) resolved to 2 elements:
    1) <button disabled type="button" class="styles_button_wrapper__M3BJg styles_button_disabled__zhtRU">…</button> aka getByRole('button', { name: 'Review your booking' }).first()
    2) <button disabled type="button" class="styles_button_wrapper__M3BJg styles_button_disabled__zhtRU">…</button> aka getByRole('button', { name: 'Review your booking' }).nth(1)

Call log:
  - waiting for getByRole('button', { name: 'Review your booking' })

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
              - heading "Book a Suzuki Test Drive" [level=1] [ref=e49]
              - paragraph [ref=e50]: Step 1 of 4
            - heading "Choose your Suzuki" [level=2] [ref=e51]
          - generic [ref=e52]:
            - generic [ref=e53]:
              - 'group "Are you a Personal or Business Customer? required More information: Enquiry Type" [ref=e54]':
                - generic [ref=e55]:
                  - generic [ref=e56]:
                    - text: Are you a Personal or Business Customer?
                    - generic [ref=e57]: required
                    - generic [ref=e58]: "*"
                  - 'button "More information: Enquiry Type" [ref=e59] [cursor=pointer]'
                - generic [ref=e61]:
                  - generic [ref=e63]:
                    - generic [ref=e64]: Personal
                    - radio "Customer type Personal" [ref=e65] [cursor=pointer]
                  - generic [ref=e67]:
                    - generic [ref=e68]: Business
                    - radio "Customer type Business" [checked] [ref=e69] [cursor=pointer]
              - paragraph
              - paragraph [ref=e73]:
                - text: Choose the model (or models!) you are interested in.
                - link "Enquiry":
                  - /url: https://staging-cars.test-suzuki.co.uk/business/enquiry/
              - group "Which cars would you like to test drive? Select up to 3." [ref=e74]:
                - generic [ref=e76] [cursor=pointer]:
                  - checkbox "S-CROSS" [ref=e77]
                  - generic [ref=e78]: S-CROSS
                - generic [ref=e81] [cursor=pointer]:
                  - checkbox "SWIFT" [ref=e82]
                  - generic [ref=e83]: SWIFT
                - generic [ref=e86] [cursor=pointer]:
                  - checkbox "VITARA" [checked] [active] [ref=e87]
                  - generic [ref=e88]: VITARA
                - generic [ref=e91] [cursor=pointer]:
                  - checkbox "e VITARA" [ref=e92]
                  - generic [ref=e93]: e VITARA
            - button "Review your booking" [ref=e98] [cursor=pointer]
        - status [ref=e101]
      - generic [ref=e105]:
        - paragraph [ref=e106]:
          - strong [ref=e107]: e Vitara Finance Example
        - paragraph [ref=e108]: "Finance Example: Suzuki e Vitara 49kWh Motion. On the Road Price† €33,395.00^. Customer Deposit / Trade In €8,714.92. Total Amount of Credit €24,680.08. 36 monthly payments of €295. Term 37 months. Total Cost of Credit €0. GMFV†† (Optional Final Payment) € 14,060.08. Total Amount Payable €33,395. Fixed APR 0%* (Annual Percentage Rate) as at 1st January 2027. Borrowing Rate 0%."
        - paragraph [ref=e109]
        - paragraph [ref=e110]: ^Price shown includes maximum available SEAI grant available to private customers and applicable VRT relief. Please note the VRT relief is applied based on current Revenue rules and may vary depending on your final vehicle configuration. Terms and conditions apply and government subsidies are subject to approval. Please contact your local Suzuki dealer for further information.
        - paragraph [ref=e111]
        - paragraph [ref=e112]:
          - strong [ref=e113]: Swift Finance Example
        - paragraph [ref=e114]: "Finance Example: Suzuki Swift 1.2 Mild Hybrid Motion. On the Road Price† €23,145.00. Customer Deposit / Trade In €4,819.54. Total Amount of Credit €18,325.46. 36 monthly payments of €225. Term 37 months. Total Cost of Credit €0. GMFV†† (Optional Final Payment) €10,225.46. Total Amount Payable €23,145 Fixed APR 0%* (Annual Percentage Rate) as at 1st January 2027. Borrowing Rate 0%."
        - paragraph [ref=e115]
        - paragraph [ref=e116]: †Includes delivery and related charges €400. Model is shown for illustrative purposes only.
        - paragraph [ref=e117]
        - paragraph [ref=e118]
        - paragraph [ref=e119]: ††The Guaranteed Minimum Future Value (GMFV) is payable if you renew or retain the vehicle at the end of the agreement. Further charges may be applied by your Suzuki Dealer subject to kilometre limits/condition of the vehicle.
        - paragraph [ref=e120]
        - paragraph [ref=e121]: "*Lending criteria and conditions apply (over 18s only). To qualify for this finance offer, a minimum deposit of 20% is required. Rate quoted is correct as at 1st January 2027 and is subject to change. Offer available on all new e Vitara models ordered from 1st January 2027 until 31st March 2027 at participating Dealers. This is a Consumer Hire Purchase agreement provided by Bank of Ireland Finance. Your motor dealer may be paid a commission fee by Bank of Ireland Finance for arranging your finance agreement. You can ask the dealer for details of their commission arrangements and how much they may get. Ownership remains with Bank of Ireland until the optional final payment is made. Bank of Ireland trading as Bank of Ireland Finance is regulated by the Central Bank of Ireland."
        - paragraph [ref=e122]
        - paragraph [ref=e123]:
          - strong [ref=e124]: "Last updated on: 1st January 2027"
        - paragraph [ref=e125]
        - paragraph [ref=e127]:
          - strong [ref=e128]: "WARNING: You may have to pay charges if you pay off a hire purchase agreement early."
        - paragraph [ref=e129]
        - paragraph [ref=e131]:
          - strong [ref=e132]: "WARNING: If you do not meet the repayments on your hire purchase agreement, your account will go into arrears. This may affect your credit report, which may limit your ability to access credit, a hire purchase agreement, a consumer hire agreement or a BNPL agreement in the future."
        - paragraph [ref=e133]
        - paragraph [ref=e135]:
          - strong [ref=e136]: Caution! There is a financial cost to borrowing money.
        - paragraph [ref=e140]
      - button [ref=e142] [cursor=pointer]:
        - img "Back to Top" [ref=e143]
    - contentinfo [ref=e144]:
      - generic [ref=e145]:
        - paragraph [ref=e146]: Not finished? It's all here...
        - generic [ref=e147]:
          - button "Search for results" [ref=e148] [cursor=pointer]:
            - img "Search icon" [ref=e149]
          - searchbox "Search" [ref=e150]
        - generic [ref=e151]:
          - generic [ref=e152]: "Popular searches:"
          - list [ref=e153]:
            - listitem [ref=e154]:
              - link "Vitara" [ref=e155] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e157]:
              - link "Dealers" [ref=e158] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e160]:
              - link "Handbooks" [ref=e161] [cursor=pointer]:
                - /url: /search/?search=Handbooks&pageCount=1
            - listitem [ref=e163]:
              - link "Hybrid" [ref=e164] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e166]:
              - link "Contact" [ref=e167] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e169]:
              - link "Swift" [ref=e170] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
      - generic [ref=e173]:
        - generic [ref=e174]:
          - generic [ref=e175]: Models
          - list [ref=e176]:
            - listitem [ref=e177]:
              - link "e Vitara" [ref=e178] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/e-vitara/
            - listitem [ref=e179]:
              - link "Swift" [ref=e180] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swift/
            - listitem [ref=e181]:
              - link "Vitara" [ref=e182] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/vitara/
            - listitem [ref=e183]:
              - link "S-Cross" [ref=e184] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/s-cross/
            - listitem [ref=e185]:
              - link "Swace" [ref=e186] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swace/
            - listitem [ref=e187]:
              - link "Ignis" [ref=e188] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/ignis/
            - listitem [ref=e189]:
              - link "Jimny" [ref=e190] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/jimny/
        - generic [ref=e191]:
          - generic [ref=e192]: About Suzuki
          - list [ref=e193]:
            - listitem [ref=e194]:
              - link "About Us" [ref=e195] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/about-us/
            - listitem [ref=e196]:
              - link "Contact Us" [ref=e197] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
        - generic [ref=e198]:
          - generic [ref=e199]: Suzuki Global
          - list [ref=e200]:
            - listitem [ref=e201]:
              - link "Suzuki Marine, opens in new tab" [ref=e202] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/
                - text: Suzuki Marine
        - generic [ref=e203]:
          - generic [ref=e204]: Get your Suzuki
          - list [ref=e205]:
            - listitem [ref=e206]:
              - link "Download a Brochure" [ref=e207] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/
            - listitem [ref=e208]:
              - link "Find a Dealer" [ref=e209] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/
            - listitem [ref=e210]:
              - link "Book a Test Drive" [ref=e211] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/
            - listitem [ref=e212]:
              - link "Car Configurator" [ref=e213] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/configure/
        - generic [ref=e214]:
          - generic [ref=e215]: Useful Information
          - list [ref=e216]:
            - listitem [ref=e217]:
              - link "Contact Us" [ref=e218] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
            - listitem [ref=e219]:
              - link "Privacy Policy" [ref=e220] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/
            - listitem [ref=e221]:
              - link "Cookie Policy" [ref=e222] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/cookie-policy/
            - listitem [ref=e223]:
              - link "Quality Policy" [ref=e224] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
            - listitem [ref=e225]:
              - link "Legal" [ref=e226] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/terms-of-use/
            - listitem [ref=e227]:
              - link "Accessibility Statement" [ref=e228] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-gb-accessibility-statement-cars-suzuki-ie.pdf?isIrelandSite=true
            - listitem [ref=e229]:
              - link "Suzuki Sharing Data Service, opens in new tab" [ref=e230] [cursor=pointer]:
                - /url: https://www.globalsuzuki.com/cookies/confirm/index_datasharing.html
                - text: Suzuki Sharing Data Service
            - listitem [ref=e231]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e232] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
                - text: Human Trafficking Statement
            - listitem [ref=e233]:
              - link "Certificate of Conformity" [ref=e234] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/certificate-of-conformity/
            - listitem [ref=e235]:
              - link "Cyber Essentials Certificate" [ref=e236] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/cyber-essentials-certificate/
            - listitem [ref=e237]:
              - link "Sitemap" [ref=e238] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
            - listitem [ref=e239]:
              - link "Manage Cookies" [ref=e240] [cursor=pointer]:
                - /url: /request-a-test-drive/?dealer=YTEyYzgyZTQtNTU3Ni00YWE5LWFjMjAtZTA5MGE3MTBiNDgz&postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMFRlc3QlMjBEcml2ZQ#
        - generic [ref=e241]:
          - generic [ref=e242]: Suzuki on social media
          - generic [ref=e243]:
            - link "Visit our Facebook page" [ref=e244] [cursor=pointer]:
              - /url: https://www.facebook.com/suzukiireland/
            - link "Visit our X (formerly Twitter) page" [ref=e245] [cursor=pointer]:
              - /url: http://twitter.com/suzukiireland
            - link "Visit our Instagram page" [ref=e246] [cursor=pointer]:
              - /url: https://www.instagram.com/suzukiireland/
            - link "Visit our YouTube page" [ref=e247] [cursor=pointer]:
              - /url: http://www.youtube.com/user/suzukiireland
      - list "Legal and policy links" [ref=e248]:
        - listitem [ref=e249]:
          - link "Quality Policy" [ref=e250] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e251]:
          - link "Human Trafficking Statement" [ref=e252] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e253]:
          - link "Manage Cookies" [ref=e254] [cursor=pointer]:
            - /url: /request-a-test-drive/?dealer=YTEyYzgyZTQtNTU3Ni00YWE5LWFjMjAtZTA5MGE3MTBiNDgz&postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMFRlc3QlMjBEcml2ZQ#
        - listitem [ref=e255]:
          - link "Sitemap" [ref=e256] [cursor=pointer]:
            - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e257] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e258]
  - alert [ref=e259]: Book a Suzuki Test Drive Today | Suzuki Cars Ireland
```

# Test source

```ts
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
> 476 |     await page.getByRole("button", { name: "Review your booking" }).click();
      |                                                                     ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Review your booking' }) resolved to 2 elements:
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
  527 | });
  528 | await allure.step("Click Review your enquiry", async () => {
  529 |   await page.getByRole("button", { name: "Review your enquiry" }).click();
  530 | });
  531 | await allure.step("Click Send enquiry", async () => {
  532 |   await page.getByRole("button", { name: "Send enquiry" }).click();
  533 | });
  534 | await allure.step("Verify Thank you message is displayed", async () => {
  535 |   await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  536 | });
  537 | });
  538 | 
  539 | test("Business Enquiry - 25+ cars", async ({ page }) => { // VALIDATION NOT WORKING HERE
  540 |   await allure.epic("Business Enquiry");
  541 |   await allure.feature("Sending business enquiry for 25+ cars");
  542 |   await allure.severity(Severity.CRITICAL);
  543 |   await allure.description("User is able to send a business enquiry for 25+ cars");
  544 |   await allure.owner("QA Team");
  545 |   await allure.tag("smoke");
  546 |   await page.goto(
  547 |     "https://staging-cars-ireland.test-suzuki.co.uk/business-enquiry-form/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  548 |   );
  549 |   await acceptCookiesIfPresent(page);
  550 | 
  551 |   await allure.step("Select dealer option", async () => {
  552 |   await page.getByRole('radio', { name: '25+ cars The Suzuki buiness' }).check();
  553 | });
  554 | await allure.step("Click Choose a Dealer", async () => {
  555 |   await page.getByRole("button", { name: "Choose a Dealer" }).click();
  556 | });
  557 | // await allure.step("Enter postcode or location", async () => {
  558 | //   await page.getByRole("searchbox", { name: "Postcode or location" }).fill("MK4 4AE");
  559 | // });
  560 | // await allure.step("Click search", async () => {
  561 | //   await page.getByRole("button", { name: "Search postcode or location" }).click();
  562 | // });
  563 | // await allure.step("Click Your details", async () => {
  564 | //   await page.getByRole("button", { name: "Your details" }).nth(1).click();
  565 | // });
  566 | 
  567 | //Business details
  568 | const businessDetailsForm = new BusinessDetailsFormROI(page);
  569 | await businessDetailsForm.fillBusinessDetailsROI();
  570 | 
  571 | await allure.step("Accept Email opt in", async () => {
  572 |   await page.getByRole("checkbox", { name: "Email" }).check();
  573 | });
  574 | await allure.step("Click Review your enquiry", async () => {
  575 |   await page.getByRole("button", { name: "Review your enquiry" }).click();
  576 | });
```