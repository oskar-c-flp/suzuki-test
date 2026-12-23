# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Marine.spec.ts >> Request a callback - Product led
- Location: tests\Marine.spec.ts:78:5

# Error details

```
Error: Function not implemented.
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
                - /url: /send-to-dealer/?model=DF2.5S&price=755&colour=Pearl%20Nebular%20Black&id=NzE1MmVhZTUtZWI3NS00NjU4LTkwM2YtYzExODJhZjYyNzVh#
                - text: OWNERS
              - link "SHOP" [ref=e34] [cursor=pointer]:
                - /url: https://suz.ltd/shop
            - status [ref=e35]
            - button "Search Suzuki website. Focus moves to search field when activated." [ref=e36] [cursor=pointer]
      - main [ref=e40]:
        - generic [ref=e42]:
          - img "engine" [ref=e44]
          - generic [ref=e45]:
            - paragraph [ref=e46]: Send to dealer
            - heading "Your new DF2.5S" [level=2] [ref=e47]
        - generic [ref=e49]:
          - generic [ref=e50]:
            - generic [ref=e51]:
              - generic [ref=e52]: Find a dealer
              - img "circle" [ref=e54]
            - generic [ref=e56]:
              - generic [ref=e57]: Preferred date and time
              - img "circle" [ref=e59]
            - generic [ref=e61]:
              - generic [ref=e62]: Your details
              - img "circle" [ref=e64]
            - generic [ref=e66]:
              - generic [ref=e67]: Confirmation
              - img "circle" [ref=e69]
          - generic [ref=e70]:
            - generic [ref=e71]:
              - heading "Preferred date and time" [level=3] [ref=e72]
              - paragraph [ref=e73]: Please select the day and time that works for you.
              - generic [ref=e74]:
                - generic [ref=e75]: Date *
                - textbox "Select" [ref=e78] [cursor=pointer]
                - generic [ref=e81]:
                  - alert [ref=e82]
                  - button "Next Month" [ref=e83] [cursor=pointer]
                  - generic [ref=e84]:
                    - generic [ref=e85]:
                      - generic [ref=e86]: December 2026
                      - generic [ref=e87]:
                        - generic [ref=e88]: Su
                        - generic [ref=e89]: Mo
                        - generic [ref=e90]: Tu
                        - generic [ref=e91]: We
                        - generic [ref=e92]: Th
                        - generic [ref=e93]: Fr
                        - generic [ref=e94]: Sa
                    - listbox "month 2026-12" [ref=e95]:
                      - generic [ref=e96]:
                        - option "Not available Tuesday, December 1st, 2026" [disabled] [ref=e97]: "1"
                        - option "Not available Wednesday, December 2nd, 2026" [disabled] [ref=e98]: "2"
                        - option "Not available Thursday, December 3rd, 2026" [disabled] [ref=e99]: "3"
                        - option "Not available Friday, December 4th, 2026" [disabled] [ref=e100]: "4"
                        - option "Not available Saturday, December 5th, 2026" [disabled] [ref=e101]: "5"
                      - generic [ref=e102]:
                        - option "Not available Sunday, December 6th, 2026" [disabled] [ref=e103]: "6"
                        - option "Not available Monday, December 7th, 2026" [disabled] [ref=e104]: "7"
                        - option "Not available Tuesday, December 8th, 2026" [disabled] [ref=e105]: "8"
                        - option "Not available Wednesday, December 9th, 2026" [disabled] [ref=e106]: "9"
                        - option "Not available Thursday, December 10th, 2026" [disabled] [ref=e107]: "10"
                        - option "Not available Friday, December 11th, 2026" [disabled] [ref=e108]: "11"
                        - option "Not available Saturday, December 12th, 2026" [disabled] [ref=e109]: "12"
                      - generic [ref=e110]:
                        - option "Not available Sunday, December 13th, 2026" [disabled] [ref=e111]: "13"
                        - option "Not available Monday, December 14th, 2026" [disabled] [ref=e112]: "14"
                        - option "Not available Tuesday, December 15th, 2026" [disabled] [ref=e113]: "15"
                        - option "Not available Wednesday, December 16th, 2026" [disabled] [ref=e114]: "16"
                        - option "Not available Thursday, December 17th, 2026" [disabled] [ref=e115]: "17"
                        - option "Not available Friday, December 18th, 2026" [disabled] [ref=e116]: "18"
                        - option "Not available Saturday, December 19th, 2026" [disabled] [ref=e117]: "19"
                      - generic [ref=e118]:
                        - option "Not available Sunday, December 20th, 2026" [disabled] [ref=e119]: "20"
                        - option "Not available Monday, December 21st, 2026" [disabled] [ref=e120]: "21"
                        - option "Not available Tuesday, December 22nd, 2026" [disabled] [ref=e121]: "22"
                        - option "Not available Wednesday, December 23rd, 2026" [disabled] [ref=e122]: "23"
                        - option "Choose Thursday, December 24th, 2026" [active] [ref=e123] [cursor=pointer]: "24"
                        - option "Choose Friday, December 25th, 2026" [ref=e124] [cursor=pointer]: "25"
                        - option "Choose Saturday, December 26th, 2026" [ref=e125] [cursor=pointer]: "26"
                      - generic [ref=e126]:
                        - option "Choose Sunday, December 27th, 2026" [ref=e127] [cursor=pointer]: "27"
                        - option "Choose Monday, December 28th, 2026" [ref=e128] [cursor=pointer]: "28"
                        - option "Choose Tuesday, December 29th, 2026" [ref=e129] [cursor=pointer]: "29"
                        - option "Choose Wednesday, December 30th, 2026" [ref=e130] [cursor=pointer]: "30"
                        - option "Choose Thursday, December 31st, 2026" [ref=e131] [cursor=pointer]: "31"
              - generic [ref=e133]:
                - generic [ref=e134]:
                  - checkbox [ref=e135] [cursor=pointer]
                  - generic: Morning
                - generic [ref=e136]:
                  - checkbox [ref=e137] [cursor=pointer]
                  - generic: Afternoon
                - generic [ref=e138]:
                  - checkbox [ref=e139] [cursor=pointer]
                  - generic: Anytime
            - generic [ref=e140]:
              - separator [ref=e141]
              - generic [ref=e142]:
                - button "arrow Find a dealer" [ref=e143] [cursor=pointer]:
                  - img "arrow"
                  - generic: Find a dealer
                - button "Next arrow" [disabled] [ref=e144] [cursor=pointer]:
                  - generic: Next
                  - img "arrow"
        - button [ref=e146] [cursor=pointer]:
          - img "Back to Top" [ref=e147]
      - contentinfo [ref=e148]:
        - generic [ref=e149]:
          - paragraph [ref=e150]: Not finished? It's all here...
          - generic [ref=e151]:
            - button "Search for results" [ref=e152] [cursor=pointer]:
              - img "Search icon" [ref=e153]
            - searchbox "Search" [ref=e154]
          - generic [ref=e155]:
            - generic [ref=e156]: "Popular searches:"
            - list [ref=e157]:
              - listitem [ref=e158]:
                - link "Offers" [ref=e159] [cursor=pointer]:
                  - /url: /search/?search=Offers&pageCount=1
              - listitem [ref=e161]:
                - link "DF2.5" [ref=e162] [cursor=pointer]:
                  - /url: /search/?search=DF2.5&pageCount=1
              - listitem [ref=e164]:
                - link "Find a Dealer" [ref=e165] [cursor=pointer]:
                  - /url: /search/?search=Find%20a%20Dealer&pageCount=1
              - listitem [ref=e167]:
                - link "Servicing" [ref=e168] [cursor=pointer]:
                  - /url: /search/?search=Servicing&pageCount=1
              - listitem [ref=e170]:
                - link "Propeller Advice" [ref=e171] [cursor=pointer]:
                  - /url: /search/?search=Propeller%20Advice&pageCount=1
        - generic [ref=e174]:
          - generic [ref=e175]:
            - generic [ref=e176]: ABOUT SUZUKI
            - list [ref=e177]:
              - listitem [ref=e178]:
                - link "Contact Us" [ref=e179] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/contact-us/
              - listitem [ref=e180]:
                - link "About Us" [ref=e181] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/about-us/
              - listitem [ref=e182]:
                - link "Careers" [ref=e183] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/careers/
              - listitem [ref=e184]:
                - link "Environment" [ref=e185] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/environment/
          - generic [ref=e186]:
            - generic [ref=e187]: OWNERS
            - list [ref=e188]:
              - listitem [ref=e189]:
                - link "Warranty" [ref=e190] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/warranty/
              - listitem [ref=e191]:
                - link "Servicing" [ref=e192] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/servicing/
              - listitem [ref=e193]:
                - link "Propeller Advice" [ref=e194] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/propeller-advice/
              - listitem [ref=e195]:
                - link "Watergrip Propellers" [ref=e196] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/watergrip-propellers/
              - listitem [ref=e197]:
                - link "Maintenance Kits" [ref=e198] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/maintenance-kits/
              - listitem [ref=e199]:
                - link "Parts and Accessories" [ref=e200] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/parts-and-accessories/
              - listitem [ref=e201]:
                - link "Travelling Abroad" [ref=e202] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/travelling-abroad/
              - listitem [ref=e203]:
                - link "SDS Diagnostics App" [ref=e204] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/sds-diagnostics-app/
              - listitem [ref=e205]:
                - link "Compass Scheme by Datatag" [ref=e206] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/compass-scheme-by-datatag/
          - generic [ref=e207]:
            - generic [ref=e208]: SUZUKI GLOBAL
            - list [ref=e209]:
              - listitem [ref=e210]:
                - link "Bikes" [ref=e211] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/
              - listitem [ref=e212]:
                - link "Cars" [ref=e213] [cursor=pointer]:
                  - /url: https://staging-cars.test-suzuki.co.uk/
              - listitem [ref=e214]:
                - link "ATV" [ref=e215] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/
          - generic [ref=e216]:
            - generic [ref=e217]: USEFUL INFORMATION
            - list [ref=e218]:
              - listitem [ref=e219]:
                - link "Privacy Policy UK" [ref=e220] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/privacy-policy-uk/
              - listitem [ref=e221]:
                - link "Cookie Policy" [ref=e222] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/cookie-policy/
              - listitem [ref=e223]:
                - link "Quality Policy" [ref=e224] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
              - listitem [ref=e225]:
                - link "Legal" [ref=e226] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/legal/
              - listitem [ref=e227]:
                - link "Section 172 Statement" [ref=e228] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/section-172-statement/
              - listitem [ref=e229]:
                - link "Tax Strategy" [ref=e230] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/uk-tax-strategy/
              - listitem [ref=e231]:
                - link "Modern Slavery And Human Trafficking Statement" [ref=e232] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
              - listitem [ref=e233]:
                - link "Cyber Essentials Certificate" [ref=e234] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/cyber-essentials-certificate/
              - listitem [ref=e235]:
                - link "Sitemap" [ref=e236] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/sitemap/
              - listitem [ref=e237]:
                - link "Manage Cookies" [ref=e238] [cursor=pointer]:
                  - /url: /send-to-dealer/?model=DF2.5S&price=755&colour=Pearl%20Nebular%20Black&id=NzE1MmVhZTUtZWI3NS00NjU4LTkwM2YtYzExODJhZjYyNzVh#
          - generic [ref=e239]:
            - generic [ref=e240]: GET YOUR SUZUKI
            - list [ref=e241]:
              - listitem [ref=e242]:
                - link "Find a Dealer" [ref=e243] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e244]:
                - link "Download a brochure" [ref=e245] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/download-a-brochure/
          - generic [ref=e246]:
            - generic [ref=e247]: Suzuki on social media
            - generic [ref=e248]:
              - link "Visit our Facebook page" [ref=e249] [cursor=pointer]:
                - /url: https://www.facebook.com/SuzukiMarineUK
              - link "Visit our X (formerly Twitter) page" [ref=e250] [cursor=pointer]:
                - /url: https://twitter.com/SuzukiMarineUK
              - link "Visit our Instagram page" [ref=e251] [cursor=pointer]:
                - /url: https://www.instagram.com/suzukimarinegb/
              - link "Visit our YouTube page" [ref=e252] [cursor=pointer]:
                - /url: https://www.youtube.com/SuzukiMarineUK
        - list "Legal and policy links" [ref=e253]:
          - listitem [ref=e254]:
            - link "Cookie Policy" [ref=e255] [cursor=pointer]:
              - /url: https://staging-marine.test-suzuki.co.uk/cookie-policy/
          - listitem [ref=e256]:
            - link "Human Trafficking Statement" [ref=e257] [cursor=pointer]:
              - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
          - listitem [ref=e258]:
            - link "Manage Cookies" [ref=e259] [cursor=pointer]:
              - /url: /send-to-dealer/?model=DF2.5S&price=755&colour=Pearl%20Nebular%20Black&id=NzE1MmVhZTUtZWI3NS00NjU4LTkwM2YtYzExODJhZjYyNzVh#
          - link "Cyber Essentials Certified" [ref=e260] [cursor=pointer]:
            - /url: /cyber-essentials-certificate/
            - img "Suzuki Cyber Essentials Certified" [ref=e261]
  - alert [ref=e262]: /send-to-dealer/?model=DF2.5S&price=755&colour=Pearl%20Nebular%20Black&id=NzE1MmVhZTUtZWI3NS00NjU4LTkwM2YtYzExODJhZjYyNzVh
```

