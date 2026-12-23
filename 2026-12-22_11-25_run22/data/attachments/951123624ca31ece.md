# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Marine.spec.ts >> Request a Call back - Find a Dealer - Not Product led
- Location: tests/Marine.spec.ts:135:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Submit arrow' }).nth(1)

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
                - /url: /contact-a-dealer/?dealer=ZDc0ODk1OGMtNzUxYi00NWYwLWE2OTgtNmE0YWY1ZTIwM2Vm&postcode=TUs0IDRBRQ#
                - text: OWNERS
              - link "SHOP" [ref=e34] [cursor=pointer]:
                - /url: https://suz.ltd/shop
            - status [ref=e35]
            - button "Search Suzuki website. Focus moves to search field when activated." [ref=e36] [cursor=pointer]
      - main [ref=e40]:
        - heading "Contact your Local Authorised Suzuki Dealer Barnet Marine Centre" [level=1] [ref=e45]:
          - generic [ref=e46]: Contact your Local Authorised Suzuki Dealer
          - generic [ref=e47]: Barnet Marine Centre
        - generic [ref=e50]:
          - generic [ref=e51]:
            - generic [ref=e52]:
              - generic [ref=e53]:
                - generic [ref=e54]:
                  - generic [ref=e55]:
                    - generic [ref=e56]: Title
                    - generic [ref=e57]: "*"
                  - generic [ref=e59] [cursor=pointer]:
                    - text: Mr
                    - generic:
                      - img "arrow"
                - generic [ref=e60]:
                  - generic [ref=e61]:
                    - generic [ref=e62]: First Name
                    - generic [ref=e63]: "*"
                  - textbox [ref=e65]: Test
                - generic [ref=e66]:
                  - generic [ref=e67]:
                    - generic [ref=e68]: Last Name
                    - generic [ref=e69]: "*"
                  - textbox [ref=e71]: Data
              - generic [ref=e72]:
                - generic [ref=e73]:
                  - generic [ref=e74]:
                    - generic [ref=e75]: Phone Number
                    - generic [ref=e76]: "*"
                  - textbox [ref=e78]: "022212134"
                - generic [ref=e79]:
                  - generic [ref=e80]:
                    - generic [ref=e81]: Email
                    - generic [ref=e82]: "*"
                  - textbox [ref=e84]: test@gmail.com
              - generic [ref=e86]:
                - generic [ref=e87]:
                  - generic [ref=e88]: Enquiry
                  - generic [ref=e89]: "*"
                - textbox "Enquiry" [ref=e90]
            - generic [ref=e93]:
              - generic [ref=e94]:
                - text: Suzuki GB PLC and our
                - link "authorised Dealer network" [ref=e95] [cursor=pointer]:
                  - /url: /authorised-dealers/
                - text: value your privacy and are committed to protecting your data. If you’d like to receive updates on news, offers, and services, simply OPT IN by checking the boxes below.
              - generic [ref=e96]:
                - generic [ref=e97]:
                  - checkbox [ref=e98] [cursor=pointer]
                  - generic: Phone
                - generic [ref=e99]:
                  - checkbox [checked] [active] [ref=e100] [cursor=pointer]
                  - generic:
                    - img "checkmark"
                    - generic: Email
                - generic [ref=e101]:
                  - checkbox [ref=e102] [cursor=pointer]
                  - generic: SMS
                - generic [ref=e103]:
                  - checkbox [ref=e104] [cursor=pointer]
                  - generic: Post
              - generic [ref=e105]:
                - text: To find out more, please see
                - link "SGB’s Privacy Policy" [ref=e106] [cursor=pointer]:
                  - /url: /privacy-policy/
                - text: . You can withdraw your consent to receiving communications at any time by emailing
                - link "customerservices@suzuki.co.uk" [ref=e107] [cursor=pointer]:
                  - /url: mailto:customerservices@suzuki.co.uk
                - text: .
          - button "Submit arrow" [ref=e109] [cursor=pointer]:
            - generic: Submit
            - img "arrow"
        - button [ref=e111] [cursor=pointer]:
          - img "Back to Top" [ref=e112]
      - contentinfo [ref=e113]:
        - generic [ref=e114]:
          - paragraph [ref=e115]: Not finished? It's all here...
          - generic [ref=e116]:
            - button "Search for results" [ref=e117] [cursor=pointer]:
              - img "Search icon" [ref=e118]
            - searchbox "Search" [ref=e119]
          - generic [ref=e120]:
            - generic [ref=e121]: "Popular searches:"
            - list [ref=e122]:
              - listitem [ref=e123]:
                - link "Offers" [ref=e124] [cursor=pointer]:
                  - /url: /search/?search=Offers&pageCount=1
              - listitem [ref=e126]:
                - link "DF2.5" [ref=e127] [cursor=pointer]:
                  - /url: /search/?search=DF2.5&pageCount=1
              - listitem [ref=e129]:
                - link "Find a Dealer" [ref=e130] [cursor=pointer]:
                  - /url: /search/?search=Find%20a%20Dealer&pageCount=1
              - listitem [ref=e132]:
                - link "Servicing" [ref=e133] [cursor=pointer]:
                  - /url: /search/?search=Servicing&pageCount=1
              - listitem [ref=e135]:
                - link "Propeller Advice" [ref=e136] [cursor=pointer]:
                  - /url: /search/?search=Propeller%20Advice&pageCount=1
        - generic [ref=e139]:
          - generic [ref=e140]:
            - generic [ref=e141]: ABOUT SUZUKI
            - list [ref=e142]:
              - listitem [ref=e143]:
                - link "Contact Us" [ref=e144] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/contact-us/
              - listitem [ref=e145]:
                - link "About Us" [ref=e146] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/about-us/
              - listitem [ref=e147]:
                - link "Careers" [ref=e148] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/careers/
              - listitem [ref=e149]:
                - link "Environment" [ref=e150] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/environment/
          - generic [ref=e151]:
            - generic [ref=e152]: OWNERS
            - list [ref=e153]:
              - listitem [ref=e154]:
                - link "Warranty" [ref=e155] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/warranty/
              - listitem [ref=e156]:
                - link "Servicing" [ref=e157] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/servicing/
              - listitem [ref=e158]:
                - link "Propeller Advice" [ref=e159] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/propeller-advice/
              - listitem [ref=e160]:
                - link "Watergrip Propellers" [ref=e161] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/watergrip-propellers/
              - listitem [ref=e162]:
                - link "Maintenance Kits" [ref=e163] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/maintenance-kits/
              - listitem [ref=e164]:
                - link "Parts and Accessories" [ref=e165] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/parts-and-accessories/
              - listitem [ref=e166]:
                - link "Travelling Abroad" [ref=e167] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/travelling-abroad/
              - listitem [ref=e168]:
                - link "SDS Diagnostics App" [ref=e169] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/sds-diagnostics-app/
              - listitem [ref=e170]:
                - link "Compass Scheme by Datatag" [ref=e171] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/compass-scheme-by-datatag/
          - generic [ref=e172]:
            - generic [ref=e173]: SUZUKI GLOBAL
            - list [ref=e174]:
              - listitem [ref=e175]:
                - link "Bikes" [ref=e176] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/
              - listitem [ref=e177]:
                - link "Cars" [ref=e178] [cursor=pointer]:
                  - /url: https://staging-cars.test-suzuki.co.uk/
              - listitem [ref=e179]:
                - link "ATV" [ref=e180] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/
          - generic [ref=e181]:
            - generic [ref=e182]: USEFUL INFORMATION
            - list [ref=e183]:
              - listitem [ref=e184]:
                - link "Privacy Policy UK" [ref=e185] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/privacy-policy-uk/
              - listitem [ref=e186]:
                - link "Cookie Policy" [ref=e187] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/cookie-policy/
              - listitem [ref=e188]:
                - link "Quality Policy" [ref=e189] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
              - listitem [ref=e190]:
                - link "Legal" [ref=e191] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/legal/
              - listitem [ref=e192]:
                - link "Section 172 Statement" [ref=e193] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/section-172-statement/
              - listitem [ref=e194]:
                - link "Tax Strategy" [ref=e195] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/uk-tax-strategy/
              - listitem [ref=e196]:
                - link "Modern Slavery And Human Trafficking Statement" [ref=e197] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
              - listitem [ref=e198]:
                - link "Cyber Essentials Certificate" [ref=e199] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/cyber-essentials-certificate/
              - listitem [ref=e200]:
                - link "Sitemap" [ref=e201] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/sitemap/
              - listitem [ref=e202]:
                - link "Manage Cookies" [ref=e203] [cursor=pointer]:
                  - /url: /contact-a-dealer/?dealer=ZDc0ODk1OGMtNzUxYi00NWYwLWE2OTgtNmE0YWY1ZTIwM2Vm&postcode=TUs0IDRBRQ#
          - generic [ref=e204]:
            - generic [ref=e205]: GET YOUR SUZUKI
            - list [ref=e206]:
              - listitem [ref=e207]:
                - link "Find a Dealer" [ref=e208] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e209]:
                - link "Download a brochure" [ref=e210] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/download-a-brochure/
          - generic [ref=e211]:
            - generic [ref=e212]: Suzuki on social media
            - generic [ref=e213]:
              - link "Visit our Facebook page" [ref=e214] [cursor=pointer]:
                - /url: https://www.facebook.com/SuzukiMarineUK
              - link "Visit our X (formerly Twitter) page" [ref=e215] [cursor=pointer]:
                - /url: https://twitter.com/SuzukiMarineUK
              - link "Visit our Instagram page" [ref=e216] [cursor=pointer]:
                - /url: https://www.instagram.com/suzukimarinegb/
              - link "Visit our YouTube page" [ref=e217] [cursor=pointer]:
                - /url: https://www.youtube.com/SuzukiMarineUK
        - list "Legal and policy links" [ref=e218]:
          - listitem [ref=e219]:
            - link "Cookie Policy" [ref=e220] [cursor=pointer]:
              - /url: https://staging-marine.test-suzuki.co.uk/cookie-policy/
          - listitem [ref=e221]:
            - link "Human Trafficking Statement" [ref=e222] [cursor=pointer]:
              - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
          - listitem [ref=e223]:
            - link "Manage Cookies" [ref=e224] [cursor=pointer]:
              - /url: /contact-a-dealer/?dealer=ZDc0ODk1OGMtNzUxYi00NWYwLWE2OTgtNmE0YWY1ZTIwM2Vm&postcode=TUs0IDRBRQ#
          - link "Cyber Essentials Certified" [ref=e225] [cursor=pointer]:
            - /url: /cyber-essentials-certificate/
            - img "Suzuki Cyber Essentials Certified" [ref=e226]
  - alert [ref=e227]: Send to dealer | Suzuki Marine UK
```

# Test source

```ts
  70  |   });
  71  |   await allure.step("Click Submit", async () => {
  72  |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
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
> 170 |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
      |                                                                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  171 |   });
  172 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  173 |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  174 |   });
  175 | });
```