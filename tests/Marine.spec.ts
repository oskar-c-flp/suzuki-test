import { test, expect, Page } from "@playwright/test";
import * as allure from "allure-js-commons";
import { Severity } from "allure-js-commons";
import { BusinessDetailsForm, BusinessDetailsFormROI, ContactForm, ContactFormMarine, MotabilityDetailsForm, MotabilityDetailsFormROI, PersonalDetailsForm, acceptCookiesIfPresent, selectTomorrow } from '../helpers/form-helper';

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
    "https://staging-marine.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select brochure", async () => {
    await page.getByRole("img", { name: "plus" }).nth(1).click();
  });
  await allure.step("Click Enter your details", async () => {
    await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
  });

  //Personal details
  const personalDetailsForm = new ContactFormMarine(page);
  await personalDetailsForm.fillContactDetailsMarine();

  await allure.step("Accept Email opt in", async () => {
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
    "https://staging-marine.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select 3 brochures", async () => {
    await page.getByRole('img', { name: 'car' }).first().click();
    await page.getByRole('img', { name: 'car' }).nth(1).click();
    await page.getByRole('img', { name: 'car' }).nth(2).click();
  });
  await allure.step("Click Enter your details", async () => {
    await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
  });

  //Personal details
  const personalDetailsForm = new ContactFormMarine(page);
  await personalDetailsForm.fillContactDetailsMarine();

  await allure.step("Accept Email opt in", async () => {
    await page.getByRole("checkbox").check();
  });
  await allure.step("Click Submit", async () => {
    await page.getByRole('button', { name: 'Submit arrow' }).first().click();
  });
  await allure.step("Verify Download your brochure heading is displayed", async () => {
    await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  });
});
test("Request a callback - Product led", async ({ page }) => { //captcha
  await allure.epic("Brochures");
  await allure.feature("Brochures download");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request a brochure",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-marine.test-suzuki.co.uk/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Click Outboards", async () => {
    await page.getByRole('link', { name: 'OUTBOARDS, 1 of' }).click();
  });
  await allure.step("Click Explore", async () => {
    await page.getByRole('link', { name: 'Discover & Configure arrow' }).first().click();
  });
  await allure.step("Click Send request to dealer", async () => {
    await page.getByRole("link", { name: "Send request to dealer" }).first().click();
  });
  await allure.step("Enter postcode or town", async () => {
    await page.getByRole("textbox", { name: "Post code or town" }).fill("mk4 4ae");
  });
  await allure.step("Click search", async () => {
    await page.getByRole("button", { name: "magnify glass" }).click();
  });
  await allure.step("Click Next", async () => {
    await page.getByRole("button", { name: "Next arrow" }).click();
  });
  
  await allure.step("Select date", async () => {
    await page.getByRole("textbox", { name: "Select" }).click();
    await selectTomorrow(page);
  });
  await allure.step("Choose time of day", async () => {
    await page.getByRole("checkbox").first().check();
  });
  await allure.step("Click Next again", async () => {
    await page.getByRole("button", { name: "Next arrow" }).click();
  });
  
  //Personal details
  const contactDetailsForm = new ContactForm(page);
  await contactDetailsForm.fillContactDetails();

  await allure.step("Email opt in", async () => {
    await page.getByRole("checkbox").nth(1).check();
  });
  await allure.step("Click Submit", async () => {
    await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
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
    "https://staging-marine.test-suzuki.co.uk/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Enter postcode or town", async () => {
    await page.getByRole("textbox", { name: "Postcode or town" }).fill("mk4 4ae");
  });
  await allure.step("Click search", async () => {
    await page.getByRole("button", { name: "search arrow" }).click();
  });
  await allure.step("Click Visit dealer page", async () => {
    await page.locator("div").filter({ hasText: /^Visit dealer page$/ }).nth(1).click();
  });
  await allure.step("Click Send an enquiry", async () => {
    await page.getByRole("link", { name: "Send an enquiry arrow" }).click();
  });
  
  //Personal details
  const contactDetailsForm = new ContactForm(page);
  await contactDetailsForm.fillContactDetails();

  await allure.step("Fill in enquiry message", async () => {
    await page.getByRole("textbox", { name: "Enquiry" }).fill("test enquiry");
  });
  await allure.step("Email opt in", async () => {
    await page.getByRole("checkbox").nth(1).check();
  });
  await allure.step("Click Submit", async () => {
    await page.getByRole('button', { name: 'Submit arrow' }).first().click();
  });
  await allure.step("Verify Download your brochure heading is displayed", async () => {
    await expect(page.getByRole('heading', { name: 'Thank you!' })).toBeVisible();
  });
});
