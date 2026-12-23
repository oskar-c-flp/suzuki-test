# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Marine.spec.ts >> Request a callback - Product led
- Location: tests\Marine.spec.ts:78:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Submit arrow' }).nth(1)

```

# Test source

```ts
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
  51  |     "https://staging-marine.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  52  |   );
  53  |   await acceptCookiesIfPresent(page);
  54  | 
  55  |   await allure.step("Select 3 brochures", async () => {
  56  |     await page.getByRole('img', { name: 'car' }).first().click();
  57  |     await page.getByRole('img', { name: 'car' }).nth(1).click();
  58  |     await page.getByRole('img', { name: 'car' }).nth(2).click();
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
  72  |     await page.getByRole('button', { name: 'Submit arrow' }).first().click();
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
  110 |   const tomorrow = new Date();
  111 |   tomorrow.setDate(tomorrow.getDate() + 1);
  112 | 
  113 |   const day = tomorrow.getDate().toString();
  114 |   await allure.step("Select date", async () => {
  115 |     await page.getByRole("textbox", { name: "Select" }).click();
  116 |     await page.locator(
  117 |     `.react-datepicker__day:not(.react-datepicker__day--outside-month)`)
  118 |     .filter({ hasText: new RegExp(`^${day}$`) }).click();
  119 |   });
  120 |   await allure.step("Choose time of day", async () => {
  121 |     await page.getByRole("checkbox").first().check();
  122 |   });
  123 |   await allure.step("Click Next again", async () => {
  124 |     await page.getByRole("button", { name: "Next arrow" }).click();
  125 |   });
  126 |   
  127 |   //Personal details
  128 |   const contactDetailsForm = new ContactForm(page);
  129 |   await contactDetailsForm.fillContactDetails();
  130 | 
  131 |   await allure.step("Email opt in", async () => {
  132 |     await page.getByRole("checkbox").nth(1).check();
  133 |   });
  134 |   await allure.step("Click Submit", async () => {
> 135 |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
      |                                                                     ^ Error: locator.click: Target page, context or browser has been closed
  136 |   });
  137 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  138 |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  139 |   });
  140 | });
  141 | test("Request a Call back - Find a Dealer - Not Product led", async ({ page }) => {
  142 |   await allure.epic("Brochures");
  143 |   await allure.feature("Brochures download");
  144 |   await allure.severity(Severity.CRITICAL);
  145 |   await allure.description(
  146 |     "User is able to succesfully request a brochure",
  147 |   );
  148 |   await allure.owner("QA Team");
  149 |   await allure.tag("smoke");
  150 |   await page.goto(
  151 |     "https://staging-marine.test-suzuki.co.uk/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  152 |   );
  153 |   await acceptCookiesIfPresent(page);
  154 | 
  155 |   await allure.step("Enter postcode or town", async () => {
  156 |     await page.getByRole("textbox", { name: "Postcode or town" }).fill("mk4 4ae");
  157 |   });
  158 |   await allure.step("Click search", async () => {
  159 |     await page.getByRole("button", { name: "search arrow" }).click();
  160 |   });
  161 |   await allure.step("Click Visit dealer page", async () => {
  162 |     await page.locator("div").filter({ hasText: /^Visit dealer page$/ }).nth(1).click();
  163 |   });
  164 |   await allure.step("Click Send an enquiry", async () => {
  165 |     await page.getByRole("link", { name: "Send an enquiry arrow" }).click();
  166 |   });
  167 |   
  168 |   //Personal details
  169 |   const contactDetailsForm = new ContactForm(page);
  170 |   await contactDetailsForm.fillContactDetails();
  171 | 
  172 |   await allure.step("Fill in enquiry message", async () => {
  173 |     await page.getByRole("textbox", { name: "Enquiry" }).fill("test enquiry");
  174 |   });
  175 |   await allure.step("Email opt in", async () => {
  176 |     await page.getByRole("checkbox").nth(1).check();
  177 |   });
  178 |   await allure.step("Click Submit", async () => {
  179 |     await page.getByRole('button', { name: 'Submit arrow' }).first().click();
  180 |   });
  181 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  182 |     await expect(page.getByRole('heading', { name: 'Thank you!' })).toBeVisible();
  183 |   });
  184 | });
```