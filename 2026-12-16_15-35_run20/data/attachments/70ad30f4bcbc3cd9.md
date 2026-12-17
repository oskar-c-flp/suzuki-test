# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W ROI.spec.ts >> Business Enquiry - 25+ cars
- Location: tests/4W ROI.spec.ts:541:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.check: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('radio', { name: '25+ cars The Suzuki buiness' })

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
      - generic [ref=e44]:
        - heading "We're sorry, but the page is not found" [level=2] [ref=e46]
        - generic [ref=e47]:
          - paragraph [ref=e48]
          - paragraph [ref=e49]
          - paragraph [ref=e50]
        - link "Let's take you to the homepage arrow" [ref=e52] [cursor=pointer]:
          - /url: https://staging-cars-ireland.test-suzuki.co.uk/
          - generic [ref=e53]: Let's take you to the homepage
          - img "arrow" [ref=e54]
    - contentinfo [ref=e55]:
      - generic [ref=e56]:
        - paragraph [ref=e57]: Not finished? It's all here...
        - generic [ref=e58]:
          - button "Search for results" [ref=e59] [cursor=pointer]:
            - img "Search icon" [ref=e60]
          - searchbox "Search" [ref=e61]
        - generic [ref=e62]:
          - generic [ref=e63]: "Popular searches:"
          - list [ref=e64]:
            - listitem [ref=e65]:
              - link "Vitara" [ref=e66] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e68]:
              - link "Dealers" [ref=e69] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e71]:
              - link "Handbooks" [ref=e72] [cursor=pointer]:
                - /url: /search/?search=Handbooks&pageCount=1
            - listitem [ref=e74]:
              - link "Hybrid" [ref=e75] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e77]:
              - link "Contact" [ref=e78] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e80]:
              - link "Swift" [ref=e81] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
      - generic [ref=e84]:
        - generic [ref=e85]:
          - generic [ref=e86]: Models
          - list [ref=e87]:
            - listitem [ref=e88]:
              - link "e Vitara" [ref=e89] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/e-vitara/
            - listitem [ref=e90]:
              - link "Swift" [ref=e91] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swift/
            - listitem [ref=e92]:
              - link "Vitara" [ref=e93] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/vitara/
            - listitem [ref=e94]:
              - link "S-Cross" [ref=e95] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/s-cross/
            - listitem [ref=e96]:
              - link "Swace" [ref=e97] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swace/
            - listitem [ref=e98]:
              - link "Ignis" [ref=e99] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/ignis/
            - listitem [ref=e100]:
              - link "Jimny" [ref=e101] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/jimny/
        - generic [ref=e102]:
          - generic [ref=e103]: About Suzuki
          - list [ref=e104]:
            - listitem [ref=e105]:
              - link "About Us" [ref=e106] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/about-us/
            - listitem [ref=e107]:
              - link "Contact Us" [ref=e108] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
        - generic [ref=e109]:
          - generic [ref=e110]: Suzuki Global
          - list [ref=e111]:
            - listitem [ref=e112]:
              - link "Suzuki Marine, opens in new tab" [ref=e113] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/
                - text: Suzuki Marine
        - generic [ref=e114]:
          - generic [ref=e115]: Get your Suzuki
          - list [ref=e116]:
            - listitem [ref=e117]:
              - link "Download a Brochure" [ref=e118] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/
            - listitem [ref=e119]:
              - link "Find a Dealer" [ref=e120] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/
            - listitem [ref=e121]:
              - link "Book a Test Drive" [ref=e122] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/
            - listitem [ref=e123]:
              - link "Car Configurator" [ref=e124] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/configure/
        - generic [ref=e125]:
          - generic [ref=e126]: Useful Information
          - list [ref=e127]:
            - listitem [ref=e128]:
              - link "Contact Us" [ref=e129] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
            - listitem [ref=e130]:
              - link "Privacy Policy" [ref=e131] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/
            - listitem [ref=e132]:
              - link "Cookie Policy" [ref=e133] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/cookie-policy/
            - listitem [ref=e134]:
              - link "Quality Policy" [ref=e135] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
            - listitem [ref=e136]:
              - link "Legal" [ref=e137] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/terms-of-use/
            - listitem [ref=e138]:
              - link "Accessibility Statement" [ref=e139] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-gb-accessibility-statement-cars-suzuki-ie.pdf?isIrelandSite=true
            - listitem [ref=e140]:
              - link "Suzuki Sharing Data Service, opens in new tab" [ref=e141] [cursor=pointer]:
                - /url: https://www.globalsuzuki.com/cookies/confirm/index_datasharing.html
                - text: Suzuki Sharing Data Service
            - listitem [ref=e142]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e143] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
                - text: Human Trafficking Statement
            - listitem [ref=e144]:
              - link "Certificate of Conformity" [ref=e145] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/certificate-of-conformity/
            - listitem [ref=e146]:
              - link "Cyber Essentials Certificate" [ref=e147] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/cyber-essentials-certificate/
            - listitem [ref=e148]:
              - link "Sitemap" [ref=e149] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
            - listitem [ref=e150]:
              - link "Manage Cookies" [ref=e151] [cursor=pointer]:
                - /url: /business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - generic [ref=e152]:
          - generic [ref=e153]: Suzuki on social media
          - generic [ref=e154]:
            - link "Visit our Facebook page" [ref=e155] [cursor=pointer]:
              - /url: https://www.facebook.com/suzukiireland/
            - link "Visit our X (formerly Twitter) page" [ref=e156] [cursor=pointer]:
              - /url: http://twitter.com/suzukiireland
            - link "Visit our Instagram page" [ref=e157] [cursor=pointer]:
              - /url: https://www.instagram.com/suzukiireland/
            - link "Visit our YouTube page" [ref=e158] [cursor=pointer]:
              - /url: http://www.youtube.com/user/suzukiireland
      - list "Legal and policy links" [ref=e159]:
        - listitem [ref=e160]:
          - link "Quality Policy" [ref=e161] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e162]:
          - link "Human Trafficking Statement" [ref=e163] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e164]:
          - link "Manage Cookies" [ref=e165] [cursor=pointer]:
            - /url: /business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - listitem [ref=e166]:
          - link "Sitemap" [ref=e167] [cursor=pointer]:
            - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e168] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e169]
  - alertdialog "Privacy" [ref=e171]:
    - generic [ref=e173]:
      - paragraph [ref=e176]:
        - text: This website uses cookies and other tracking technologies to enhance user experience and to analyze performance and traffic on our website. We also share information about your use of our site with our social media, advertising and analytics partners. If we have detected an opt-out preference signal then it will be honored. Further information is available in our
        - link "More information about your privacy, opens in a new tab" [ref=e177] [cursor=pointer]:
          - /url: https://cars.suzuki.ie/privacy/cookie-policy/
          - text: Open Cookie Policy
      - generic [ref=e179]:
        - button "Do Not Sell or Share My Personal Information" [ref=e180] [cursor=pointer]
        - button "Accept Cookies" [ref=e181] [cursor=pointer]
  - alert [ref=e182]
