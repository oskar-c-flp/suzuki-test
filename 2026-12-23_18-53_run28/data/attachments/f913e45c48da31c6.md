# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W ROI.spec.ts >> Business Enquiry - 24 cars
- Location: tests\4W ROI.spec.ts:495:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Business Postcode (required)' })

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
              - heading "Business Enquiry" [level=1] [ref=e49]
              - paragraph [ref=e50]: Step 3 of 4
            - heading "Your details" [level=1] [ref=e51]
          - generic [ref=e52]:
            - generic [ref=e54]:
              - generic [ref=e55]:
                - heading "Your details:" [level=3] [ref=e56]
                - paragraph [ref=e58]: Tell us about you and your business so we can help you
              - generic [ref=e61]:
                - generic [ref=e62]:
                  - generic [ref=e64]:
                    - generic [ref=e65]:
                      - generic [ref=e66]: List collapsed.
                      - generic:
                        - generic:
                          - text: Title
                          - generic: required
                          - generic: (required)
                      - combobox "Title required" [ref=e68] [cursor=pointer]:
                        - generic [ref=e69]: Mr
                    - paragraph
                  - generic [ref=e70]:
                    - generic [ref=e71]:
                      - generic [ref=e72]:
                        - text: First name
                        - generic [ref=e73]: (required)
                        - text: (required)
                      - textbox "First name (required)" [ref=e74]:
                        - /placeholder: ""
                        - text: Test
                    - paragraph
                  - generic [ref=e75]:
                    - generic [ref=e76]:
                      - generic [ref=e77]:
                        - text: Last name
                        - generic [ref=e78]: (required)
                        - text: (required)
                      - textbox "Last name (required)" [ref=e79]:
                        - /placeholder: ""
                        - text: Data
                    - paragraph
                  - generic [ref=e80]:
                    - generic [ref=e81]:
                      - generic [ref=e82]:
                        - text: Job title
                        - generic [ref=e83]: (required)
                        - text: (required)
                      - textbox "Job title (required)" [ref=e84]:
                        - /placeholder: ""
                        - text: Test
                    - paragraph
                  - generic [ref=e85]:
                    - generic [ref=e86]:
                      - generic [ref=e87]:
                        - text: Business email
                        - generic [ref=e88]: (required)
                        - text: (required)
                      - textbox "Business email (required)" [ref=e89]:
                        - /placeholder: ""
                        - text: hello@suzuki.co.uk
                    - paragraph
                  - generic [ref=e90]:
                    - generic [ref=e91]:
                      - generic [ref=e92]:
                        - text: Business phone
                        - generic [ref=e93]: (required)
                        - text: (required)
                      - textbox "Business phone (required)" [ref=e94]:
                        - /placeholder: ""
                        - text: "022634646"
                    - paragraph
                - generic [ref=e95]:
                  - heading "Business Details:" [level=3] [ref=e96]
                  - generic [ref=e97]:
                    - generic [ref=e98]:
                      - generic [ref=e99]:
                        - text: Business name
                        - generic [ref=e100]: (required)
                        - text: (required)
                      - textbox "Business name (required)" [active] [ref=e101]:
                        - /placeholder: ""
                        - text: Test
                    - paragraph
                  - generic [ref=e103]:
                    - generic [ref=e104]:
                      - generic [ref=e105]: Business postcode *
                      - textbox "Business postcode *" [ref=e106]
                    - img "search" [ref=e108] [cursor=pointer]
                  - generic [ref=e109]:
                    - generic [ref=e110]:
                      - generic [ref=e111]:
                        - text: Building number / name
                        - generic [ref=e112]: (required)
                        - text: (required)
                      - textbox "Building number / name (required)" [ref=e113]:
                        - /placeholder: ""
                    - paragraph
                  - generic [ref=e114]:
                    - generic [ref=e115]:
                      - generic [ref=e116]:
                        - text: Street name
                        - generic [ref=e117]: (required)
                        - text: (required)
                      - textbox "Street name (required)" [ref=e118]:
                        - /placeholder: ""
                    - paragraph
                  - generic [ref=e119]:
                    - generic [ref=e120]:
                      - generic [ref=e121]:
                        - text: Town
                        - generic [ref=e122]: (required)
                        - text: (required)
                      - textbox "Town (required)" [ref=e123]:
                        - /placeholder: ""
                    - paragraph
                  - generic [ref=e124]:
                    - generic [ref=e125]:
                      - generic [ref=e126]:
                        - text: County
                        - generic [ref=e127]: (required)
                        - text: (required)
                      - textbox "County (required)" [ref=e128]:
                        - /placeholder: ""
                    - paragraph
                - generic [ref=e130]:
                  - text: Suzuki GB PLC and our
                  - link "authorised dealer network (opens in new tab)" [ref=e132] [cursor=pointer]:
                    - /url: /find-a-dealer/
                    - text: authorised dealer network
                    - generic [ref=e133]: (opens in new tab)
                  - text: value your privacy and are committed to protecting your data. If you'd like to receive updates on news, offers, and services, simply OPT IN by checking the boxes below.
                - generic [ref=e134]:
                  - generic [ref=e135]:
                    - generic [ref=e136]: Phone
                    - checkbox "Phone" [ref=e138] [cursor=pointer]
                  - generic [ref=e139]:
                    - generic [ref=e140]: Email
                    - checkbox "Email" [ref=e142] [cursor=pointer]
                  - generic [ref=e143]:
                    - generic [ref=e144]: SMS
                    - checkbox "SMS" [ref=e146] [cursor=pointer]
                - generic [ref=e148]:
                  - text: To find out more, please see
                  - link "SGB’s Privacy Policy (opens in new tab)" [ref=e150] [cursor=pointer]:
                    - /url: /privacy/
                    - text: SGB’s Privacy Policy
                    - generic [ref=e151]: (opens in new tab)
                  - text: . You can withdraw your consent to receiving communications at any time by emailing
                  - link "customerservices@suzuki.co.uk" [ref=e152] [cursor=pointer]:
                    - /url: mailto:customerservices@suzuki.co.uk
                  - text: .
            - button "Review your enquiry" [disabled] [ref=e155]
        - status [ref=e158]: 6 locations found. Gerry Caffrey Motors Ltd selected.
      - button "Review your enquiry" [disabled] [ref=e160]
      - button [ref=e164] [cursor=pointer]:
        - img "Back to Top" [ref=e165]
    - contentinfo [ref=e166]:
      - generic [ref=e167]:
        - paragraph [ref=e168]: Not finished? It's all here...
        - generic [ref=e169]:
          - button "Search for results" [ref=e170] [cursor=pointer]:
            - img "Search icon" [ref=e171]
          - searchbox "Search" [ref=e172]
        - generic [ref=e173]:
          - generic [ref=e174]: "Popular searches:"
          - list [ref=e175]:
            - listitem [ref=e176]:
              - link "Vitara" [ref=e177] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e179]:
              - link "Dealers" [ref=e180] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e182]:
              - link "Handbooks" [ref=e183] [cursor=pointer]:
                - /url: /search/?search=Handbooks&pageCount=1
            - listitem [ref=e185]:
              - link "Hybrid" [ref=e186] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e188]:
              - link "Contact" [ref=e189] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e191]:
              - link "Swift" [ref=e192] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
      - generic [ref=e195]:
        - generic [ref=e196]:
          - generic [ref=e197]: Models
          - list [ref=e198]:
            - listitem [ref=e199]:
              - link "e Vitara" [ref=e200] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/e-vitara/
            - listitem [ref=e201]:
              - link "Swift" [ref=e202] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swift/
            - listitem [ref=e203]:
              - link "Vitara" [ref=e204] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/vitara/
            - listitem [ref=e205]:
              - link "S-Cross" [ref=e206] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/s-cross/
            - listitem [ref=e207]:
              - link "Swace" [ref=e208] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/swace/
            - listitem [ref=e209]:
              - link "Ignis" [ref=e210] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/ignis/
            - listitem [ref=e211]:
              - link "Jimny" [ref=e212] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/jimny/
        - generic [ref=e213]:
          - generic [ref=e214]: About Suzuki
          - list [ref=e215]:
            - listitem [ref=e216]:
              - link "About Us" [ref=e217] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/about-us/
            - listitem [ref=e218]:
              - link "Contact Us" [ref=e219] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
        - generic [ref=e220]:
          - generic [ref=e221]: Suzuki Global
          - list [ref=e222]:
            - listitem [ref=e223]:
              - link "Suzuki Marine, opens in new tab" [ref=e224] [cursor=pointer]:
                - /url: https://staging-marine-ireland.test-suzuki.co.uk/
                - text: Suzuki Marine
        - generic [ref=e225]:
          - generic [ref=e226]: Get your Suzuki
          - list [ref=e227]:
            - listitem [ref=e228]:
              - link "Download a Brochure" [ref=e229] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/
            - listitem [ref=e230]:
              - link "Find a Dealer" [ref=e231] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/
            - listitem [ref=e232]:
              - link "Book a Test Drive" [ref=e233] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/
            - listitem [ref=e234]:
              - link "Car Configurator" [ref=e235] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/new-cars/configure/
        - generic [ref=e236]:
          - generic [ref=e237]: Useful Information
          - list [ref=e238]:
            - listitem [ref=e239]:
              - link "Contact Us" [ref=e240] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/
            - listitem [ref=e241]:
              - link "Privacy Policy" [ref=e242] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/
            - listitem [ref=e243]:
              - link "Cookie Policy" [ref=e244] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/privacy/cookie-policy/
            - listitem [ref=e245]:
              - link "Quality Policy" [ref=e246] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
            - listitem [ref=e247]:
              - link "Legal" [ref=e248] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/terms-of-use/
            - listitem [ref=e249]:
              - link "Accessibility Statement" [ref=e250] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-gb-accessibility-statement-cars-suzuki-ie.pdf?isIrelandSite=true
            - listitem [ref=e251]:
              - link "Suzuki Sharing Data Service, opens in new tab" [ref=e252] [cursor=pointer]:
                - /url: https://www.globalsuzuki.com/cookies/confirm/index_datasharing.html
                - text: Suzuki Sharing Data Service
            - listitem [ref=e253]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e254] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
                - text: Human Trafficking Statement
            - listitem [ref=e255]:
              - link "Certificate of Conformity" [ref=e256] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/contact-us/certificate-of-conformity/
            - listitem [ref=e257]:
              - link "Cyber Essentials Certificate" [ref=e258] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/cyber-essentials-certificate/
            - listitem [ref=e259]:
              - link "Sitemap" [ref=e260] [cursor=pointer]:
                - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
            - listitem [ref=e261]:
              - link "Manage Cookies" [ref=e262] [cursor=pointer]:
                - /url: /business-enquiry-form/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - generic [ref=e263]:
          - generic [ref=e264]: Suzuki on social media
          - generic [ref=e265]:
            - link "Visit our Facebook page" [ref=e266] [cursor=pointer]:
              - /url: https://www.facebook.com/suzukiireland/
            - link "Visit our X (formerly Twitter) page" [ref=e267] [cursor=pointer]:
              - /url: http://twitter.com/suzukiireland
            - link "Visit our Instagram page" [ref=e268] [cursor=pointer]:
              - /url: https://www.instagram.com/suzukiireland/
            - link "Visit our YouTube page" [ref=e269] [cursor=pointer]:
              - /url: http://www.youtube.com/user/suzukiireland
      - list "Legal and policy links" [ref=e270]:
        - listitem [ref=e271]:
          - link "Quality Policy" [ref=e272] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e273]:
          - link "Human Trafficking Statement" [ref=e274] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e275]:
          - link "Manage Cookies" [ref=e276] [cursor=pointer]:
            - /url: /business-enquiry-form/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - listitem [ref=e277]:
          - link "Sitemap" [ref=e278] [cursor=pointer]:
            - /url: https://staging-cars-ireland.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e279] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e280]
  - alert [ref=e281]
