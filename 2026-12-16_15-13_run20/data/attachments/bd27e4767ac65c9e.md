# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Marine.spec.ts >> Download a brochure - 3 brochures
- Location: tests/Marine.spec.ts:41:5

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
                  - /url: https://staging-marine.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e15]:
                - link "Find a boat" [ref=e16] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/brands/
              - listitem [ref=e19]:
                - link "Download a brochure" [ref=e20] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/download-a-brochure/
          - link "Suzuki homepage" [ref=e23] [cursor=pointer]:
            - /url: /
          - navigation "Main navigation" [ref=e25]:
            - list [ref=e29]:
              - link "OUTBOARDS, 1 of 5" [ref=e30] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/outboards/
                - text: OUTBOARDS
              - link "NEWS & EVENTS" [ref=e31] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/news-events/
              - link "OFFERS, 3 of 5" [ref=e32] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/offers/
                - text: OFFERS
              - link "OWNERS, 4 of 5" [ref=e33] [cursor=pointer]:
                - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
                - text: OWNERS
              - link "SHOP" [ref=e34] [cursor=pointer]:
                - /url: https://suz.ltd/shop
            - status [ref=e35]
            - button "Search Suzuki website. Focus moves to search field when activated." [ref=e36] [cursor=pointer]
      - main [ref=e40]:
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
                - generic [ref=e80]:
                  - img "car" [ref=e81]
                  - generic [ref=e82]:
                    - generic "DF6A" [ref=e83]
                    - img "checked" [ref=e85]
                - generic [ref=e87]:
                  - img "car" [ref=e88]
                  - generic [ref=e89]:
                    - generic "DF9.9B" [ref=e90]
                    - img "checked" [ref=e92]
                - generic [ref=e93] [cursor=pointer]:
                  - img "plus" [ref=e94]
                  - paragraph [ref=e95]: add model
              - heading "Please enter your details" [level=3] [ref=e96]
              - generic [ref=e97]: By Email
              - generic [ref=e101]:
                - generic [ref=e102]:
                  - generic [ref=e103]:
                    - generic [ref=e104]:
                      - generic [ref=e105]: Title
                      - generic [ref=e106]: "*"
                    - generic [ref=e108] [cursor=pointer]:
                      - text: Mr
                      - generic:
                        - img "arrow"
                  - generic [ref=e109]:
                    - generic [ref=e110]:
                      - generic [ref=e111]: First Name
                      - generic [ref=e112]: "*"
                    - textbox [ref=e114]: Test
                  - generic [ref=e115]:
                    - generic [ref=e116]:
                      - generic [ref=e117]: Last Name
                      - generic [ref=e118]: "*"
                    - textbox [ref=e120]: Data
                - generic [ref=e122]:
                  - generic [ref=e123]:
                    - generic [ref=e124]: Email
                    - generic [ref=e125]: "*"
                  - textbox [ref=e127]: test@gmail.com
                - generic [ref=e128]:
                  - generic [ref=e129]:
                    - text: Suzuki GB PLC and our
                    - link "authorised Dealer network" [ref=e130] [cursor=pointer]:
                      - /url: /authorised-dealers/
                    - text: value your privacy and are committed to protecting your data. If you’d like to receive updates on news, offers, and services, simply OPT IN by checking the boxes below.
                  - generic [ref=e132]:
                    - checkbox [checked] [active] [ref=e133] [cursor=pointer]
                    - generic:
                      - img "checkmark"
                      - generic: Email
                  - generic [ref=e134]:
                    - text: To find out more, please see
                    - link "SGB’s Privacy Policy" [ref=e135] [cursor=pointer]:
                      - /url: /privacy-policy/
                    - text: . You can withdraw your consent to receiving communications at any time by emailing
                    - link "customerservices@suzuki.co.uk" [ref=e136] [cursor=pointer]:
                      - /url: mailto:customerservices@suzuki.co.uk
                    - text: .
          - generic [ref=e140]:
            - button "arrow Select Model" [ref=e141] [cursor=pointer]:
              - img "arrow"
              - generic: Select Model
            - button "Submit arrow" [ref=e142] [cursor=pointer]:
              - generic: Submit
              - img "arrow"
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
                - link "Offers" [ref=e157] [cursor=pointer]:
                  - /url: /search/?search=Offers&pageCount=1
              - listitem [ref=e159]:
                - link "DF2.5" [ref=e160] [cursor=pointer]:
                  - /url: /search/?search=DF2.5&pageCount=1
              - listitem [ref=e162]:
                - link "Find a Dealer" [ref=e163] [cursor=pointer]:
                  - /url: /search/?search=Find%20a%20Dealer&pageCount=1
              - listitem [ref=e165]:
                - link "Servicing" [ref=e166] [cursor=pointer]:
                  - /url: /search/?search=Servicing&pageCount=1
              - listitem [ref=e168]:
                - link "Propeller Advice" [ref=e169] [cursor=pointer]:
                  - /url: /search/?search=Propeller%20Advice&pageCount=1
        - generic [ref=e172]:
          - generic [ref=e173]:
            - generic [ref=e174]: ABOUT SUZUKI
            - list [ref=e175]:
              - listitem [ref=e176]:
                - link "Contact Us" [ref=e177] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/contact-us/
              - listitem [ref=e178]:
                - link "About Us" [ref=e179] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/about-us/
              - listitem [ref=e180]:
                - link "Careers" [ref=e181] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/careers/
              - listitem [ref=e182]:
                - link "Environment" [ref=e183] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/environment/
          - generic [ref=e184]:
            - generic [ref=e185]: OWNERS
            - list [ref=e186]:
              - listitem [ref=e187]:
                - link "Warranty" [ref=e188] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/warranty/
              - listitem [ref=e189]:
                - link "Servicing" [ref=e190] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/servicing/
              - listitem [ref=e191]:
                - link "Propeller Advice" [ref=e192] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/propeller-advice/
              - listitem [ref=e193]:
                - link "Watergrip Propellers" [ref=e194] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/watergrip-propellers/
              - listitem [ref=e195]:
                - link "Maintenance Kits" [ref=e196] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/maintenance-kits/
              - listitem [ref=e197]:
                - link "Parts and Accessories" [ref=e198] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/parts-and-accessories/
              - listitem [ref=e199]:
                - link "Travelling Abroad" [ref=e200] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/travelling-abroad/
              - listitem [ref=e201]:
                - link "SDS Diagnostics App" [ref=e202] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/sds-diagnostics-app/
              - listitem [ref=e203]:
                - link "Compass Scheme by Datatag" [ref=e204] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/compass-scheme-by-datatag/
          - generic [ref=e205]:
            - generic [ref=e206]: SUZUKI GLOBAL
            - list [ref=e207]:
              - listitem [ref=e208]:
                - link "Bikes" [ref=e209] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/
              - listitem [ref=e210]:
                - link "Cars" [ref=e211] [cursor=pointer]:
                  - /url: https://staging-cars.test-suzuki.co.uk/
              - listitem [ref=e212]:
                - link "ATV" [ref=e213] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/
          - generic [ref=e214]:
            - generic [ref=e215]: USEFUL INFORMATION
            - list [ref=e216]:
              - listitem [ref=e217]:
                - link "Privacy Policy UK" [ref=e218] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/privacy-policy-uk/
              - listitem [ref=e219]:
                - link "Cookie Policy" [ref=e220] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/cookie-policy/
              - listitem [ref=e221]:
                - link "Quality Policy" [ref=e222] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
              - listitem [ref=e223]:
                - link "Legal" [ref=e224] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/legal/
              - listitem [ref=e225]:
                - link "Section 172 Statement" [ref=e226] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/section-172-statement/
              - listitem [ref=e227]:
                - link "Tax Strategy" [ref=e228] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/uk-tax-strategy/
              - listitem [ref=e229]:
                - link "Modern Slavery And Human Trafficking Statement" [ref=e230] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
              - listitem [ref=e231]:
                - link "Cyber Essentials Certificate" [ref=e232] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/cyber-essentials-certificate/
              - listitem [ref=e233]:
                - link "Sitemap" [ref=e234] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/sitemap/
              - listitem [ref=e235]:
                - link "Manage Cookies" [ref=e236] [cursor=pointer]:
                  - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
          - generic [ref=e237]:
            - generic [ref=e238]: GET YOUR SUZUKI
            - list [ref=e239]:
              - listitem [ref=e240]:
                - link "Find a Dealer" [ref=e241] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e242]:
                - link "Download a brochure" [ref=e243] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/download-a-brochure/
          - generic [ref=e244]:
            - generic [ref=e245]: Suzuki on social media
            - generic [ref=e246]:
              - link "Visit our Facebook page" [ref=e247] [cursor=pointer]:
                - /url: https://www.facebook.com/SuzukiMarineUK
              - link "Visit our X (formerly Twitter) page" [ref=e248] [cursor=pointer]:
                - /url: https://twitter.com/SuzukiMarineUK
              - link "Visit our Instagram page" [ref=e249] [cursor=pointer]:
                - /url: https://www.instagram.com/suzukimarinegb/
              - link "Visit our YouTube page" [ref=e250] [cursor=pointer]:
                - /url: https://www.youtube.com/SuzukiMarineUK
        - list "Legal and policy links" [ref=e251]:
          - listitem [ref=e252]:
            - link "Cookie Policy" [ref=e253] [cursor=pointer]:
              - /url: https://staging-marine.test-suzuki.co.uk/cookie-policy/
          - listitem [ref=e254]:
            - link "Human Trafficking Statement" [ref=e255] [cursor=pointer]:
              - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
          - listitem [ref=e256]:
            - link "Manage Cookies" [ref=e257] [cursor=pointer]:
              - /url: /download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
          - link "Cyber Essentials Certified" [ref=e258] [cursor=pointer]:
            - /url: /cyber-essentials-certificate/
            - img "Suzuki Cyber Essentials Certified" [ref=e259]
  - alert [ref=e260]
