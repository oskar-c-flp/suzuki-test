# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Marine.spec.ts >> Request a Call back - Find a Dealer - Not Product led
- Location: tests\Marine.spec.ts:135:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Download your brochure' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Download your brochure' })

```

```yaml
- alert
- status
- link "Skip to main content":
  - /url: "#main-content"
- banner:
  - navigation "Quick links":
    - list:
      - listitem:
        - link "Find a dealer":
          - /url: https://staging-marine.test-suzuki.co.uk/find-a-dealer/
      - listitem:
        - link "Find a boat":
          - /url: https://staging-marine.test-suzuki.co.uk/brands/
      - listitem:
        - link "Download a brochure":
          - /url: https://staging-marine.test-suzuki.co.uk/download-a-brochure/
  - link "Suzuki homepage":
    - /url: /
  - navigation "Main navigation":
    - list:
      - link "OUTBOARDS, 1 of 5":
        - /url: https://staging-marine.test-suzuki.co.uk/outboards/
        - text: OUTBOARDS
      - link "NEWS & EVENTS":
        - /url: https://staging-marine.test-suzuki.co.uk/news-events/
      - link "OFFERS, 3 of 5":
        - /url: https://staging-marine.test-suzuki.co.uk/offers/
        - text: OFFERS
      - link "OWNERS, 4 of 5":
        - /url: /contact-a-dealer/?dealer=ZDc0ODk1OGMtNzUxYi00NWYwLWE2OTgtNmE0YWY1ZTIwM2Vm&postcode=TUs0IDRBRQ#
        - text: OWNERS
      - link "SHOP":
        - /url: https://suz.ltd/shop
    - status
    - button "Search Suzuki website. Focus moves to search field when activated."
- main:
  - heading "Contact your Local Authorised Suzuki Dealer Barnet Marine Centre" [level=1]
  - text: Title * Mr
  - img "arrow"
  - text: First Name *
  - textbox: Test
  - text: Last Name *
  - textbox: Data
  - text: Phone Number *
  - textbox: "022212134"
  - text: Email *
  - textbox: test@gmail.com
  - text: Enquiry *
  - textbox "Enquiry"
  - paragraph: Enquiry is required
  - text: Suzuki GB PLC and our
  - link "authorised Dealer network":
    - /url: /authorised-dealers/
  - text: value your privacy and are committed to protecting your data. If you’d like to receive updates on news, offers, and services, simply OPT IN by checking the boxes below.
  - checkbox
  - text: Phone
  - checkbox
  - text: Email
  - checkbox
  - text: SMS
  - checkbox
  - text: Post To find out more, please see
  - link "SGB’s Privacy Policy":
    - /url: /privacy-policy/
  - text: . You can withdraw your consent to receiving communications at any time by emailing
  - link "customerservices@suzuki.co.uk":
    - /url: mailto:customerservices@suzuki.co.uk
  - text: .
  - button "Submit arrow":
    - text: Submit
    - img "arrow"
  - button "Back to Top":
    - img "Back to Top"
