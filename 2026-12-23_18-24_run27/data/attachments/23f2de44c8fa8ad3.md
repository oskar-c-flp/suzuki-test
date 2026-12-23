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
  - waiting for getByText('Explore').nth(1)
    - locator resolved to <a tabindex="-1" aria-hidden="true" class="styles_secondary_navigation_card_model_cta__o_IL1" href="https://staging-marine.test-suzuki.co.uk/outboards/df2_5/">Explore</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    3 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 500ms
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying
    - locator resolved to <a tabindex="-1" aria-hidden="true" class="styles_secondary_navigation_card_model_cta__o_IL1" href="https://staging-marine.test-suzuki.co.uk/outboards/df2_5/">Explore</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    22 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms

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
> 96  |     await page.getByText('Explore').nth(1).click();
      |                                            ^ Error: locator.click: Target page, context or browser has been closed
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
  112 |     await page.locator('.react-datepicker__day--today:not(.react-datepicker__day--outside-month)').click();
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
  166 |   await allure.step("Fill in enquiry message", async () => {
  167 |     await page.getByRole("textbox", { name: "Enquiry" }).fill("test enquiry");
  168 |   });
  169 |   await allure.step("Email opt in", async () => {
  170 |     await page.getByRole("checkbox").nth(1).check();
  171 |   });
  172 |   await allure.step("Click Submit", async () => {
  173 |     await page.getByRole('button', { name: 'Submit arrow' }).first().click();
  174 |   });
  175 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  176 |     await expect(page.getByRole('heading', { name: 'Thank you!' })).toBeVisible();
  177 |   });
  178 | });
```