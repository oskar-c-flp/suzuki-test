# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W ROI.spec.ts >> Find a dealer - Request a test drive
- Location: tests\4W ROI.spec.ts:437:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Review booking' }).first()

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
              - heading "Book a Test Drive" [level=1] [ref=e49]
              - paragraph [ref=e50]: Step 4 of 4
            - heading "Review your booking" [level=2] [ref=e51]
          - generic [ref=e52]:
            - generic [ref=e53]:
              - paragraph [ref=e56]: We will only use your personal information for the purposes of contacting you about your test drive.
              - generic [ref=e57]:
                - generic [ref=e58]:
                  - generic [ref=e59]:
                    - term [ref=e60]: Cars
                    - definition [ref=e61]: VITARA
                  - button "Edit cars section" [active] [ref=e62] [cursor=pointer]:
                    - generic [ref=e63]: Edit
                - generic [ref=e65]:
                  - generic [ref=e66]:
                    - term [ref=e67]: Dealer
                    - definition [ref=e68]:
                      - generic [ref=e69]: Gerry Caffrey Motors Ltd,
                      - generic [ref=e70]: 106 - 112 Terenure Road North,
                      - generic [ref=e71]: Terenure,
                      - text: D6W WR13
                  - button "Edit dealer section" [ref=e72] [cursor=pointer]:
                    - generic [ref=e73]: Edit
                - generic [ref=e75]:
                  - generic [ref=e76]:
                    - term [ref=e77]: Contact Details
                    - definition [ref=e78]: Test Data
                    - definition
                    - definition [ref=e79]: hello@suzuki.co.uk
                    - definition [ref=e80]: "022634646"
                  - button "Edit contact details section" [ref=e81] [cursor=pointer]:
                    - generic [ref=e82]: Edit
                - generic [ref=e84]:
                  - generic [ref=e85]:
                    - term [ref=e86]: Business Details
                    - definition [ref=e87]: Test
                    - definition [ref=e88]: Street, Town
                    - definition [ref=e89]: hello@suzuki.co.uk
                    - definition [ref=e90]: "022634646"
                  - button "Edit business details section" [ref=e91] [cursor=pointer]:
                    - generic [ref=e92]: Edit
              - generic [ref=e94]:
                - iframe [ref=e99]:
                  - generic [ref=f7e2]:
                    - generic [ref=f7e3]:
                      - checkbox "I'm not a robot" [ref=f7e7]
                      - generic [ref=f7e9]: I'm not a robot
                    - generic [ref=f7e12]: reCAPTCHA
                - paragraph [ref=e100]: Recaptcha is required
            - button "Confirm booking" [disabled] [ref=e103]
        - status [ref=e106]
      - button "Confirm booking" [disabled] [ref=e108]
      - generic [ref=e114]:
        - paragraph [ref=e115]:
          - strong [ref=e116]: e Vitara Finance Example
        - paragraph [ref=e117]: "Finance Example: Suzuki e Vitara 49kWh Motion. On the Road Price† €33,395.00^. Customer Deposit / Trade In €8,714.92. Total Amount of Credit €24,680.08. 36 monthly payments of €295. Term 37 months. Total Cost of Credit €0. GMFV†† (Optional Final Payment) € 14,060.08. Total Amount Payable €33,395. Fixed APR 0%* (Annual Percentage Rate) as at 1st January 2027. Borrowing Rate 0%."
        - paragraph [ref=e118]
        - paragraph [ref=e119]: ^Price shown includes maximum available SEAI grant available to private customers and applicable VRT relief. Please note the VRT relief is applied based on current Revenue rules and may vary depending on your final vehicle configuration. Terms and conditions apply and government subsidies are subject to approval. Please contact your local Suzuki dealer for further information.
        - paragraph [ref=e120]
        - paragraph [ref=e121]:
          - strong [ref=e122]: Swift Finance Example
        - paragraph [ref=e123]: "Finance Example: Suzuki Swift 1.2 Mild Hybrid Motion. On the Road Price† €23,145.00. Customer Deposit / Trade In €4,819.54. Total Amount of Credit €18,325.46. 36 monthly payments of €225. Term 37 months. Total Cost of Credit €0. GMFV†† (Optional Final Payment) €10,225.46. Total Amount Payable €23,145 Fixed APR 0%* (Annual Percentage Rate) as at 1st January 2027. Borrowing Rate 0%."
        - paragraph [ref=e124]
        - paragraph [ref=e125]: †Includes delivery and related charges €400. Model is shown for illustrative purposes only.
        - paragraph [ref=e126]
        - paragraph [ref=e127]
        - paragraph [ref=e128]: ††The Guaranteed Minimum Future Value (GMFV) is payable if you renew or retain the vehicle at the end of the agreement. Further charges may be applied by your Suzuki Dealer subject to kilometre limits/condition of the vehicle.
        - paragraph [ref=e129]
        - paragraph [ref=e130]: "*Lending criteria and conditions apply (over 18s only). To qualify for this finance offer, a minimum deposit of 20% is required. Rate quoted is correct as at 1st January 2027 and is subject to change. Offer available on all new e Vitara models ordered from 1st January 2027 until 31st March 2027 at participating Dealers. This is a Consumer Hire Purchase agreement provided by Bank of Ireland Finance. Your motor dealer may be paid a commission fee by Bank of Ireland Finance for arranging your finance agreement. You can ask the dealer for details of their commission arrangements and how much they may get. Ownership remains with Bank of Ireland until the optional final payment is made. Bank of Ireland trading as Bank of Ireland Finance is regulated by the Central Bank of Ireland."
        - paragraph [ref=e131]
        - paragraph [ref=e132]:
          - strong [ref=e133]: "Last updated on: 1st January 2027"
        - paragraph [ref=e134]
        - paragraph [ref=e136]:
          - strong [ref=e137]: "WARNING: You may have to pay charges if you pay off a hire purchase agreement early."
        - paragraph [ref=e138]
        - paragraph [ref=e140]:
          - strong [ref=e141]: "WARNING: If you do not meet the repayments on your hire purchase agreement, your account will go into arrears. This may affect your credit report, which may limit your ability to access credit, a hire purchase agreement, a consumer hire agreement or a BNPL agreement in the future."
        - paragraph [ref=e142]
        - paragraph [ref=e144]:
          - strong [ref=e145]: Caution! There is a financial cost to borrowing money.
        - paragraph [ref=e149]
      - button [ref=e151] [cursor=pointer]:
        - img "Back to Top" [ref=e152]
    - contentinfo [ref=e153]:
      - generic [ref=e154]:
        - paragraph [ref=e155]: Not finished? It's all here...
        - generic [ref=e156]:
          - button "Search for results" [ref=e157] [cursor=pointer]:
            - img "Search icon" [ref=e158]
          - searchbox "Search" [ref=e159]
        - generic [ref=e160]:
          - generic [ref=e161]: "Popular searches:"
          - list [ref=e162]:
            - listitem [ref=e163]:
              - link "Vitara" [ref=e164] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e166]:
              - link "Dealers" [ref=e167] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e169]:
              - link "Handbooks" [ref=e170] [cursor=pointer]:
                - /url: /search/?search=Handbooks&pageCount=1
            - listitem [ref=e172]:
              - link "Hybrid" [ref=e173] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e175]:
              - link "Contact" [ref=e176] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e178]:
              - link "Swift" [ref=e179] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
      - generic [ref=e182]:
        - generic [ref=e183]:
          - generic [ref=e184]: Models
          - list [ref=e185]:
            - listitem [ref=e186]:
              - link "e Vitara" [ref=e187] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/e-vitara/
            - listitem [ref=e188]:
              - link "Swift" [ref=e189] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swift/
            - listitem [ref=e190]:
              - link "Vitara" [ref=e191] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/vitara/
            - listitem [ref=e192]:
              - link "S-Cross" [ref=e193] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/s-cross/
            - listitem [ref=e194]:
              - link "Swace" [ref=e195] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swace/
            - listitem [ref=e196]:
              - link "Ignis" [ref=e197] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/ignis/
            - listitem [ref=e198]:
              - link "Jimny" [ref=e199] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/jimny/
        - generic [ref=e200]:
          - generic [ref=e201]: About Suzuki
          - list [ref=e202]:
            - listitem [ref=e203]:
              - link "About Us" [ref=e204] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/about-us/
            - listitem [ref=e205]:
              - link "Contact Us" [ref=e206] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
        - generic [ref=e207]:
          - generic [ref=e208]: Suzuki Global
          - list [ref=e209]:
            - listitem [ref=e210]:
              - link "Suzuki Marine, opens in new tab" [ref=e211] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/
                - text: Suzuki Marine
        - generic [ref=e212]:
          - generic [ref=e213]: Get your Suzuki
          - list [ref=e214]:
            - listitem [ref=e215]:
              - link "Download a Brochure" [ref=e216] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/
            - listitem [ref=e217]:
              - link "Find a Dealer" [ref=e218] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/
            - listitem [ref=e219]:
              - link "Book a Test Drive" [ref=e220] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/
            - listitem [ref=e221]:
              - link "Car Configurator" [ref=e222] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/configure/
        - generic [ref=e223]:
          - generic [ref=e224]: Useful Information
          - list [ref=e225]:
            - listitem [ref=e226]:
              - link "Contact Us" [ref=e227] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
            - listitem [ref=e228]:
              - link "Privacy Policy" [ref=e229] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/
            - listitem [ref=e230]:
              - link "Cookie Policy" [ref=e231] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/cookie-policy/
            - listitem [ref=e232]:
              - link "Quality Policy" [ref=e233] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
            - listitem [ref=e234]:
              - link "Legal" [ref=e235] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/terms-of-use/
            - listitem [ref=e236]:
              - link "Accessibility Statement" [ref=e237] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-gb-accessibility-statement-cars-suzuki-ie.pdf?isIrelandSite=true
            - listitem [ref=e238]:
              - link "Suzuki Sharing Data Service, opens in new tab" [ref=e239] [cursor=pointer]:
                - /url: https://www.globalsuzuki.com/cookies/confirm/index_datasharing.html
                - text: Suzuki Sharing Data Service
            - listitem [ref=e240]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e241] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
                - text: Human Trafficking Statement
            - listitem [ref=e242]:
              - link "Certificate of Conformity" [ref=e243] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/certificate-of-conformity/
            - listitem [ref=e244]:
              - link "Cyber Essentials Certificate" [ref=e245] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/cyber-essentials-certificate/
            - listitem [ref=e246]:
              - link "Sitemap" [ref=e247] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
            - listitem [ref=e248]:
              - link "Manage Cookies" [ref=e249] [cursor=pointer]:
                - /url: /request-a-test-drive/?dealer=YTEyYzgyZTQtNTU3Ni00YWE5LWFjMjAtZTA5MGE3MTBiNDgz&postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMFRlc3QlMjBEcml2ZQ#
        - generic [ref=e250]:
          - generic [ref=e251]: Suzuki on social media
          - generic [ref=e252]:
            - link "Visit our Facebook page" [ref=e253] [cursor=pointer]:
              - /url: https://www.facebook.com/suzukiireland/
            - link "Visit our X (formerly Twitter) page" [ref=e254] [cursor=pointer]:
              - /url: http://twitter.com/suzukiireland
            - link "Visit our Instagram page" [ref=e255] [cursor=pointer]:
              - /url: https://www.instagram.com/suzukiireland/
            - link "Visit our YouTube page" [ref=e256] [cursor=pointer]:
              - /url: http://www.youtube.com/user/suzukiireland
      - list "Legal and policy links" [ref=e257]:
        - listitem [ref=e258]:
          - link "Quality Policy" [ref=e259] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e260]:
          - link "Human Trafficking Statement" [ref=e261] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e262]:
          - link "Manage Cookies" [ref=e263] [cursor=pointer]:
            - /url: /request-a-test-drive/?dealer=YTEyYzgyZTQtNTU3Ni00YWE5LWFjMjAtZTA5MGE3MTBiNDgz&postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMFRlc3QlMjBEcml2ZQ#
        - listitem [ref=e264]:
          - link "Sitemap" [ref=e265] [cursor=pointer]:
            - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e266] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e267]
  - alert [ref=e268]: Book a Suzuki Test Drive Today | Suzuki Cars Ireland
```

# Test source

```ts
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
> 490 |     await page.getByRole("button", { name: "Review booking" }).first().click();
      |                                                                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
  577 | await allure.step("Click Send enquiry", async () => {
  578 |   await page.getByRole("button", { name: "Send enquiry" }).click();
  579 | });
  580 | await allure.step("Verify Thank you message is displayed", async () => {
  581 |   await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  582 | });
  583 | });
```