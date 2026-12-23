# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ATV.spec.ts >> Download a brochure - 3 brochures
- Location: tests\ATV.spec.ts:41:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Enter your details arrow' }) resolved to 2 elements:
    1) <button class="styles_blue_btn__bhKBS   ">…</button> aka getByRole('button', { name: 'Enter your details arrow' }).first()
    2) <button class="styles_blue_btn__bhKBS   ">…</button> aka getByRole('button', { name: 'Enter your details arrow' }).nth(1)

Call log:
  - waiting for getByRole('button', { name: 'Enter your details arrow' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - alert [ref=e3]
    - status [ref=e4]
    - generic [ref=e5]:
      - link "Skip to main content" [ref=e6] [cursor=pointer]:
        - /url: "#main-content"
      - banner [ref=e7]:
        - generic [ref=e8]:
          - navigation "Quick links" [ref=e9]:
            - list [ref=e10]:
              - listitem [ref=e11]:
                - link "Find a dealer" [ref=e12] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e15]:
                - link "Download a Brochure" [ref=e16] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/download-a-brochure/
          - link "Suzuki homepage" [ref=e19] [cursor=pointer]:
            - /url: /
          - navigation "Main navigation" [ref=e21]:
            - list [ref=e25]:
              - link "ATVS, 1 of 4" [ref=e26] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/atv/
                - text: ATVS
              - link "NEWS & EVENTS" [ref=e27] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/news-events/
              - link "OFFERS, 3 of 4" [ref=e28] [cursor=pointer]:
                - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
                - text: OFFERS
              - link "OWNERS, 4 of 4" [ref=e29] [cursor=pointer]:
                - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
                - text: OWNERS
            - status [ref=e30]
            - button "Search Suzuki website. Focus moves to search field when activated." [ref=e31] [cursor=pointer]
      - main [ref=e35]:
        - generic [ref=e37]:
          - heading "Request a brochure" [level=1] [ref=e44]
          - generic [ref=e46]:
            - generic [ref=e48]:
              - generic [ref=e49]:
                - generic [ref=e50]: Model
                - img "circle" [ref=e52]
              - generic [ref=e54]:
                - generic [ref=e55]: Your details
                - img "circle" [ref=e57]
              - generic [ref=e59]:
                - generic [ref=e60]: Confirmation
                - img "circle" [ref=e62]
            - generic [ref=e63]:
              - generic [ref=e64]:
                - generic [ref=e65]: Choose your suzuki
                - generic [ref=e66]: Got your eye on a new Suzuki? Just choose your favourite model, then share a few details with us to download a brochure.
              - generic [ref=e68]:
                - generic [ref=e69] [cursor=pointer]:
                  - img "car" [ref=e71]
                  - generic [ref=e72]:
                    - generic [ref=e73]:
                      - paragraph
                      - paragraph [ref=e74]: KingQuad 500XPZ
                      - paragraph
                    - img "checked" [ref=e76]
                - generic [ref=e77] [cursor=pointer]:
                  - img "car" [ref=e79]
                  - generic [ref=e80]:
                    - generic [ref=e81]:
                      - paragraph
                      - paragraph [ref=e82]: KingQuad 500XP
                      - paragraph
                    - img "checked" [ref=e84]
                - generic [ref=e85] [cursor=pointer]:
                  - img "car" [ref=e87]
                  - generic [ref=e88]:
                    - generic [ref=e89]:
                      - paragraph
                      - paragraph [ref=e90]: KingQuad 750XP
                      - paragraph
                    - img "checked" [ref=e92]
                - generic [ref=e93] [cursor=pointer]:
                  - img "car" [ref=e95]
                  - generic [ref=e96]:
                    - generic [ref=e97]:
                      - paragraph
                      - paragraph [ref=e98]: KingQuad 500X
                      - paragraph
                    - img "plus" [ref=e100]
          - button "Enter your details arrow" [ref=e104] [cursor=pointer]:
            - generic: Enter your details
            - img "arrow"
        - button [ref=e106] [cursor=pointer]:
          - img "Back to Top" [ref=e107]
      - contentinfo [ref=e108]:
        - generic [ref=e109]:
          - paragraph [ref=e110]: Not finished? It's all here...
          - generic [ref=e111]:
            - button "Search for results" [ref=e112] [cursor=pointer]:
              - img "Search icon" [ref=e113]
            - searchbox "Search" [ref=e114]
          - generic [ref=e115]:
            - generic [ref=e116]: "Popular searches:"
            - list [ref=e117]:
              - listitem [ref=e118]:
                - link "Offers" [ref=e119] [cursor=pointer]:
                  - /url: /search/?search=Offers&pageCount=1
              - listitem [ref=e121]:
                - link "Servicing" [ref=e122] [cursor=pointer]:
                  - /url: /search/?search=Servicing&pageCount=1
              - listitem [ref=e124]:
                - link "Find a Dealer" [ref=e125] [cursor=pointer]:
                  - /url: /search/?search=Find%20a%20Dealer&pageCount=1
        - generic [ref=e128]:
          - generic [ref=e129]:
            - generic [ref=e130]: ABOUT SUZUKI
            - list [ref=e131]:
              - listitem [ref=e132]:
                - link "Contact Us" [ref=e133] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/contact-us/
              - listitem [ref=e134]:
                - link "About Us" [ref=e135] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/about-us/
              - listitem [ref=e136]:
                - link "Apprenticeships" [ref=e137] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/apprenticeships/
              - listitem [ref=e138]:
                - link "Careers" [ref=e139] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/careers/
          - generic [ref=e140]:
            - generic [ref=e141]: OWNERS
            - list [ref=e142]:
              - listitem [ref=e143]:
                - link "Warranty" [ref=e144] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/your-suzuki-atv/warranty/
              - listitem [ref=e145]:
                - link "Servicing" [ref=e146] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/your-suzuki-atv/servicing-your-atv/
              - listitem [ref=e147]:
                - link "Your Suzuki ATV" [ref=e148] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/your-suzuki-atv/
          - generic [ref=e149]:
            - generic [ref=e150]: SUZUKI GLOBAL
            - list [ref=e151]:
              - listitem [ref=e152]:
                - link "Marine" [ref=e153] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/
              - listitem [ref=e154]:
                - link "Cars" [ref=e155] [cursor=pointer]:
                  - /url: https://staging-cars.test-suzuki.co.uk/
              - listitem [ref=e156]:
                - link "Bikes" [ref=e157] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/
          - generic [ref=e158]:
            - generic [ref=e159]: USEFUL INFORMATION
            - list [ref=e160]:
              - listitem [ref=e161]:
                - link "Privacy Policy" [ref=e162] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/privacy-policy/
              - listitem [ref=e163]:
                - link "Cookie Policy" [ref=e164] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/cookie-policy/
              - listitem [ref=e165]:
                - link "Quality Policy" [ref=e166] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
              - listitem [ref=e167]:
                - link "Legal" [ref=e168] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/privacy-policy/legal/
              - listitem [ref=e169]:
                - link "Section 172 Statement" [ref=e170] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/section-172-statement/
              - listitem [ref=e171]:
                - link "Tax Strategy" [ref=e172] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/uk-tax-strategy/
              - listitem [ref=e173]:
                - link "Modern Slavery And Human Trafficking Statement" [ref=e174] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
              - listitem [ref=e175]:
                - link "Certificate of Conformity" [ref=e176] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/contact-us/certificate-of-conformity/
              - listitem [ref=e177]:
                - link "Cyber Essentials Certificate" [ref=e178] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/cyber-essentials-certificate/
              - listitem [ref=e179]:
                - link "Manage Cookies" [ref=e180] [cursor=pointer]:
                  - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
              - listitem [ref=e181]:
                - link "Sitemap" [ref=e182] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/sitemap/
          - generic [ref=e183]:
            - generic [ref=e184]: GET YOUR SUZUKI
            - list [ref=e185]:
              - listitem [ref=e186]:
                - link "Find a Dealer" [ref=e187] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e188]:
                - link "Download a Brochure" [ref=e189] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/download-a-brochure/
          - generic [ref=e190]:
            - generic [ref=e191]: Suzuki on social media
            - generic [ref=e192]:
              - link "Visit our Facebook page" [ref=e193] [cursor=pointer]:
                - /url: https://www.facebook.com/SuzukiATVsUK/
              - link "Visit our X (formerly Twitter) page" [ref=e194] [cursor=pointer]:
                - /url: https://twitter.com/SuzukiATVsUK
              - link "Visit our Instagram page" [ref=e195] [cursor=pointer]:
                - /url: https://www.instagram.com/suzukiatvsuk/
              - link "Visit our YouTube page" [ref=e196] [cursor=pointer]:
                - /url: https://www.youtube.com/channel/UChyYIsFeXGrpmRkqBGf2CgA
        - list "Legal and policy links" [ref=e197]:
          - listitem [ref=e198]:
            - link "Cookie Policy" [ref=e199] [cursor=pointer]:
              - /url: https://staging-atv.test-suzuki.co.uk/cookie-policy/
          - listitem [ref=e200]:
            - link "Human Trafficking Statement" [ref=e201] [cursor=pointer]:
              - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
          - listitem [ref=e202]:
            - link "Manage Cookies" [ref=e203] [cursor=pointer]:
              - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
          - link "Cyber Essentials Certified" [ref=e204] [cursor=pointer]:
            - /url: /cyber-essentials-certificate/
            - img "Suzuki Cyber Essentials Certified" [ref=e205]
  - alert [ref=e206]
