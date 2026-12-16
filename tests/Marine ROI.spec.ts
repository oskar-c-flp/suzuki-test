import { test, expect, Page } from "@playwright/test";
import * as allure from "allure-js-commons";
import { Severity } from "allure-js-commons";
import { BusinessDetailsForm, BusinessDetailsFormROI, ContactForm, ContactFormMarine, ContactFormMarineROI, MotabilityDetailsForm, MotabilityDetailsFormROI, PersonalDetailsForm, acceptCookiesIfPresent } from '../helpers/form-helper';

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
    "https://staging-marine-ireland.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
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

  await allure.step("Accept Email opt in", async () => {
    await page.getByRole("checkbox").check();
  });
  await allure.step("Click Submit", async () => {
    await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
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
    "https://staging-marine-ireland.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select 3 brochures", async () => {
    await page.getByRole('img', { name: 'plus' }).nth(1).click();
    await page.getByRole('img', { name: 'plus' }).nth(2).click();
    await page.getByRole('img', { name: 'plus' }).nth(3).click();
  });
  await allure.step("Click Enter your details", async () => {
    await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
  });

  //Personal details
  const personalDetailsForm = new ContactFormMarineROI(page);
  await personalDetailsForm.fillContactDetailsMarineROI();

  await allure.step("Accept Email opt in", async () => {
    await page.getByRole("checkbox").check();
  });
  await allure.step("Click Submit", async () => {
    await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
  });
  await allure.step("Verify Download your brochure heading is displayed", async () => {
    await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  });
});