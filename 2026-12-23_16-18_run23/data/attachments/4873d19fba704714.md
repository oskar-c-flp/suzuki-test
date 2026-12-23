# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Marine ROI.spec.ts >> Download a brochure
- Location: tests\Marine ROI.spec.ts:6:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Submit arrow' }) resolved to 2 elements:
    1) <button type="submit" class="styles_blue_btn__bhKBS   ">…</button> aka getByRole('button', { name: 'Submit arrow' }).first()
    2) <button type="submit" class="styles_blue_btn__bhKBS   ">…</button> aka getByRole('button', { name: 'Submit arrow' }).nth(1)

Call log:
  - waiting for getByRole('button', { name: 'Submit arrow' })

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
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e15]:
                - link "Find a boat" [ref=e16] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/brands/
              - listitem [ref=e19]:
                - link "Download a brochure" [ref=e20] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/download-a-brochure/
          - link "Suzuki homepage" [ref=e23] [cursor=pointer]:
            - /url: /
          - navigation "Main navigation" [ref=e25]:
            - list [ref=e29]:
              - link "OUTBOARDS, 1 of 5" [ref=e30] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/outboards/
                - text: OUTBOARDS
              - link "NEWS & EVENTS" [ref=e31] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/news-events/
              - link "OFFERS, 3 of 5" [ref=e32] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/offers/
                - text: OFFERS
              - link "OWNERS, 4 of 5" [ref=e33] [cursor=pointer]:
                - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
                - text: OWNERS
              - link "SHOP" [ref=e34] [cursor=pointer]:
                - /url: https://suz.ltd/shop
            - status [ref=e35]
            - button "Search Suzuki website. Focus moves to search field when activated." [ref=e36] [cursor=pointer]
      - main [ref=e40]:
        - generic [ref=e41]:
          - generic [ref=e42]:
            - heading "REQUEST A Brochure" [level=1] [ref=e49]:
              - generic [ref=e50]: REQUEST A
              - generic [ref=e51]: Brochure
            - generic [ref=e52]:
              - generic [ref=e54]:
                - generic [ref=e55]:
                  - generic [ref=e56]: Model
                  - img "circle" [ref=e58]
                - generic [ref=e60]:
                  - generic [ref=e61]: Your details
                  - img "circle" [ref=e63]
                - generic [ref=e65]:
                  - generic [ref=e66]: Confirmation
                  - img "circle" [ref=e68]
              - generic [ref=e70]:
                - generic [ref=e71]:
                  - generic [ref=e73]:
                    - img "car" [ref=e74]
                    - generic [ref=e75]:
                      - generic "DF4A" [ref=e76]
                      - img "checked" [ref=e78]
                  - generic [ref=e79] [cursor=pointer]:
                    - img "plus" [ref=e80]
                    - paragraph [ref=e81]: add model
                - heading "Please enter your details" [level=3] [ref=e82]
                - generic [ref=e83]: By Email
                - generic [ref=e87]:
                  - generic [ref=e88]:
                    - generic [ref=e89]:
                      - generic [ref=e90]:
                        - generic [ref=e91]: Title
                        - generic [ref=e92]: "*"
                      - generic [ref=e94] [cursor=pointer]:
                        - text: Mr
                        - generic:
                          - img "arrow"
                    - generic [ref=e95]:
                      - generic [ref=e96]:
                        - generic [ref=e97]: First Name
                        - generic [ref=e98]: "*"
                      - textbox [ref=e100]: Test
                    - generic [ref=e101]:
                      - generic [ref=e102]:
                        - generic [ref=e103]: Last Name
                        - generic [ref=e104]: "*"
                      - textbox [ref=e106]: Data
                  - generic [ref=e108]:
                    - generic [ref=e109]:
                      - generic [ref=e110]: Email
                      - generic [ref=e111]: "*"
                    - textbox [ref=e113]: test@gmail.com
                  - generic [ref=e114]:
                    - generic [ref=e115]:
                      - text: Suzuki GB PLC and our
                      - link "authorised Dealer network" [ref=e116] [cursor=pointer]:
                        - /url: /authorised-dealers/
                      - text: value your privacy and are committed to protecting your data. If you’d like to receive updates on news, offers, and services, simply OPT IN by checking the boxes below.
                    - generic [ref=e118]:
                      - checkbox [checked] [active] [ref=e119] [cursor=pointer]
                      - generic:
                        - img "checkmark"
                        - generic: Email
                    - generic [ref=e120]:
                      - text: To find out more, please see
                      - link "SGB’s Privacy Policy" [ref=e121] [cursor=pointer]:
                        - /url: /privacy-policy/
                      - text: . You can withdraw your consent to receiving communications at any time by emailing
                      - link "customerservices@suzuki.co.uk" [ref=e122] [cursor=pointer]:
                        - /url: mailto:customerservices@suzuki.co.uk
                      - text: .
            - generic [ref=e126]:
              - button "arrow Select Model" [ref=e127] [cursor=pointer]:
                - img "arrow"
                - generic: Select Model
              - button "Submit arrow" [ref=e128] [cursor=pointer]:
                - generic: Submit
                - img "arrow"
          - generic [ref=e131]:
            - button "arrow Select Model" [ref=e132] [cursor=pointer]:
              - img "arrow"
              - generic: Select Model
            - button "Submit arrow" [ref=e133] [cursor=pointer]:
              - generic: Submit
              - img "arrow"
        - button [ref=e135] [cursor=pointer]:
          - img "Back to Top" [ref=e136]
      - contentinfo [ref=e137]:
        - generic [ref=e138]:
          - paragraph [ref=e139]: Not finished? It's all here...
          - generic [ref=e140]:
            - button "Search for results" [ref=e141] [cursor=pointer]:
              - img "Search icon" [ref=e142]
            - searchbox "Search" [ref=e143]
          - generic [ref=e144]:
            - generic [ref=e145]: "Popular searches:"
            - list [ref=e146]:
              - listitem [ref=e147]:
                - link "Offers" [ref=e148] [cursor=pointer]:
                  - /url: /search/?search=Offers&pageCount=1
              - listitem [ref=e150]:
                - link "DF2.5" [ref=e151] [cursor=pointer]:
                  - /url: /search/?search=DF2.5&pageCount=1
              - listitem [ref=e153]:
                - link "Find a Dealer" [ref=e154] [cursor=pointer]:
                  - /url: /search/?search=Find%20a%20Dealer&pageCount=1
              - listitem [ref=e156]:
                - link "Servicing" [ref=e157] [cursor=pointer]:
                  - /url: /search/?search=Servicing&pageCount=1
              - listitem [ref=e159]:
                - link "Propeller Advice" [ref=e160] [cursor=pointer]:
                  - /url: /search/?search=Propeller%20Advice&pageCount=1
        - generic [ref=e163]:
          - generic [ref=e164]:
            - generic [ref=e165]: ABOUT SUZUKI
            - list [ref=e166]:
              - listitem [ref=e167]:
                - link "Contact Us" [ref=e168] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/contact-us/
              - listitem [ref=e169]:
                - link "About Us" [ref=e170] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/about-us/
              - listitem [ref=e171]:
                - link "Head Office Careers" [ref=e172] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/head-office-careers/
              - listitem [ref=e173]:
                - link "Environment" [ref=e174] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/owners/environment/
          - generic [ref=e175]:
            - generic [ref=e176]: OWNERS
            - list [ref=e177]:
              - listitem [ref=e178]:
                - link "Warranty" [ref=e179] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/owners/warranty/
              - listitem [ref=e180]:
                - link "Servicing" [ref=e181] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/owners/servicing/
              - listitem [ref=e182]:
                - link "Propeller Advice" [ref=e183] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/owners/propeller-advice/
              - listitem [ref=e184]:
                - link "Watergrip Propellers" [ref=e185] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/owners/watergrip-propellers/
              - listitem [ref=e186]:
                - link "Maintenance Kits" [ref=e187] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/owners/maintenance-kits/
              - listitem [ref=e188]:
                - link "Parts and Accessories" [ref=e189] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/owners/parts-and-accessories/
              - listitem [ref=e190]:
                - link "Travelling Abroad" [ref=e191] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/owners/travelling-abroad/
              - listitem [ref=e192]:
                - link "SDS Diagnostics App" [ref=e193] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/owners/sds-diagnostics-app/
              - listitem [ref=e194]:
                - link "Compass Scheme by Datatag" [ref=e195] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/owners/compass-scheme-by-datatag/
          - generic [ref=e196]:
            - generic [ref=e197]: SUZUKI GLOBAL
            - list [ref=e198]:
              - listitem [ref=e199]:
                - link "Cars" [ref=e200] [cursor=pointer]:
                  - /url: https://staging-cars-ireland.test-suzuki.co.uk/
          - generic [ref=e201]:
            - generic [ref=e202]: USEFUL INFORMATION
            - list [ref=e203]:
              - listitem [ref=e204]:
                - link "Privacy Policy Ireland" [ref=e205] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/privacy-policy-ireland/
              - listitem [ref=e206]:
                - link "Cookie Policy" [ref=e207] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/cookie-policy/
              - listitem [ref=e208]:
                - link "Quality Policy" [ref=e209] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
              - listitem [ref=e210]:
                - link "Legal" [ref=e211] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/privacy-policy/legal/
              - listitem [ref=e212]:
                - link "Human Trafficking Statement" [ref=e213] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
              - listitem [ref=e214]:
                - link "Suzuki Sharing Data Service, opens in new tab" [ref=e215] [cursor=pointer]:
                  - /url: https://www.globalsuzuki.com/cookies/confirm/index_datasharing.html
                  - text: Suzuki Sharing Data Service
              - listitem [ref=e216]:
                - link "Cyber Essentials Certificate" [ref=e217] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/cyber-essentials-certificate/
              - listitem [ref=e218]:
                - link "Sitemap" [ref=e219] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/sitemap/
              - listitem [ref=e220]:
                - link "Manage Cookies" [ref=e221] [cursor=pointer]:
                  - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
          - generic [ref=e222]:
            - generic [ref=e223]: GET YOUR SUZUKI
            - list [ref=e224]:
              - listitem [ref=e225]:
                - link "Find a Dealer" [ref=e226] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e227]:
                - link "Download a brochure" [ref=e228] [cursor=pointer]:
                  - /url: https://staging-marine-ireland.test-suzuki.co.uk/download-a-brochure/
          - generic [ref=e229]:
            - generic [ref=e230]: Suzuki on social media
            - generic [ref=e231]:
              - link "Visit our Facebook page" [ref=e232] [cursor=pointer]:
                - /url: https://www.facebook.com/SuzukiMarineUK
              - link "Visit our X (formerly Twitter) page" [ref=e233] [cursor=pointer]:
                - /url: https://twitter.com/SuzukiMarineUK
              - link "Visit our Instagram page" [ref=e234] [cursor=pointer]:
                - /url: https://www.instagram.com/suzukimarinegb/
              - link "Visit our YouTube page" [ref=e235] [cursor=pointer]:
                - /url: https://www.youtube.com/SuzukiMarineUK
        - list "Legal and policy links" [ref=e236]:
          - listitem [ref=e237]:
            - link "Cookie Policy" [ref=e238] [cursor=pointer]:
              - /url: https://staging-marine-ireland.test-suzuki.co.uk/cookie-policy/
          - listitem [ref=e239]:
            - link "Human Trafficking Statement" [ref=e240] [cursor=pointer]:
              - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
          - listitem [ref=e241]:
            - link "Manage Cookies" [ref=e242] [cursor=pointer]:
              - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
          - link "Cyber Essentials Certified" [ref=e243] [cursor=pointer]:
            - /url: /cyber-essentials-certificate/
            - img "Suzuki Cyber Essentials Certified" [ref=e244]
  - alert [ref=e245]