```

# Test source

```ts
  1   | import { test, expect, Page } from "@playwright/test";
  2   | import * as allure from "allure-js-commons";
  3   | import { Severity } from "allure-js-commons";
  4   | import { BusinessDetailsForm, BusinessDetailsFormROI, ContactForm, ContactFormMarine, MotabilityDetailsForm, MotabilityDetailsFormROI, PersonalDetailsForm, acceptCookiesIfPresent } from '../helpers/form-helper';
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
  16  |     "https://staging-marine.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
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
  28  |   const personalDetailsForm = new ContactFormMarine(page);
  29  |   await personalDetailsForm.fillContactDetailsMarine();
  30  | 
  31  |   await allure.step("Accept Email opt in", async () => {
  32  |     await page.getByRole("checkbox").check();
  33  |   });
  34  |   await allure.step("Click Submit", async () => {
  35  |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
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
  51  |     "https://staging-marine.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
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
  65  |   const personalDetailsForm = new ContactFormMarine(page);
  66  |   await personalDetailsForm.fillContactDetailsMarine();
  67  | 
  68  |   await allure.step("Accept Email opt in", async () => {
  69  |     await page.getByRole("checkbox").check();
  70  |   });
  71  |   await allure.step("Click Submit", async () => {
> 72  |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
      |                                                                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  73  |   });
  74  |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  75  |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  76  |   });
  77  | });
  78  | test("Request a callback - Product led", async ({ page }) => {
  79  |   await allure.epic("Brochures");
  80  |   await allure.feature("Brochures download");
  81  |   await allure.severity(Severity.CRITICAL);
  82  |   await allure.description(
  83  |     "User is able to succesfully request a brochure",
  84  |   );
  85  |   await allure.owner("QA Team");
  86  |   await allure.tag("smoke");
  87  |   await page.goto(
  88  |     "https://staging-marine.test-suzuki.co.uk/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  89  |   );
  90  |   await acceptCookiesIfPresent(page);
  91  | 
  92  |   await allure.step("Click Outboards", async () => {
  93  |     await page.getByRole('link', { name: 'OUTBOARDS, 1 of' }).click();
  94  |   });
  95  |   await allure.step("Click Explore", async () => {
  96  |     await page.getByText('Explore').nth(1).click();
  97  |   });
  98  |   await allure.step("Click Send request to dealer", async () => {
  99  |     await page.getByRole("link", { name: "Send request to dealer" }).first().click();
  100 |   });
  101 |   await allure.step("Enter postcode or town", async () => {
  102 |     await page.getByRole("textbox", { name: "Post code or town" }).fill("mk4 4ae");
  103 |   });
  104 |   await allure.step("Click search", async () => {
  105 |     await page.getByRole("button", { name: "magnify glass" }).click();
  106 |   });
  107 |   await allure.step("Click Next", async () => {
  108 |     await page.getByRole("button", { name: "Next arrow" }).click();
  109 |   });
  110 |   await allure.step("Select date", async () => {
  111 |     await page.getByRole("textbox", { name: "Select" }).click();
  112 |     await page.getByRole("option", { name: /^Choose/ }).first().click();
  113 |   });
  114 |   await allure.step("Choose time of day", async () => {
  115 |     await page.getByRole("checkbox").first().check();
  116 |   });
  117 |   await allure.step("Click Next again", async () => {
  118 |     await page.getByRole("button", { name: "Next arrow" }).click();
  119 |   });
  120 |   
  121 |   //Personal details
  122 |   const contactDetailsForm = new ContactForm(page);
  123 |   await contactDetailsForm.fillContactDetails();
  124 | 
  125 |   await allure.step("Email opt in", async () => {
  126 |     await page.getByRole("checkbox").nth(1).check();
  127 |   });
  128 |   await allure.step("Click Submit", async () => {
  129 |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
  130 |   });
  131 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  132 |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  133 |   });
  134 | });
  135 | test("Request a Call back - Find a Dealer - Not Product led", async ({ page }) => {
  136 |   await allure.epic("Brochures");
  137 |   await allure.feature("Brochures download");
  138 |   await allure.severity(Severity.CRITICAL);
  139 |   await allure.description(
  140 |     "User is able to succesfully request a brochure",
  141 |   );
  142 |   await allure.owner("QA Team");
  143 |   await allure.tag("smoke");
  144 |   await page.goto(
  145 |     "https://staging-marine.test-suzuki.co.uk/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  146 |   );
  147 |   await acceptCookiesIfPresent(page);
  148 | 
  149 |   await allure.step("Enter postcode or town", async () => {
  150 |     await page.getByRole("textbox", { name: "Postcode or town" }).fill("mk4 4ae");
  151 |   });
  152 |   await allure.step("Click search", async () => {
  153 |     await page.getByRole("button", { name: "search arrow" }).click();
  154 |   });
  155 |   await allure.step("Click Visit dealer page", async () => {
  156 |     await page.locator("div").filter({ hasText: /^Visit dealer page$/ }).nth(1).click();
  157 |   });
  158 |   await allure.step("Click Send an enquiry", async () => {
  159 |     await page.getByRole("link", { name: "Send an enquiry arrow" }).click();
  160 |   });
  161 |   
  162 |   //Personal details
  163 |   const contactDetailsForm = new ContactForm(page);
  164 |   await contactDetailsForm.fillContactDetails();
  165 | 
  166 |   await allure.step("Email opt in", async () => {
  167 |     await page.getByRole("checkbox").nth(1).check();
  168 |   });
  169 |   await allure.step("Click Submit", async () => {
  170 |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
  171 |   });
  172 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
```