```

# Test source

```ts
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
  515 | });
  516 | await allure.step("Click search", async () => {
  517 |   await page.getByRole("button", { name: "Search postcode or location" }).click();
  518 | });
  519 | await allure.step("Click Your details", async () => {
  520 |   await page.getByRole("button", { name: "Your details" }).nth(1).click();
  521 | });
  522 | 
  523 | //Business details
  524 | const businessDetailsForm = new BusinessDetailsForm(page);
  525 | await businessDetailsForm.fillBusinessDetails();
  526 | 
  527 | await allure.step("Accept Email opt in", async () => {
  528 |   await page.getByRole("checkbox", { name: "Email" }).check();
  529 | });
  530 | await allure.step("Click Review your enquiry", async () => {
  531 |   await page.getByRole("button", { name: "Review your enquiry" }).click();
  532 | });
  533 | await allure.step("Click Send enquiry", async () => {
  534 |   await page.getByRole("button", { name: "Send enquiry" }).click();
  535 | });
  536 | await allure.step("Verify Thank you message is displayed", async () => {
  537 |   await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  538 | });
  539 | });
  540 | 
  541 | test("Business Enquiry - 25+ cars", async ({ page }) => {
  542 |   await allure.epic("Business Enquiry");
  543 |   await allure.feature("Sending business enquiry for 25+ cars");
  544 |   await allure.severity(Severity.CRITICAL);
  545 |   await allure.description("User is able to send a business enquiry for 25+ cars");
  546 |   await allure.owner("QA Team");
  547 |   await allure.tag("smoke");
  548 |   await page.goto(
  549 |     "https://staging-cars-ireland.test-suzuki.co.uk/business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  550 |   );
  551 |   await acceptCookiesIfPresent(page);
  552 | 
  553 |   await allure.step("Select dealer option", async () => {
> 554 |   await page.getByRole('radio', { name: '25+ cars The Suzuki buiness' }).check();
      |                                                                          ^ Error: locator.check: Test timeout of 30000ms exceeded.
  555 | });
  556 | await allure.step("Click Choose a Dealer", async () => {
  557 |   await page.getByRole("button", { name: "Choose a Dealer" }).click();
  558 | });
  559 | // await allure.step("Enter postcode or location", async () => {
  560 | //   await page.getByRole("searchbox", { name: "Postcode or location" }).fill("MK4 4AE");
  561 | // });
  562 | // await allure.step("Click search", async () => {
  563 | //   await page.getByRole("button", { name: "Search postcode or location" }).click();
  564 | // });
  565 | // await allure.step("Click Your details", async () => {
  566 | //   await page.getByRole("button", { name: "Your details" }).nth(1).click();
  567 | // });
  568 | 
  569 | //Business details
  570 | const businessDetailsForm = new BusinessDetailsFormROI(page);
  571 | await businessDetailsForm.fillBusinessDetailsROI();
  572 | 
  573 | await allure.step("Accept Email opt in", async () => {
  574 |   await page.getByRole("checkbox", { name: "Email" }).check();
  575 | });
  576 | await allure.step("Click Review your enquiry", async () => {
  577 |   await page.getByRole("button", { name: "Review your enquiry" }).click();
  578 | });
  579 | await allure.step("Click Send enquiry", async () => {
  580 |   await page.getByRole("button", { name: "Send enquiry" }).click();
  581 | });
  582 | await allure.step("Verify Thank you message is displayed", async () => {
  583 |   await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  584 | });
  585 | });
```