```

# Test source

```ts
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
  79  |         .fill("SW1W 0NY");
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
> 137 |         .fill("D02 Y006");
      |          ^ Error: locator.fill: Test timeout of 30000ms exceeded.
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
  180 |     await allure.step("Fill Postcode", async () => {
  181 |       await this.page
  182 |         .getByRole("textbox", { name: "Eircode (required)" })
  183 |         .fill("D02 X285");
  184 |     });
  185 |     await allure.step("Fill Building number / name", async () => {
  186 |       await this.page
  187 |         .getByRole("textbox", { name: "Building number / name (" })
  188 |         .fill("7E");
  189 |     });
  190 |     await allure.step("Fill Email", async () => {
  191 |       await this.page
  192 |         .getByRole("textbox", { name: "Email (required)" })
  193 |         .fill("test@gmail.com");
  194 |     });
  195 |     await allure.step("Fill Phone number", async () => {
  196 |       await this.page
  197 |         .getByRole("textbox", { name: "Phone Number (required)" })
  198 |         .fill("022845456");
  199 |     });
  200 |   }
  201 | }
  202 | export class BusinessDetailsFormROI {
  203 |   constructor(private page: Page) {}
  204 | 
  205 |   async fillBusinessDetailsROI() {
  206 |     await allure.step("Select title", async () => {
  207 |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  208 |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  209 |     });
  210 |     await allure.step("Fill First name and Last name fields", async () => {
  211 |       await this.page
  212 |         .getByRole("textbox", { name: "First Name (required)" })
  213 |         .fill("Test");
  214 |       await this.page
  215 |         .getByRole("textbox", { name: "Last Name (required)" })
  216 |         .fill("Data");
  217 |     });
  218 |     await allure.step("Fill Job title", async () => {
  219 |       await this.page
  220 |         .getByRole("textbox", { name: "Job Title (required)" })
  221 |         .fill("Test");
  222 |     });
  223 |     await allure.step("Fill Business email", async () => {
  224 |       await this.page
  225 |         .getByRole("textbox", { name: "Business email (required)" })
  226 |         .fill("hello@suzuki.co.uk");
  227 |     });
  228 |     await allure.step("Fill Business phone", async () => {
  229 |       await this.page
  230 |         .getByRole("textbox", { name: "Business Phone (required)" })
  231 |         .fill("022634646");
  232 |     });
  233 |     await allure.step("Fill Business name", async () => {
  234 |       await this.page
  235 |         .getByRole("textbox", { name: "Business name (required)" })
  236 |         .fill("Test");
  237 |     });
```