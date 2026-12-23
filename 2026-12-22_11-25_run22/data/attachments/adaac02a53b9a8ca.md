# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W ROI.spec.ts >> Download a brochure by email - Swift
- Location: tests/4W ROI.spec.ts:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Next' }).nth(1)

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
              - heading "Download brochure(s)" [level=1] [ref=e49]
              - paragraph [ref=e50]: Step 1 of 2
            - heading "Request a Suzuki Brochure" [level=2] [ref=e51]
          - generic [ref=e52]:
            - group [ref=e55]:
              - paragraph [ref=e57]: Choose the model (or models!) you are interested in and we’ll get you to your brochures
              - generic [ref=e59]:
                - generic [ref=e60] [cursor=pointer]:
                  - checkbox "S-CROSS" [ref=e61]
                  - generic [ref=e62]: S-CROSS
                - generic [ref=e65] [cursor=pointer]:
                  - checkbox "SWIFT" [checked] [active] [ref=e66]
                  - generic [ref=e67]: SWIFT
                - generic [ref=e70] [cursor=pointer]:
                  - checkbox "VITARA" [ref=e71]
                  - generic [ref=e72]: VITARA
                - generic [ref=e75] [cursor=pointer]:
                  - checkbox "e VITARA" [ref=e76]
                  - generic [ref=e77]: e VITARA
            - button "Next" [ref=e82] [cursor=pointer]
        - status [ref=e85]
      - generic [ref=e89]:
        - paragraph [ref=e90]:
          - strong [ref=e91]: e Vitara Finance Example
        - paragraph [ref=e92]: "Finance Example: Suzuki e Vitara 49kWh Motion. On the Road Price† €33,395.00^. Customer Deposit / Trade In €8,714.92. Total Amount of Credit €24,680.08. 36 monthly payments of €295. Term 37 months. Total Cost of Credit €0. GMFV†† (Optional Final Payment) € 14,060.08. Total Amount Payable €33,395. Fixed APR 0%* (Annual Percentage Rate) as at 1st January 2027. Borrowing Rate 0%."
        - paragraph [ref=e93]
        - paragraph [ref=e94]: ^Price shown includes maximum available SEAI grant available to private customers and applicable VRT relief. Please note the VRT relief is applied based on current Revenue rules and may vary depending on your final vehicle configuration. Terms and conditions apply and government subsidies are subject to approval. Please contact your local Suzuki dealer for further information.
        - paragraph [ref=e95]
        - paragraph [ref=e96]:
          - strong [ref=e97]: Swift Finance Example
        - paragraph [ref=e98]: "Finance Example: Suzuki Swift 1.2 Mild Hybrid Motion. On the Road Price† €23,145.00. Customer Deposit / Trade In €4,819.54. Total Amount of Credit €18,325.46. 36 monthly payments of €225. Term 37 months. Total Cost of Credit €0. GMFV†† (Optional Final Payment) €10,225.46. Total Amount Payable €23,145 Fixed APR 0%* (Annual Percentage Rate) as at 1st January 2027. Borrowing Rate 0%."
        - paragraph [ref=e99]
        - paragraph [ref=e100]: †Includes delivery and related charges €400. Model is shown for illustrative purposes only.
        - paragraph [ref=e101]
        - paragraph [ref=e102]
        - paragraph [ref=e103]: ††The Guaranteed Minimum Future Value (GMFV) is payable if you renew or retain the vehicle at the end of the agreement. Further charges may be applied by your Suzuki Dealer subject to kilometre limits/condition of the vehicle.
        - paragraph [ref=e104]
        - paragraph [ref=e105]: "*Lending criteria and conditions apply (over 18s only). To qualify for this finance offer, a minimum deposit of 20% is required. Rate quoted is correct as at 1st January 2027 and is subject to change. Offer available on all new e Vitara models ordered from 1st January 2027 until 31st March 2027 at participating Dealers. This is a Consumer Hire Purchase agreement provided by Bank of Ireland Finance. Your motor dealer may be paid a commission fee by Bank of Ireland Finance for arranging your finance agreement. You can ask the dealer for details of their commission arrangements and how much they may get. Ownership remains with Bank of Ireland until the optional final payment is made. Bank of Ireland trading as Bank of Ireland Finance is regulated by the Central Bank of Ireland."
        - paragraph [ref=e106]
        - paragraph [ref=e107]:
          - strong [ref=e108]: "Last updated on: 1st January 2027"
        - paragraph [ref=e109]
        - paragraph [ref=e111]:
          - strong [ref=e112]: "WARNING: You may have to pay charges if you pay off a hire purchase agreement early."
        - paragraph [ref=e113]
        - paragraph [ref=e115]:
          - strong [ref=e116]: "WARNING: If you do not meet the repayments on your hire purchase agreement, your account will go into arrears. This may affect your credit report, which may limit your ability to access credit, a hire purchase agreement, a consumer hire agreement or a BNPL agreement in the future."
        - paragraph [ref=e117]
        - paragraph [ref=e119]:
          - strong [ref=e120]: Caution! There is a financial cost to borrowing money.
        - paragraph [ref=e124]
    - contentinfo [ref=e125]:
      - generic [ref=e126]:
        - paragraph [ref=e127]: Not finished? It's all here...
        - generic [ref=e128]:
          - button "Search for results" [ref=e129] [cursor=pointer]:
            - img "Search icon" [ref=e130]
          - searchbox "Search" [ref=e131]
        - generic [ref=e132]:
          - generic [ref=e133]: "Popular searches:"
          - list [ref=e134]:
            - listitem [ref=e135]:
              - link "Vitara" [ref=e136] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e138]:
              - link "Dealers" [ref=e139] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e141]:
              - link "Handbooks" [ref=e142] [cursor=pointer]:
                - /url: /search/?search=Handbooks&pageCount=1
            - listitem [ref=e144]:
              - link "Hybrid" [ref=e145] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e147]:
              - link "Contact" [ref=e148] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e150]:
              - link "Swift" [ref=e151] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
      - generic [ref=e154]:
        - generic [ref=e155]:
          - generic [ref=e156]: Models
          - list [ref=e157]:
            - listitem [ref=e158]:
              - link "e Vitara" [ref=e159] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/e-vitara/
            - listitem [ref=e160]:
              - link "Swift" [ref=e161] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swift/
            - listitem [ref=e162]:
              - link "Vitara" [ref=e163] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/vitara/
            - listitem [ref=e164]:
              - link "S-Cross" [ref=e165] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/s-cross/
            - listitem [ref=e166]:
              - link "Swace" [ref=e167] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swace/
            - listitem [ref=e168]:
              - link "Ignis" [ref=e169] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/ignis/
            - listitem [ref=e170]:
              - link "Jimny" [ref=e171] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/jimny/
        - generic [ref=e172]:
          - generic [ref=e173]: About Suzuki
          - list [ref=e174]:
            - listitem [ref=e175]:
              - link "About Us" [ref=e176] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/about-us/
            - listitem [ref=e177]:
              - link "Contact Us" [ref=e178] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
        - generic [ref=e179]:
          - generic [ref=e180]: Suzuki Global
          - list [ref=e181]:
            - listitem [ref=e182]:
              - link "Suzuki Marine, opens in new tab" [ref=e183] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/
                - text: Suzuki Marine
        - generic [ref=e184]:
          - generic [ref=e185]: Get your Suzuki
          - list [ref=e186]:
            - listitem [ref=e187]:
              - link "Download a Brochure" [ref=e188] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/
            - listitem [ref=e189]:
              - link "Find a Dealer" [ref=e190] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/
            - listitem [ref=e191]:
              - link "Book a Test Drive" [ref=e192] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/
            - listitem [ref=e193]:
              - link "Car Configurator" [ref=e194] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/configure/
        - generic [ref=e195]:
          - generic [ref=e196]: Useful Information
          - list [ref=e197]:
            - listitem [ref=e198]:
              - link "Contact Us" [ref=e199] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
            - listitem [ref=e200]:
              - link "Privacy Policy" [ref=e201] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/
            - listitem [ref=e202]:
              - link "Cookie Policy" [ref=e203] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/cookie-policy/
            - listitem [ref=e204]:
              - link "Quality Policy" [ref=e205] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
            - listitem [ref=e206]:
              - link "Legal" [ref=e207] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/terms-of-use/
            - listitem [ref=e208]:
              - link "Accessibility Statement" [ref=e209] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-gb-accessibility-statement-cars-suzuki-ie.pdf?isIrelandSite=true
            - listitem [ref=e210]:
              - link "Suzuki Sharing Data Service, opens in new tab" [ref=e211] [cursor=pointer]:
                - /url: https://www.globalsuzuki.com/cookies/confirm/index_datasharing.html
                - text: Suzuki Sharing Data Service
            - listitem [ref=e212]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e213] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
                - text: Human Trafficking Statement
            - listitem [ref=e214]:
              - link "Certificate of Conformity" [ref=e215] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/certificate-of-conformity/
            - listitem [ref=e216]:
              - link "Cyber Essentials Certificate" [ref=e217] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/cyber-essentials-certificate/
            - listitem [ref=e218]:
              - link "Sitemap" [ref=e219] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
            - listitem [ref=e220]:
              - link "Manage Cookies" [ref=e221] [cursor=pointer]:
                - /url: /request-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - generic [ref=e222]:
          - generic [ref=e223]: Suzuki on social media
          - generic [ref=e224]:
            - link "Visit our Facebook page" [ref=e225] [cursor=pointer]:
              - /url: https://www.facebook.com/suzukiireland/
            - link "Visit our X (formerly Twitter) page" [ref=e226] [cursor=pointer]:
              - /url: http://twitter.com/suzukiireland
            - link "Visit our Instagram page" [ref=e227] [cursor=pointer]:
              - /url: https://www.instagram.com/suzukiireland/
            - link "Visit our YouTube page" [ref=e228] [cursor=pointer]:
              - /url: http://www.youtube.com/user/suzukiireland
      - list "Legal and policy links" [ref=e229]:
        - listitem [ref=e230]:
          - link "Quality Policy" [ref=e231] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e232]:
          - link "Human Trafficking Statement" [ref=e233] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e234]:
          - link "Manage Cookies" [ref=e235] [cursor=pointer]:
            - /url: /request-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - listitem [ref=e236]:
          - link "Sitemap" [ref=e237] [cursor=pointer]:
            - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e238] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e239]
  - alert [ref=e240]
