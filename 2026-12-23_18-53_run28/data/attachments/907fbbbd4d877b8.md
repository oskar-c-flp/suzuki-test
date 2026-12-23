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
  30  | 
  31  |   await allure.step("Accept Email opt in", async () => {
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
  78  | test("Request a callback - Product led", async ({ page }) => { //captcha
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
> 130 |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
      |                                                                     ^ Error: locator.click: Target page, context or browser has been closed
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
```