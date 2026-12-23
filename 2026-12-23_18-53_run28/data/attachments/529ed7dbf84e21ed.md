# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ATV.spec.ts >> Download a brochure - 3 brochures
- Location: tests\ATV.spec.ts:41:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Enter your details arrow' }).nth(1)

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
  51  |     "https://staging-atv.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  52  |   );
  53  |   await acceptCookiesIfPresent(page);
  54  | 
  55  |   await allure.step("Select 3 brochures", async () => {
  56  |     await page.getByRole('img', { name: 'car' }).first().click();
  57  |     await page.getByRole('img', { name: 'car' }).nth(1).click();
  58  |     await page.getByRole('img', { name: 'car' }).nth(2).click();
  59  |   });
  60  |   await allure.step("Click Enter your details", async () => {
> 61  |     await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
      |                                                                                 ^ Error: locator.click: Target page, context or browser has been closed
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
  72  |     await page.getByRole('button', { name: 'Submit arrow' }).first().click();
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