```

# Test source

```ts
  1   | import { test, expect, Page } from "@playwright/test";
  2   | import * as allure from "allure-js-commons";
  3   | import { Severity } from "allure-js-commons";
  4   | import { BusinessDetailsForm, BusinessDetailsFormROI, ContactForm, MotabilityDetailsForm, MotabilityDetailsFormROI, PersonalDetailsForm, acceptCookiesIfPresent } from '../helpers/form-helper';
  5   | 
  6   | test("Download a brochure by email - Swift", async ({ page }) => {
  7   |   await allure.epic("Brochures");
  8   |   await allure.feature("Brochures download");
  9   |   await allure.severity(Severity.CRITICAL);
  10  |   await allure.description(
  11  |     "User is able to succesfully request a brochure to email - Swift",
  12  |   );
  13  |   await allure.owner("QA Team");
  14  |   await allure.tag("smoke");
  15  |   await page.goto(
  16  |     "https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  17  |   );
  18  |   await acceptCookiesIfPresent(page);
  19  | 
  20  |   await allure.step("Select brochure", async () => {
  21  |     await page
  22  |       .locator(
  23  |         "label:nth-child(2) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
  24  |       )
  25  |       .click();
  26  |   });
  27  |   await allure.step("Click Next", async () => {
> 28  |     await page.getByRole("button", { name: "Next" }).nth(1).click();
      |                                                             ^ Error: locator.click: Test timeout of 30000ms exceeded.
  29  |   });
  30  |   await allure.step("Select customer type Personal", async () => {
  31  |     await page.getByRole("radio", { name: "Customer type Personal" }).check();
  32  |   });
  33  |   //Personal details
  34  |   const personalDetailsForm = new PersonalDetailsForm(page);
  35  |   await personalDetailsForm.fillPersonalDetails();
  36  | 
  37  |   await allure.step("Accept Email opt in", async () => {
  38  |     await page.getByRole("checkbox", { name: "Email" }).check();
  39  |   });
  40  |   await allure.step("Click Access your downloads", async () => {
  41  |     await page.getByRole("button", { name: "Access your downloads" }).click();
  42  |   });
  43  |   await allure.step(
  44  |     "Verify Download your brochures heading is displayed",
  45  |     async () => {
  46  |       await expect(
  47  |         page.getByRole("heading", { name: "Download your brochures" }),
  48  |       ).toBeVisible();
  49  |     },
  50  |   );
  51  | });
  52  | 
  53  | test("Download a brochure by email - 3 brochures", async ({ page }) => {
  54  |   await allure.epic("Brochures");
  55  |   await allure.feature("Brochures download");
  56  |   await allure.severity(Severity.CRITICAL);
  57  |   await allure.description(
  58  |     "User is able to succesfully request 3 brochures to email",
  59  |   );
  60  |   await allure.owner("QA Team");
  61  |   await allure.tag("smoke");
  62  |   await page.goto(
  63  |     "https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  64  |   );
  65  |   await acceptCookiesIfPresent(page);
  66  | 
  67  |   await allure.step("Select first brochure", async () => {
  68  |     await page.locator(".styles_toggle__e0m3u > img").first().click();
  69  |   });
  70  |   await allure.step("Select second brochure", async () => {
  71  |     await page.locator(".styles_container__6C9vz.styles_not_selected__K4ZSF > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img").first().click();
  72  |   });
  73  |   await allure.step("Select third brochure", async () => {
  74  |     await page.locator(".styles_container__6C9vz.styles_not_selected__K4ZSF > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img").first().click();
  75  |   });
  76  |   await allure.step("Click Next", async () => {
  77  |     await page.getByRole("button", { name: "Next" }).click();
  78  |   });
  79  |   await allure.step("Select customer type Personal", async () => {
  80  |     await page.getByRole("radio", { name: "Customer type Personal" }).check();
  81  |   });
  82  | 
  83  |   //Personal details
  84  |   const personalDetailsForm = new PersonalDetailsForm(page);
  85  |   await personalDetailsForm.fillPersonalDetails();
  86  | 
  87  |   await allure.step("Accept Email opt in", async () => {
  88  |     await page.getByRole("checkbox", { name: "Email" }).check();
  89  |   });
  90  |   await allure.step("Click Access your downloads", async () => {
  91  |     await page.getByRole("button", { name: "Access your downloads" }).first().click();
  92  |   });
  93  |   await allure.step("Verify Download your brochures heading is displayed", async () => {
  94  |     await expect(page.getByRole("heading", { name: "Download your brochures" })).toBeVisible();
  95  |   });
  96  | });
  97  | 
  98  | test("Request a test drive - Swift", async ({ page }) => {
  99  |   await allure.epic("Test Drive");
  100 |   await allure.feature("Requesting test drive");
  101 |   await allure.severity(Severity.CRITICAL);
  102 |   await allure.description(
  103 |     "User is able to succesfully request a test drive - Swift",
  104 |   );
  105 |   await allure.owner("QA Team");
  106 |   await allure.tag("smoke");
  107 |   await page.goto(
  108 |     "https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  109 |   );
  110 |   await acceptCookiesIfPresent(page);
  111 | 
  112 |   await allure.step("Select customer type Motability", async () => {
  113 |     await page.getByRole("radio", { name: "Customer type Motability" }).check();
  114 |   });
  115 |   await allure.step("Select model - Swift", async () => {
  116 |     await page
  117 |       .locator(
  118 |         "label:nth-child(3) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
  119 |       )
  120 |       .click();
  121 |   });
  122 |   await allure.step("Click Choose a Dealer", async () => {
  123 |     await page.getByRole("button", { name: "Choose a Dealer" }).click();
  124 |   });
  125 |   await allure.step("Enter postcode or location", async () => {
  126 |     await page
  127 |       .getByRole("searchbox", { name: "Postcode or location" })
  128 |       .fill("sw1w 0ny");
```