```

# Test source

```ts
  1   | import { test, expect, Page } from "@playwright/test";
  2   | import * as allure from "allure-js-commons";
  3   | import { Severity } from "allure-js-commons";
  4   | import { BusinessDetailsForm, BusinessDetailsFormROI, ContactForm, ContactFormATV, ContactFormMarine, ContactFormMarineROI, MotabilityDetailsForm, MotabilityDetailsFormROI, PersonalDetailsForm, acceptCookiesIfPresent } from '../helpers/form-helper';
  5   | 
  6   | test("Download a brochure", async ({ page }) => {
  7   |   await allure.epic("Brochures");
  8   |   await allure.feature("Brochures download");
  9   |   await allure.severity(Severity.CRITICAL);
  10  |   await allure.description(
  11  |     "User is able to succesfully request a brochure",
  12  |   );
  13  |   await allure.owner("QA Team");
  14  |   await allure.tag("smoke");
  15  |   await page.goto(
  16  |     "https://staging-atv.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  17  |   );
  18  |   await acceptCookiesIfPresent(page);
  19  | 
  20  |   await allure.step("Select brochure", async () => {
  21  |     await page.getByRole("img", { name: "plus" }).nth(1).click();
  22  |   });
  23  |   await allure.step("Click Enter your details", async () => {
  24  |     await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
  25  |   });
  26  | 
  27  |   //Personal details
  28  |   const personalDetailsForm = new ContactFormMarineROI(page);
  29  |   await personalDetailsForm.fillContactDetailsMarineROI();
  30  | 
  31  |   await allure.step("Email opt in", async () => {
  32  |     await page.getByRole("checkbox").check();
  33  |   });
  34  |   await allure.step("Click Submit", async () => {
  35  |     await page.getByRole('button', { name: 'Submit arrow' }).first().click();
  36  |   });
  37  |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  38  |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  39  |   });
  40  | });
  41  | test("Download a brochure - 3 brochures", async ({ page }) => {
  42  |   await allure.epic("Brochures");
  43  |   await allure.feature("Brochures download");
  44  |   await allure.severity(Severity.CRITICAL);
  45  |   await allure.description(
  46  |     "User is able to succesfully request a brochure",
  47  |   );
  48  |   await allure.owner("QA Team");
  49  |   await allure.tag("smoke");
  50  |   await page.goto(
  51  |     "https://staging-atv.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  52  |   );
  53  |   await acceptCookiesIfPresent(page);
  54  | 
  55  |   await allure.step("Select 3 brochures", async () => {
  56  |     await page.getByRole('img', { name: 'car' }).first().click();
  57  |     await page.getByRole('img', { name: 'car' }).nth(1).click();
  58  |     await page.getByRole('img', { name: 'car' }).nth(2).click();
  59  |   });
  60  |   await allure.step("Click Enter your details", async () => {
> 61  |     await page.getByRole('button', { name: 'Enter your details arrow' }).click();
      |                                                                          ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Enter your details arrow' }) resolved to 2 elements:
  62  |   });
  63  | 
  64  |   //Personal details
  65  |   const personalDetailsForm = new ContactFormMarineROI(page);
  66  |   await personalDetailsForm.fillContactDetailsMarineROI();
  67  | 
  68  |   await allure.step("Email opt in", async () => {
  69  |     await page.getByRole("checkbox").check();
  70  |   });
  71  |   await allure.step("Click Submit", async () => {
  72  |     await page.getByRole('button', { name: 'Submit arrow' }).first().click();
  73  |   });
  74  |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  75  |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  76  |   });
  77  | });
  78  | test("Request a Call back - Find a Dealer - Not Product led", async ({ page }) => {
  79  |   await allure.epic("Brochures");
  80  |   await allure.feature("Brochures download");
  81  |   await allure.severity(Severity.CRITICAL);
  82  |   await allure.description(
  83  |     "User is able to succesfully request a brochure",
  84  |   );
  85  |   await allure.owner("QA Team");
  86  |   await allure.tag("smoke");
  87  |   await page.goto(
  88  |     "https://staging-atv.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  89  |   );
  90  |   await acceptCookiesIfPresent(page);
  91  | 
  92  |   await allure.step("Click Find a dealer", async () => {
  93  |     await page.getByRole("link", { name: "Find a dealer", exact: true }).click();
  94  |   });
  95  |   await allure.step("Enter postcode or town", async () => {
  96  |     await page.getByRole("textbox", { name: "Postcode or town" }).fill("MK4 4AE");
  97  |   });
  98  |   await allure.step("Submit search", async () => {
  99  |     await page.getByRole("textbox", { name: "Postcode or town" }).press("Enter");
  100 |   });
  101 |   await allure.step("Click Visit dealer page", async () => {
  102 |     await page.getByRole("link", { name: "Visit dealer page arrow" }).click();
  103 |   });
  104 |   await allure.step("Click Send an enquiry", async () => {
  105 |     await page.getByRole("link", { name: "Send an enquiry arrow" }).click();
  106 |   });
  107 | 
  108 |   //Personal details
  109 |   const personalDetailsForm = new ContactFormATV(page);
  110 |   await personalDetailsForm.fillContactDetailsATV();
  111 | 
  112 |   await allure.step("Fill Enquiry field", async () => {
  113 |     await page.getByRole('textbox', { name: 'Enquiry' }).fill('Test enquiry');
  114 |   });
  115 |   await allure.step("Email opt in", async () => {
  116 |     await page.getByRole('checkbox').nth(1).check();
  117 |   });
  118 |   await allure.step("Click Submit", async () => {
  119 |     await page.getByRole('button', { name: 'Submit arrow' }).click();
  120 |   });
  121 |   await allure.step("Verify Thank you message is displayed", async () => {
  122 |     await expect(page.getByRole('heading', { name: 'Thank You!' })).toBeVisible();
  123 |   });
  124 | });
```