- contentinfo:
  - paragraph: Not finished? It's all here...
  - button "Search for results":
    - img "Search icon"
  - searchbox "Search"
  - text: "Popular searches:"
  - list:
    - listitem:
      - link "Offers":
        - /url: /search/?search=Offers&pageCount=1
    - listitem:
      - link "DF2.5":
        - /url: /search/?search=DF2.5&pageCount=1
    - listitem:
      - link "Find a Dealer":
        - /url: /search/?search=Find%20a%20Dealer&pageCount=1
    - listitem:
      - link "Servicing":
        - /url: /search/?search=Servicing&pageCount=1
    - listitem:
      - link "Propeller Advice":
        - /url: /search/?search=Propeller%20Advice&pageCount=1
  - text: ABOUT SUZUKI
  - list:
    - listitem:
      - link "Contact Us":
        - /url: https://staging-marine.test-suzuki.co.uk/contact-us/
    - listitem:
      - link "About Us":
        - /url: https://staging-marine.test-suzuki.co.uk/about-us/
    - listitem:
      - link "Careers":
        - /url: https://staging-marine.test-suzuki.co.uk/careers/
    - listitem:
      - link "Environment":
        - /url: https://staging-marine.test-suzuki.co.uk/owners/environment/
  - text: OWNERS
  - list:
    - listitem:
      - link "Warranty":
        - /url: https://staging-marine.test-suzuki.co.uk/owners/warranty/
    - listitem:
      - link "Servicing":
        - /url: https://staging-marine.test-suzuki.co.uk/owners/servicing/
    - listitem:
      - link "Propeller Advice":
        - /url: https://staging-marine.test-suzuki.co.uk/owners/propeller-advice/
    - listitem:
      - link "Watergrip Propellers":
        - /url: https://staging-marine.test-suzuki.co.uk/owners/watergrip-propellers/
    - listitem:
      - link "Maintenance Kits":
        - /url: https://staging-marine.test-suzuki.co.uk/owners/maintenance-kits/
    - listitem:
      - link "Parts and Accessories":
        - /url: https://staging-marine.test-suzuki.co.uk/owners/parts-and-accessories/
    - listitem:
      - link "Travelling Abroad":
        - /url: https://staging-marine.test-suzuki.co.uk/owners/travelling-abroad/
    - listitem:
      - link "SDS Diagnostics App":
        - /url: https://staging-marine.test-suzuki.co.uk/owners/sds-diagnostics-app/
    - listitem:
      - link "Compass Scheme by Datatag":
        - /url: https://staging-marine.test-suzuki.co.uk/owners/compass-scheme-by-datatag/
  - text: SUZUKI GLOBAL
  - list:
    - listitem:
      - link "Bikes":
        - /url: https://staging-bikes.test-suzuki.co.uk/
    - listitem:
      - link "Cars":
        - /url: https://staging-cars.test-suzuki.co.uk/
    - listitem:
      - link "ATV":
        - /url: https://staging-atv.test-suzuki.co.uk/
  - text: USEFUL INFORMATION
  - list:
    - listitem:
      - link "Privacy Policy UK":
        - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/privacy-policy-uk/
    - listitem:
      - link "Cookie Policy":
        - /url: https://staging-marine.test-suzuki.co.uk/cookie-policy/
    - listitem:
      - link "Quality Policy":
        - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
    - listitem:
      - link "Legal":
        - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/legal/
    - listitem:
      - link "Section 172 Statement":
        - /url: https://staging-marine.test-suzuki.co.uk/section-172-statement/
    - listitem:
      - link "Tax Strategy":
        - /url: https://staging-marine.test-suzuki.co.uk/uk-tax-strategy/
    - listitem:
      - link "Modern Slavery And Human Trafficking Statement":
        - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
    - listitem:
      - link "Cyber Essentials Certificate":
        - /url: https://staging-marine.test-suzuki.co.uk/cyber-essentials-certificate/
    - listitem:
      - link "Sitemap":
        - /url: https://staging-marine.test-suzuki.co.uk/sitemap/
    - listitem:
      - link "Manage Cookies":
        - /url: /contact-a-dealer/?dealer=ZDc0ODk1OGMtNzUxYi00NWYwLWE2OTgtNmE0YWY1ZTIwM2Vm&postcode=TUs0IDRBRQ#
  - text: GET YOUR SUZUKI
  - list:
    - listitem:
      - link "Find a Dealer":
        - /url: https://staging-marine.test-suzuki.co.uk/find-a-dealer/
    - listitem:
      - link "Download a brochure":
        - /url: https://staging-marine.test-suzuki.co.uk/download-a-brochure/
  - text: Suzuki on social media
  - link "Visit our Facebook page":
    - /url: https://www.facebook.com/SuzukiMarineUK
  - link "Visit our X (formerly Twitter) page":
    - /url: https://twitter.com/SuzukiMarineUK
  - link "Visit our Instagram page":
    - /url: https://www.instagram.com/suzukimarinegb/
  - link "Visit our YouTube page":
    - /url: https://www.youtube.com/SuzukiMarineUK
  - list "Legal and policy links":
    - listitem:
      - link "Cookie Policy":
        - /url: https://staging-marine.test-suzuki.co.uk/cookie-policy/
    - listitem:
      - link "Human Trafficking Statement":
        - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
    - listitem:
      - link "Manage Cookies":
        - /url: /contact-a-dealer/?dealer=ZDc0ODk1OGMtNzUxYi00NWYwLWE2OTgtNmE0YWY1ZTIwM2Vm&postcode=TUs0IDRBRQ#
    - link "Cyber Essentials Certified":
      - /url: /cyber-essentials-certificate/
      - img "Suzuki Cyber Essentials Certified"
- alert: Send to dealer | Suzuki Marine UK
```

# Test source

```ts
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
  170 |     await page.getByRole('button', { name: 'Submit arrow' }).first().click();
  171 |   });
  172 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
> 173 |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
      |                                                                                 ^ Error: expect(locator).toBeVisible() failed
  174 |   });
  175 | });
```