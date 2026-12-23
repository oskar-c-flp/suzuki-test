# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ATV.spec.ts >> Download a brochure
- Location: tests/ATV.spec.ts:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Submit arrow' }).nth(1)
    - locator resolved to <button type="submit" class="styles_blue_btn__bhKBS   ">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is not stable
  - retrying click action
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
            - generic [ref=e64]:
              - generic [ref=e65]:
                - generic [ref=e67]:
                  - img "car" [ref=e68]
                  - generic [ref=e69]:
                    - generic "KingQuad 500XP" [ref=e70]:
                      - paragraph
                      - paragraph [ref=e71]: KingQuad 500XP
                      - paragraph
                    - img "checked" [ref=e73]
                - generic [ref=e74] [cursor=pointer]:
                  - img "plus" [ref=e75]
                  - paragraph [ref=e76]: add model
              - heading "Please enter your details" [level=3] [ref=e77]
              - generic [ref=e78]: By Email
              - generic [ref=e82]:
                - generic [ref=e83]:
                  - generic [ref=e84]:
                    - generic [ref=e85]:
                      - generic [ref=e86]: Title
                      - generic [ref=e87]: "*"
                    - generic [ref=e89] [cursor=pointer]:
                      - text: Mr
                      - generic:
                        - img "arrow"
                  - generic [ref=e90]:
                    - generic [ref=e91]:
                      - generic [ref=e92]: First Name
                      - generic [ref=e93]: "*"
                    - textbox "First Name" [ref=e94]:
                      - /placeholder: ""
                      - text: Test
                  - generic [ref=e95]:
                    - generic [ref=e96]:
                      - generic [ref=e97]: Last Name
                      - generic [ref=e98]: "*"
                    - textbox "Last Name" [ref=e99]:
                      - /placeholder: ""
                      - text: Data
                - generic [ref=e101]:
                  - generic [ref=e102]:
                    - generic [ref=e103]: Email
                    - generic [ref=e104]: "*"
                  - textbox "Email" [ref=e105]:
                    - /placeholder: ""
                    - text: test@gmail.com
                - generic [ref=e106]:
                  - generic [ref=e107]:
                    - text: Suzuki GB PLC and our
                    - link "authorised Dealer network" [ref=e108] [cursor=pointer]:
                      - /url: /authorised-dealers/
                    - text: value your privacy and are committed to protecting your data. If you’d like to receive updates on news, offers, and services, simply OPT IN by checking the boxes below.
                  - generic [ref=e110]:
                    - checkbox [checked] [active] [ref=e111] [cursor=pointer]
                    - generic:
                      - img "checkmark"
                      - generic: Email
                  - generic [ref=e112]:
                    - text: To find out more, please see
                    - link "SGB’s Privacy Policy" [ref=e113] [cursor=pointer]:
                      - /url: /privacy-policy/
                    - text: . You can withdraw your consent to receiving communications at any time by emailing
                    - link "customerservices@suzuki.co.uk" [ref=e114] [cursor=pointer]:
                      - /url: mailto:customerservices@suzuki.co.uk
                    - text: .
          - generic [ref=e118]:
            - button "arrow Select Model" [ref=e119] [cursor=pointer]:
              - img "arrow"
              - generic: Select Model
            - button "Submit arrow" [ref=e120] [cursor=pointer]:
              - generic: Submit
              - img "arrow"
        - button [ref=e122] [cursor=pointer]:
          - img "Back to Top" [ref=e123]
      - contentinfo [ref=e124]:
        - generic [ref=e125]:
          - paragraph [ref=e126]: Not finished? It's all here...
          - generic [ref=e127]:
            - button "Search for results" [ref=e128] [cursor=pointer]:
              - img "Search icon" [ref=e129]
            - searchbox "Search" [ref=e130]
          - generic [ref=e131]:
            - generic [ref=e132]: "Popular searches:"
            - list [ref=e133]:
              - listitem [ref=e134]:
                - link "Offers" [ref=e135] [cursor=pointer]:
                  - /url: /search/?search=Offers&pageCount=1
              - listitem [ref=e137]:
                - link "Servicing" [ref=e138] [cursor=pointer]:
                  - /url: /search/?search=Servicing&pageCount=1
              - listitem [ref=e140]:
                - link "Find a Dealer" [ref=e141] [cursor=pointer]:
                  - /url: /search/?search=Find%20a%20Dealer&pageCount=1
        - generic [ref=e144]:
          - generic [ref=e145]:
            - generic [ref=e146]: ABOUT SUZUKI
            - list [ref=e147]:
              - listitem [ref=e148]:
                - link "Contact Us" [ref=e149] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/contact-us/
              - listitem [ref=e150]:
                - link "About Us" [ref=e151] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/about-us/
              - listitem [ref=e152]:
                - link "Apprenticeships" [ref=e153] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/apprenticeships/
              - listitem [ref=e154]:
                - link "Careers" [ref=e155] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/careers/
          - generic [ref=e156]:
            - generic [ref=e157]: OWNERS
            - list [ref=e158]:
              - listitem [ref=e159]:
                - link "Warranty" [ref=e160] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/your-suzuki-atv/warranty/
              - listitem [ref=e161]:
                - link "Servicing" [ref=e162] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/your-suzuki-atv/servicing-your-atv/
              - listitem [ref=e163]:
                - link "Your Suzuki ATV" [ref=e164] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/your-suzuki-atv/
          - generic [ref=e165]:
            - generic [ref=e166]: SUZUKI GLOBAL
            - list [ref=e167]:
              - listitem [ref=e168]:
                - link "Marine" [ref=e169] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/
              - listitem [ref=e170]:
                - link "Cars" [ref=e171] [cursor=pointer]:
                  - /url: https://staging-cars.test-suzuki.co.uk/
              - listitem [ref=e172]:
                - link "Bikes" [ref=e173] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/
          - generic [ref=e174]:
            - generic [ref=e175]: USEFUL INFORMATION
            - list [ref=e176]:
              - listitem [ref=e177]:
                - link "Privacy Policy" [ref=e178] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/privacy-policy/
              - listitem [ref=e179]:
                - link "Cookie Policy" [ref=e180] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/cookie-policy/
              - listitem [ref=e181]:
                - link "Quality Policy" [ref=e182] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
              - listitem [ref=e183]:
                - link "Legal" [ref=e184] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/privacy-policy/legal/
              - listitem [ref=e185]:
                - link "Section 172 Statement" [ref=e186] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/section-172-statement/
              - listitem [ref=e187]:
                - link "Tax Strategy" [ref=e188] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/uk-tax-strategy/
              - listitem [ref=e189]:
                - link "Modern Slavery And Human Trafficking Statement" [ref=e190] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
              - listitem [ref=e191]:
                - link "Certificate of Conformity" [ref=e192] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/contact-us/certificate-of-conformity/
              - listitem [ref=e193]:
                - link "Cyber Essentials Certificate" [ref=e194] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/cyber-essentials-certificate/
              - listitem [ref=e195]:
                - link "Manage Cookies" [ref=e196] [cursor=pointer]:
                  - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
              - listitem [ref=e197]:
                - link "Sitemap" [ref=e198] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/sitemap/
          - generic [ref=e199]:
            - generic [ref=e200]: GET YOUR SUZUKI
            - list [ref=e201]:
              - listitem [ref=e202]:
                - link "Find a Dealer" [ref=e203] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e204]:
                - link "Download a Brochure" [ref=e205] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/download-a-brochure/
          - generic [ref=e206]:
            - generic [ref=e207]: Suzuki on social media
            - generic [ref=e208]:
              - link "Visit our Facebook page" [ref=e209] [cursor=pointer]:
                - /url: https://www.facebook.com/SuzukiATVsUK/
              - link "Visit our X (formerly Twitter) page" [ref=e210] [cursor=pointer]:
                - /url: https://twitter.com/SuzukiATVsUK
              - link "Visit our Instagram page" [ref=e211] [cursor=pointer]:
                - /url: https://www.instagram.com/suzukiatvsuk/
              - link "Visit our YouTube page" [ref=e212] [cursor=pointer]:
                - /url: https://www.youtube.com/channel/UChyYIsFeXGrpmRkqBGf2CgA
        - list "Legal and policy links" [ref=e213]:
          - listitem [ref=e214]:
            - link "Cookie Policy" [ref=e215] [cursor=pointer]:
              - /url: https://staging-atv.test-suzuki.co.uk/cookie-policy/
          - listitem [ref=e216]:
            - link "Human Trafficking Statement" [ref=e217] [cursor=pointer]:
              - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
          - listitem [ref=e218]:
            - link "Manage Cookies" [ref=e219] [cursor=pointer]:
              - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
          - link "Cyber Essentials Certified" [ref=e220] [cursor=pointer]:
            - /url: /cyber-essentials-certificate/
            - img "Suzuki Cyber Essentials Certified" [ref=e221]
  - alert [ref=e222]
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
> 35  |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
      |                                                                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
  56  |     await page.getByRole('img', { name: 'plus' }).nth(1).click();
  57  |     await page.getByRole('img', { name: 'plus' }).nth(2).click();
  58  |     await page.getByRole('img', { name: 'plus' }).nth(3).click();
  59  |   });
  60  |   await allure.step("Click Enter your details", async () => {
  61  |     await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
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
  72  |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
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