```

# Test source

```ts
  1  | import { test, expect, Page } from "@playwright/test";
  2  | import * as allure from "allure-js-commons";
  3  | import { Severity } from "allure-js-commons";
  4  | import { BusinessDetailsForm, BusinessDetailsFormROI, ContactForm, ContactFormMarine, ContactFormMarineROI, MotabilityDetailsForm, MotabilityDetailsFormROI, PersonalDetailsForm, acceptCookiesIfPresent } from '../helpers/form-helper';
  5  | 
  6  | test("Download a brochure", async ({ page }) => {
  7  |   await allure.epic("Brochures");
  8  |   await allure.feature("Brochures download");
  9  |   await allure.severity(Severity.CRITICAL);
  10 |   await allure.description(
  11 |     "User is able to succesfully request a brochure",
  12 |   );
  13 |   await allure.owner("QA Team");
  14 |   await allure.tag("smoke");
  15 |   await page.goto(
  16 |     "https://staging-marine-ireland.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  17 |   );
  18 |   await acceptCookiesIfPresent(page);
  19 | 
  20 |   await allure.step("Select brochure", async () => {
  21 |     await page.getByRole("img", { name: "plus" }).nth(1).click();
  22 |   });
  23 |   await allure.step("Click Enter your details", async () => {
  24 |     await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
  25 |   });
  26 | 
  27 |   //Personal details
  28 |   const personalDetailsForm = new ContactFormMarineROI(page);
  29 |   await personalDetailsForm.fillContactDetailsMarineROI();
  30 | 
  31 |   await allure.step("Accept Email opt in", async () => {
  32 |     await page.getByRole("checkbox").check();
  33 |   });
  34 |   await allure.step("Click Submit", async () => {
> 35 |     await page.getByRole('button', { name: 'Submit arrow' }).click();
     |                                                              ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Submit arrow' }) resolved to 2 elements:
  36 |   });
  37 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  38 |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  39 |   });
  40 | });
  41 | test("Download a brochure - 3 brochures", async ({ page }) => {
  42 |   await allure.epic("Brochures");
  43 |   await allure.feature("Brochures download");
  44 |   await allure.severity(Severity.CRITICAL);
  45 |   await allure.description(
  46 |     "User is able to succesfully request a brochure",
  47 |   );
  48 |   await allure.owner("QA Team");
  49 |   await allure.tag("smoke");
  50 |   await page.goto(
  51 |     "https://staging-marine-ireland.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  52 |   );
  53 |   await acceptCookiesIfPresent(page);
  54 | 
  55 |   await allure.step("Select 3 brochures", async () => {
  56 |     await page.getByRole('img', { name: 'plus' }).nth(1).click();
  57 |     await page.getByRole('img', { name: 'plus' }).nth(2).click();
  58 |     await page.getByRole('img', { name: 'plus' }).nth(3).click();
  59 |   });
  60 |   await allure.step("Click Enter your details", async () => {
  61 |     await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
  62 |   });
  63 | 
  64 |   //Personal details
  65 |   const personalDetailsForm = new ContactFormMarineROI(page);
  66 |   await personalDetailsForm.fillContactDetailsMarineROI();
  67 | 
  68 |   await allure.step("Accept Email opt in", async () => {
  69 |     await page.getByRole("checkbox").check();
  70 |   });
  71 |   await allure.step("Click Submit", async () => {
  72 |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
  73 |   });
  74 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  75 |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  76 |   });
  77 | });
```