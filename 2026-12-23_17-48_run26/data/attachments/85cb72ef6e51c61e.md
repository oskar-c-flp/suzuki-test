# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W ROI.spec.ts >> Find a dealer - Request a callback
- Location: tests\4W ROI.spec.ts:389:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Postcode (required)' })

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
              - heading "Request a callback" [level=1] [ref=e49]
              - paragraph [ref=e50]: Step 2 of 3
            - heading "Your details" [level=2] [ref=e51]
          - generic [ref=e52]:
            - generic [ref=e55]:
              - 'group "Are you a Personal or Business Customer? More information: Enquiry Type" [ref=e56]':
                - generic [ref=e57]:
                  - generic [ref=e58]: Are you a Personal or Business Customer?
                  - 'button "More information: Enquiry Type" [ref=e59] [cursor=pointer]'
                - generic [ref=e61]:
                  - generic [ref=e63]:
                    - generic [ref=e64]: Personal
                    - radio "Customer type Personal" [checked] [ref=e65] [cursor=pointer]
                  - generic [ref=e67]:
                    - generic [ref=e68]: Business
                    - radio "Customer type Business" [ref=e69] [cursor=pointer]
              - paragraph
              - paragraph [ref=e72]: Please leave your details and we will call you with all the information you need
              - generic [ref=e74]:
                - generic [ref=e75]:
                  - generic [ref=e76]:
                    - generic [ref=e77]: List collapsed.
                    - generic:
                      - generic:
                        - text: Title
                        - generic: required
                        - generic: (required)
                    - combobox "Title required" [ref=e79] [cursor=pointer]:
                      - generic [ref=e80]: Mr
                  - paragraph
                - generic [ref=e81]:
                  - generic [ref=e82]:
                    - generic [ref=e83]:
                      - text: First name
                      - generic [ref=e84]: (required)
                      - text: (required)
                    - textbox "First name (required)" [ref=e85]:
                      - /placeholder: ""
                      - text: Test
                  - paragraph
                - generic [ref=e86]:
                  - generic [ref=e87]:
                    - generic [ref=e88]:
                      - text: Last name
                      - generic [ref=e89]: (required)
                      - text: (required)
                    - textbox "Last name (required)" [active] [ref=e90]:
                      - /placeholder: ""
                      - text: Data
                  - paragraph
                - generic [ref=e92]:
                  - generic [ref=e93]:
                    - generic [ref=e94]:
                      - text: Eircode
                      - generic [ref=e95]: (required)
                      - text: (required)
                    - textbox "Eircode (required)" [ref=e96]:
                      - /placeholder: ""
                  - paragraph
                - generic [ref=e97]:
                  - generic [ref=e98]:
                    - generic [ref=e99]:
                      - text: Building number / name
                      - generic [ref=e100]: (required)
                      - text: (required)
                    - textbox "Building number / name (required)" [ref=e101]:
                      - /placeholder: ""
                  - paragraph
                - generic [ref=e102]:
                  - generic [ref=e103]:
                    - generic [ref=e104]:
                      - text: Email
                      - generic [ref=e105]: (required)
                      - text: (required)
                    - textbox "Email (required)" [ref=e106]:
                      - /placeholder: ""
                  - paragraph
                - generic [ref=e107]:
                  - generic [ref=e108]:
                    - generic [ref=e109]:
                      - text: Phone Number
                      - generic [ref=e110]: (required)
                      - text: (required)
                    - textbox "Phone Number (required)" [ref=e111]:
                      - /placeholder: ""
                  - paragraph
              - generic [ref=e113]:
                - text: Suzuki GB PLC and our
                - link "authorised Dealer network (opens in new tab)" [ref=e115] [cursor=pointer]:
                  - /url: /find-a-dealer/
                  - text: authorised Dealer network
                  - generic [ref=e116]: (opens in new tab)
                - text: value your privacy and are committed to protecting your data. If you'd like to receive updates on news, offers, and services, simply OPT IN by checking the boxes below.
              - generic [ref=e117]:
                - generic [ref=e118]:
                  - generic [ref=e119]: Phone
                  - checkbox "Phone" [ref=e121] [cursor=pointer]
                - generic [ref=e122]:
                  - generic [ref=e123]: Email
                  - checkbox "Email" [ref=e125] [cursor=pointer]
                - generic [ref=e126]:
                  - generic [ref=e127]: SMS
                  - checkbox "SMS" [ref=e129] [cursor=pointer]
              - generic [ref=e131]:
                - text: To find out more, please see
                - link "SGB’s Privacy Policy (opens in new tab)" [ref=e133] [cursor=pointer]:
                  - /url: /privacy/
                  - text: SGB’s Privacy Policy
                  - generic [ref=e134]: (opens in new tab)
                - text: . You can withdraw your consent to receiving communications at any time by emailing
                - link "customerservices@suzuki.co.uk" [ref=e135] [cursor=pointer]:
                  - /url: mailto:customerservices@suzuki.co.uk
                - text: .
            - button "Review details" [disabled] [ref=e139]
        - status [ref=e142]: Showing Personal customer form
      - button "Review details" [disabled] [ref=e144]
      - button [ref=e148] [cursor=pointer]:
        - img "Back to Top" [ref=e149]
    - contentinfo [ref=e150]:
      - generic [ref=e151]:
        - paragraph [ref=e152]: Not finished? It's all here...
        - generic [ref=e153]:
          - button "Search for results" [ref=e154] [cursor=pointer]:
            - img "Search icon" [ref=e155]
          - searchbox "Search" [ref=e156]
        - generic [ref=e157]:
          - generic [ref=e158]: "Popular searches:"
          - list [ref=e159]:
            - listitem [ref=e160]:
              - link "Vitara" [ref=e161] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e163]:
              - link "Dealers" [ref=e164] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e166]:
              - link "Handbooks" [ref=e167] [cursor=pointer]:
                - /url: /search/?search=Handbooks&pageCount=1
            - listitem [ref=e169]:
              - link "Hybrid" [ref=e170] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e172]:
              - link "Contact" [ref=e173] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e175]:
              - link "Swift" [ref=e176] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
      - generic [ref=e179]:
        - generic [ref=e180]:
          - generic [ref=e181]: Models
          - list [ref=e182]:
            - listitem [ref=e183]:
              - link "e Vitara" [ref=e184] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/e-vitara/
            - listitem [ref=e185]:
              - link "Swift" [ref=e186] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swift/
            - listitem [ref=e187]:
              - link "Vitara" [ref=e188] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/vitara/
            - listitem [ref=e189]:
              - link "S-Cross" [ref=e190] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/s-cross/
            - listitem [ref=e191]:
              - link "Swace" [ref=e192] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swace/
            - listitem [ref=e193]:
              - link "Ignis" [ref=e194] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/ignis/
            - listitem [ref=e195]:
              - link "Jimny" [ref=e196] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/jimny/
        - generic [ref=e197]:
          - generic [ref=e198]: About Suzuki
          - list [ref=e199]:
            - listitem [ref=e200]:
              - link "About Us" [ref=e201] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/about-us/
            - listitem [ref=e202]:
              - link "Contact Us" [ref=e203] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
        - generic [ref=e204]:
          - generic [ref=e205]: Suzuki Global
          - list [ref=e206]:
            - listitem [ref=e207]:
              - link "Suzuki Marine, opens in new tab" [ref=e208] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/
                - text: Suzuki Marine
        - generic [ref=e209]:
          - generic [ref=e210]: Get your Suzuki
          - list [ref=e211]:
            - listitem [ref=e212]:
              - link "Download a Brochure" [ref=e213] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/
            - listitem [ref=e214]:
              - link "Find a Dealer" [ref=e215] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/
            - listitem [ref=e216]:
              - link "Book a Test Drive" [ref=e217] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/
            - listitem [ref=e218]:
              - link "Car Configurator" [ref=e219] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/configure/
        - generic [ref=e220]:
          - generic [ref=e221]: Useful Information
          - list [ref=e222]:
            - listitem [ref=e223]:
              - link "Contact Us" [ref=e224] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
            - listitem [ref=e225]:
              - link "Privacy Policy" [ref=e226] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/
            - listitem [ref=e227]:
              - link "Cookie Policy" [ref=e228] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/cookie-policy/
            - listitem [ref=e229]:
              - link "Quality Policy" [ref=e230] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
            - listitem [ref=e231]:
              - link "Legal" [ref=e232] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/terms-of-use/
            - listitem [ref=e233]:
              - link "Accessibility Statement" [ref=e234] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-gb-accessibility-statement-cars-suzuki-ie.pdf?isIrelandSite=true
            - listitem [ref=e235]:
              - link "Suzuki Sharing Data Service, opens in new tab" [ref=e236] [cursor=pointer]:
                - /url: https://www.globalsuzuki.com/cookies/confirm/index_datasharing.html
                - text: Suzuki Sharing Data Service
            - listitem [ref=e237]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e238] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
                - text: Human Trafficking Statement
            - listitem [ref=e239]:
              - link "Certificate of Conformity" [ref=e240] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/certificate-of-conformity/
            - listitem [ref=e241]:
              - link "Cyber Essentials Certificate" [ref=e242] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/cyber-essentials-certificate/
            - listitem [ref=e243]:
              - link "Sitemap" [ref=e244] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
            - listitem [ref=e245]:
              - link "Manage Cookies" [ref=e246] [cursor=pointer]:
                - /url: /request-a-callback/?dealer=YTEyYzgyZTQtNTU3Ni00YWE5LWFjMjAtZTA5MGE3MTBiNDgz&postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMENhbGwlMjBCYWNr#
        - generic [ref=e247]:
          - generic [ref=e248]: Suzuki on social media
          - generic [ref=e249]:
            - link "Visit our Facebook page" [ref=e250] [cursor=pointer]:
              - /url: https://www.facebook.com/suzukiireland/
            - link "Visit our X (formerly Twitter) page" [ref=e251] [cursor=pointer]:
              - /url: http://twitter.com/suzukiireland
            - link "Visit our Instagram page" [ref=e252] [cursor=pointer]:
              - /url: https://www.instagram.com/suzukiireland/
            - link "Visit our YouTube page" [ref=e253] [cursor=pointer]:
              - /url: http://www.youtube.com/user/suzukiireland
      - list "Legal and policy links" [ref=e254]:
        - listitem [ref=e255]:
          - link "Quality Policy" [ref=e256] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e257]:
          - link "Human Trafficking Statement" [ref=e258] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e259]:
          - link "Manage Cookies" [ref=e260] [cursor=pointer]:
            - /url: /request-a-callback/?dealer=YTEyYzgyZTQtNTU3Ni00YWE5LWFjMjAtZTA5MGE3MTBiNDgz&postcode=D01%20F5P2&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMGElMjBDYXIlMjBEZWFsZXIlMjBOZWFyJTIwTWUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwRGVhbGVyc2hpcHMlMjBJcmVsYW5kJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMENhbGwlMjBCYWNr#
        - listitem [ref=e261]:
          - link "Sitemap" [ref=e262] [cursor=pointer]:
            - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e263] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e264]
  - alert [ref=e265]: Request A Call Back | Suzuki Cars Ireland
