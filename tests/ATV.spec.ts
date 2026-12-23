import { test, expect, Page } from "@playwright/test";
import * as allure from "allure-js-commons";
import { Severity } from "allure-js-commons";
import { BusinessDetailsForm, BusinessDetailsFormROI, ContactForm, ContactFormATV, ContactFormMarine, ContactFormMarineROI, MotabilityDetailsForm, MotabilityDetailsFormROI, PersonalDetailsForm, acceptCookiesIfPresent } from '../helpers/form-helper';

test("Download a brochure", async ({ page }) => {
  await allure.epic("Brochures");
  await allure.feature("Brochures download");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request a brochure",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-atv.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select brochure", async () => {
    await page.getByRole("img", { name: "plus" }).nth(1).click();
  });
  await allure.step("Click Enter your details", async () => {
    await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
  });

  //Personal details
  const personalDetailsForm = new ContactFormMarineROI(page);
  await personalDetailsForm.fillContactDetailsMarineROI();

  await allure.step("Email opt in", async () => {
    await page.getByRole("checkbox").check();
  });
  await allure.step("Click Submit", async () => {
    await page.getByRole('button', { name: 'Submit arrow' }).first().click();
  });
  await allure.step("Verify Download your brochure heading is displayed", async () => {
    await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  });
});
test("Download a brochure - 3 brochures", async ({ page }) => {
  await allure.epic("Brochures");
  await allure.feature("Brochures download");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request a brochure",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-atv.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select 3 brochures", async () => {
    await page.getByRole('img', { name: 'car' }).first().click();
    await page.getByRole('img', { name: 'car' }).nth(1).click();
    await page.getByRole('img', { name: 'car' }).nth(2).click();
  });
  await allure.step("Click Enter your details", async () => {
    await page.getByRole('button', { name: 'Enter your details arrow' }).first().click();
  });

  //Personal details
  const personalDetailsForm = new ContactFormMarineROI(page);
  await personalDetailsForm.fillContactDetailsMarineROI();

  await allure.step("Email opt in", async () => {
    await page.getByRole("checkbox").check();
  });
  await allure.step("Click Submit", async () => {
    await page.getByRole('button', { name: 'Submit arrow' }).first().click();
  });
  await allure.step("Verify Download your brochure heading is displayed", async () => {
    await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  });
});
test("Request a Call back - Find a Dealer - Not Product led", async ({ page }) => {
  await allure.epic("Brochures");
  await allure.feature("Brochures download");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request a brochure",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-atv.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Click Find a dealer", async () => {
    await page.getByRole("link", { name: "Find a dealer", exact: true }).click();
  });
  await allure.step("Enter postcode or town", async () => {
    await page.getByRole("textbox", { name: "Postcode or town" }).fill("MK4 4AE");
  });
  await allure.step("Submit search", async () => {
    await page.getByRole("textbox", { name: "Postcode or town" }).press("Enter");
  });
  await allure.step("Click Visit dealer page", async () => {
    await page.getByRole("link", { name: "Visit dealer page arrow" }).click();
  });
  await allure.step("Click Send an enquiry", async () => {
    await page.getByRole("link", { name: "Send an enquiry arrow" }).click();
  });

  //Personal details
  const personalDetailsForm = new ContactFormATV(page);
  await personalDetailsForm.fillContactDetailsATV();

  await allure.step("Fill Enquiry field", async () => {
    await page.getByRole('textbox', { name: 'Enquiry' }).fill('Test enquiry');
  });
  await allure.step("Email opt in", async () => {
    await page.getByRole('checkbox').nth(1).check();
  });
  await allure.step("Click Submit", async () => {
    await page.getByRole('button', { name: 'Submit arrow' }).click();
  });
  await allure.step("Verify Thank you message is displayed", async () => {
    await expect(page.getByRole('heading', { name: 'Thank You!' })).toBeVisible();
  });
});