# Test source

```ts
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
  96  |     await page.getByRole('link', { name: 'Discover & Configure arrow' }).first().click();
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
  110 |   
  111 |   await allure.step("Select date", async () => {
  112 |     await page.getByRole("textbox", { name: "Select" }).click();
  113 |     await selectTomorrow(page);
  114 |   });
  115 |   await allure.step("Choose time of day", async () => {
  116 |     await page.getByRole("checkbox").first().check();
  117 |   });
  118 |   await allure.step("Click Next again", async () => {
  119 |     await page.getByRole("button", { name: "Next arrow" }).click();
  120 |   });
  121 |   
  122 |   //Personal details
  123 |   const contactDetailsForm = new ContactForm(page);
  124 |   await contactDetailsForm.fillContactDetails();
  125 | 
  126 |   await allure.step("Email opt in", async () => {
  127 |     await page.getByRole("checkbox").nth(1).check();
  128 |   });
  129 |   await allure.step("Click Submit", async () => {
  130 |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
  131 |   });
  132 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  133 |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  134 |   });
  135 | });
  136 | test("Request a Call back - Find a Dealer - Not Product led", async ({ page }) => {
  137 |   await allure.epic("Brochures");
  138 |   await allure.feature("Brochures download");
  139 |   await allure.severity(Severity.CRITICAL);
  140 |   await allure.description(
  141 |     "User is able to succesfully request a brochure",
  142 |   );
  143 |   await allure.owner("QA Team");
  144 |   await allure.tag("smoke");
  145 |   await page.goto(
  146 |     "https://staging-marine.test-suzuki.co.uk/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  147 |   );
  148 |   await acceptCookiesIfPresent(page);
  149 | 
  150 |   await allure.step("Enter postcode or town", async () => {
  151 |     await page.getByRole("textbox", { name: "Postcode or town" }).fill("mk4 4ae");
  152 |   });
  153 |   await allure.step("Click search", async () => {
  154 |     await page.getByRole("button", { name: "search arrow" }).click();
  155 |   });
  156 |   await allure.step("Click Visit dealer page", async () => {
  157 |     await page.locator("div").filter({ hasText: /^Visit dealer page$/ }).nth(1).click();
  158 |   });
  159 |   await allure.step("Click Send an enquiry", async () => {
  160 |     await page.getByRole("link", { name: "Send an enquiry arrow" }).click();
  161 |   });
  162 |   
  163 |   //Personal details
  164 |   const contactDetailsForm = new ContactForm(page);
  165 |   await contactDetailsForm.fillContactDetails();
  166 | 
  167 |   await allure.step("Fill in enquiry message", async () => {
  168 |     await page.getByRole("textbox", { name: "Enquiry" }).fill("test enquiry");
  169 |   });
  170 |   await allure.step("Email opt in", async () => {
  171 |     await page.getByRole("checkbox").nth(1).check();
  172 |   });
  173 |   await allure.step("Click Submit", async () => {
  174 |     await page.getByRole('button', { name: 'Submit arrow' }).first().click();
  175 |   });
  176 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  177 |     await expect(page.getByRole('heading', { name: 'Thank you!' })).toBeVisible();
  178 |   });
  179 | });
  180 | 
  181 | function selectTomorrow(page: Page) {
> 182 |   throw new Error("Function not implemented.");
      |         ^ Error: Function not implemented.
  183 | }
  184 | 
```