```

# Test source

```ts
  1   | import { Page } from "@playwright/test";
  2   | import * as allure from "allure-js-commons";
  3   | 
  4   | export async function acceptCookiesIfPresent(page: Page): Promise<void> {
  5   |   await page.waitForFunction(
  6   |     () => typeof (window as any).OneTrust?.AllowAll === "function",
  7   |     { timeout: 10000 },
  8   |   );
  9   | 
  10  |   await allure.step("Accept all cookies", async () => {
  11  |     await page.evaluate(() => {
  12  |       (window as any).OneTrust.AllowAll();
  13  |     });
  14  |   });
  15  | }
  16  | export class ContactForm {
  17  |   constructor(private page: Page) {}
  18  | 
  19  |   async fillContactDetails() {
  20  |     await allure.step("Select title", async () => {
  21  |       await this.page.getByText("Please select").click();
  22  |       await this.page.getByText("Mr", { exact: true }).click();
  23  |     });
  24  |     await allure.step("Fill First name and Last name fields", async () => {
  25  |       await this.page.locator("#firstName").fill("Test");
  26  |       await this.page.locator("#surname").fill("Data");
  27  |     });
  28  |     await allure.step("Fill Phone Number field", async () => {
  29  |       await this.page.locator("#phoneNumber").fill("022212134");
  30  |     });
  31  |     await allure.step("Fill E-mail field", async () => {
  32  |       await this.page.locator("#emailAddress").click();
  33  |       await this.page.locator("#emailAddress").fill("test@gmail.com");
  34  |     });
  35  |   }
  36  | }
  37  | export class PersonalDetailsForm {
  38  |   constructor(private page: Page) {}
  39  | 
  40  |   async fillPersonalDetails() {
  41  |     await allure.step("Select title", async () => {
  42  |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  43  |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  44  |     });
  45  |     await allure.step("Fill First name and last name", async () => {
  46  |       await this.page
  47  |         .getByRole("textbox", { name: "First Name (required)" })
  48  |         .fill("Test");
  49  |       await this.page
  50  |         .getByRole("textbox", { name: "Last Name (required)" })
  51  |         .fill("Data");
  52  |     });
  53  |     await allure.step("Fill Email", async () => {
  54  |       await this.page
  55  |         .getByRole("textbox", { name: "Email (required)" })
  56  |         .fill("hello@suzuki.co.uk");
  57  |     });
  58  |   }
  59  | }
  60  | export class MotabilityDetailsForm {
  61  |   constructor(private page: Page) {}
  62  | 
  63  |   async fillMotabilityDetails() {
  64  |     await allure.step("Select title", async () => {
  65  |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  66  |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  67  |     });
  68  |     await allure.step("Fill First name and Last name fields", async () => {
  69  |       await this.page
  70  |         .getByRole("textbox", { name: "First name (required)" })
  71  |         .fill("Test");
  72  |       await this.page
  73  |         .getByRole("textbox", { name: "Last name (required)" })
  74  |         .fill("Data");
  75  |     });
  76  |     await allure.step("Fill Postcode", async () => {
  77  |       await this.page
  78  |         .getByRole("textbox", { name: "Postcode (required)" })
> 79  |         .fill("SW1W 0NY");
      |          ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  80  |     });
  81  |     await allure.step("Fill Building number / name", async () => {
  82  |       await this.page
  83  |         .getByRole("textbox", { name: "Building number / name (" })
  84  |         .fill("7E");
  85  |     });
  86  |     await allure.step("Fill Email", async () => {
  87  |       await this.page
  88  |         .getByRole("textbox", { name: "Email (required)" })
  89  |         .fill("test@gmail.com");
  90  |     });
  91  |     await allure.step("Fill Phone number", async () => {
  92  |       await this.page
  93  |         .getByRole("textbox", { name: "Phone Number (required)" })
  94  |         .fill("022845456");
  95  |     });
  96  |   }
  97  | }
  98  | export class BusinessDetailsForm {
  99  |   constructor(private page: Page) {}
  100 | 
  101 |   async fillBusinessDetails() {
  102 |     await allure.step("Select title", async () => {
  103 |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  104 |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  105 |     });
  106 |     await allure.step("Fill First name and Last name fields", async () => {
  107 |       await this.page
  108 |         .getByRole("textbox", { name: "First Name (required)" })
  109 |         .fill("Test");
  110 |       await this.page
  111 |         .getByRole("textbox", { name: "Last Name (required)" })
  112 |         .fill("Data");
  113 |     });
  114 |     await allure.step("Fill Job title", async () => {
  115 |       await this.page
  116 |         .getByRole("textbox", { name: "Job Title (required)" })
  117 |         .fill("Test");
  118 |     });
  119 |     await allure.step("Fill Business email", async () => {
  120 |       await this.page
  121 |         .getByRole("textbox", { name: "Business email (required)" })
  122 |         .fill("hello@suzuki.co.uk");
  123 |     });
  124 |     await allure.step("Fill Business phone", async () => {
  125 |       await this.page
  126 |         .getByRole("textbox", { name: "Business Phone (required)" })
  127 |         .fill("022634646");
  128 |     });
  129 |     await allure.step("Fill Business name", async () => {
  130 |       await this.page
  131 |         .getByRole("textbox", { name: "Business name (required)" })
  132 |         .fill("Test");
  133 |     });
  134 |     await allure.step("Fill Business postcode", async () => {
  135 |       await this.page
  136 |         .getByRole("textbox", { name: "Business Postcode (required)" })
  137 |         .fill("MK4 4AE");
  138 |     });
  139 |     // await allure.step("Fill Business postcode", async () => {
  140 |     //   await this.page.getByRole('textbox', { name: 'Business postcode *' }).fill("MK4 4AE");
  141 |     // });
  142 |     await allure.step("Fill Building number / name", async () => {
  143 |       await this.page
  144 |         .getByRole("textbox", { name: "Building number / name (" })
  145 |         .fill("7e");
  146 |     });
  147 |     await allure.step("Fill Street name", async () => {
  148 |       await this.page
  149 |         .getByRole("textbox", { name: "Street name (required)" })
  150 |         .fill("Street");
  151 |     });
  152 |     await allure.step("Fill Town", async () => {
  153 |       await this.page
  154 |         .getByRole("textbox", { name: "Town (required)" })
  155 |         .fill("Town");
  156 |     });
  157 |     await allure.step("Fill County", async () => {
  158 |       await this.page
  159 |         .getByRole("textbox", { name: "County (required)" })
  160 |         .fill("County");
  161 |     });
  162 |   }
  163 | }
  164 | export class MotabilityDetailsFormROI {
  165 |   constructor(private page: Page) {}
  166 | 
  167 |   async fillMotabilityDetailsROI() {
  168 |     await allure.step("Select title", async () => {
  169 |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  170 |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  171 |     });
  172 |     await allure.step("Fill First name and Last name fields", async () => {
  173 |       await this.page
  174 |         .getByRole("textbox", { name: "First name (required)" })
  175 |         .fill("Test");
  176 |       await this.page
  177 |         .getByRole("textbox", { name: "Last name (required)" })
  178 |         .fill("Data");
  179 |     });
```