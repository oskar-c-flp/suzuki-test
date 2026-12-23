import { test, expect, Page } from "@playwright/test";
import * as allure from "allure-js-commons";
import { Severity } from "allure-js-commons";
import { BusinessDetailsForm, BusinessDetailsFormROI, CallbackDetailsFormROI, ContactForm, MotabilityDetailsForm, MotabilityDetailsFormROI, PersonalDetailsForm, acceptCookiesIfPresent } from '../helpers/form-helper';

test("Download a brochure by email - Swift", async ({ page }) => {
  await allure.epic("Brochures");
  await allure.feature("Brochures download");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request a brochure to email - Swift",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select brochure", async () => {
    await page
      .locator(
        "label:nth-child(2) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
      )
      .click();
  });
  await allure.step("Click Next", async () => {
    await page.getByRole('button', { name: 'Next' }).click();
  });
  await allure.step("Select customer type Personal", async () => {
    await page.getByRole("radio", { name: "Customer type Personal" }).check();
  });
  //Personal details
  const personalDetailsForm = new PersonalDetailsForm(page);
  await personalDetailsForm.fillPersonalDetails();

  await allure.step("Accept Email opt in", async () => {
    await page.getByRole("checkbox", { name: "Email" }).check();
  });
  await allure.step("Click Access your downloads", async () => {
    await page.getByRole("button", { name: "Access your downloads" }).click();
  });
  await allure.step(
    "Verify Download your brochures heading is displayed",
    async () => {
      await expect(
        page.getByRole("heading", { name: "Download your brochures" }),
      ).toBeVisible();
    },
  );
});

test("Download a brochure by email - 3 brochures", async ({ page }) => {
  await allure.epic("Brochures");
  await allure.feature("Brochures download");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request 3 brochures to email",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/request-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select first brochure", async () => {
    await page.locator(".styles_toggle__e0m3u > img").first().click();
  });
  await allure.step("Select second brochure", async () => {
    await page.locator(".styles_container__6C9vz.styles_not_selected__K4ZSF > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img").first().click();
  });
  await allure.step("Select third brochure", async () => {
    await page.locator(".styles_container__6C9vz.styles_not_selected__K4ZSF > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img").first().click();
  });
  await allure.step("Click Next", async () => {
    await page.getByRole("button", { name: "Next" }).click();
  });
  await allure.step("Select customer type Personal", async () => {
    await page.getByRole("radio", { name: "Customer type Personal" }).check();
  });

  //Personal details
  const personalDetailsForm = new PersonalDetailsForm(page);
  await personalDetailsForm.fillPersonalDetails();

  await allure.step("Accept Email opt in", async () => {
    await page.getByRole("checkbox", { name: "Email" }).check();
  });
  await allure.step("Click Access your downloads", async () => {
    await page.getByRole("button", { name: "Access your downloads" }).first().click();
  });
  await allure.step("Verify Download your brochures heading is displayed", async () => {
    await expect(page.getByRole("heading", { name: "Download your brochures" })).toBeVisible();
  });
});

test("Request a test drive - Swift", async ({ page }) => { // no motability option now, is that expected?
  await allure.epic("Test Drive");
  await allure.feature("Requesting test drive");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request a test drive - Swift",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select customer type Motability", async () => {
    await page.getByRole("radio", { name: "Customer type Motability" }).check();
  });
  await allure.step("Select model - Swift", async () => {
    await page
      .locator(
        "label:nth-child(3) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
      )
      .click();
  });
  await allure.step("Click Choose a Dealer", async () => {
    await page.getByRole("button", { name: "Choose a Dealer" }).click();
  });
  await allure.step("Enter postcode or location", async () => {
    await page
      .getByRole("searchbox", { name: "Postcode or location" })
      .fill("sw1w 0ny");
  });
  await allure.step("Click search", async () => {
    await page
      .getByRole("button", { name: "Search postcode or location" })
      .click();
  });
  await allure.step("Click Your Details", async () => {
    await page.getByRole("button", { name: "Your Details" }).nth(1).click();
  });

  //Motability details
  const motabilityDetailsForm = new MotabilityDetailsForm(page);
  await motabilityDetailsForm.fillMotabilityDetails();

  await allure.step("Email opt in", async () => {
    await page.getByRole("checkbox", { name: "Email" }).check();
  });
  await allure.step("Click Review booking", async () => {
    await page.getByRole("button", { name: "Review booking" }).first().click();
  });
  await allure.step("Click Confirm booking", async () => {
    await page.getByRole("button", { name: "Confirm booking" }).nth(1).click();
  });
  await allure.step(
    "Verify Booking confirmed heading is displayed",
    async () => {
      await expect(
        page.getByRole("heading", { name: "Booking confirmed" }),
      ).toBeVisible();
    },
  );
});

test("Request a test drive - S-Cross", async ({ page }) => {
  await allure.epic("Test Drive");
  await allure.feature("Requesting test drive");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request a test drive - S-Cross",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select customer type Personal", async () => {
    await page.getByRole("radio", { name: "Customer type Personal" }).check();
  });
  await allure.step("Select model - S-Cross", async () => {
    await page.locator('.styles_toggle__e0m3u > img').first().click();
  });
  await allure.step("Click Choose a Dealer", async () => {
    await page.getByRole("button", { name: "Choose a Dealer" }).click();
  });
  await allure.step("Enter postcode or location", async () => {
    await page
      .getByRole("searchbox", { name: "County or town" })
      .fill("D02 X285");
  });
  await allure.step("Click search", async () => {
    await page
      .getByRole("button", { name: "Search postcode or location" })
      .click();
  });
  await allure.step("Click Your Details", async () => {
    await page.getByRole("button", { name: "Your Details" }).nth(1).click();
  });
  
  //Personal details
  const motabilityDetailsForm = new MotabilityDetailsFormROI(page);
  await motabilityDetailsForm.fillMotabilityDetailsROI();

  await allure.step("Click Review booking", async () => {
    await page.getByRole("button", { name: "Review booking" }).first().click();
  });
  await allure.step("Click Confirm booking", async () => {
    await page.getByRole("button", { name: "Confirm booking" }).nth(1).click();
  });
  await allure.step(
    "Verify Booking confirmed heading is displayed",
    async () => {
      await expect(
        page.getByRole("heading", { name: "Booking confirmed" }),
      ).toBeVisible();
    },
  );
});

test("Request a test drive - e Vitara", async ({ page }) => {
  await allure.epic("Test Drive");
  await allure.feature("Requesting test drive");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request a test drive - e Vitara",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select customer type Personal", async () => {
    await page.getByRole("radio", { name: "Customer type Personal" }).check();
  });
  await allure.step("Select model - e Vitara", async () => {
    await page.locator('#main-content').getByText('e VITARA', { exact: true }).click();
  });
  await allure.step("Click Choose a Dealer", async () => {
    await page.getByRole("button", { name: "Choose a Dealer" }).click();
  });
  await allure.step("Enter postcode or location", async () => {
    await page
      .getByRole("searchbox", { name: "County or town" })
      .fill("D02 X285");
  });
  await allure.step("Click search", async () => {
    await page
      .getByRole("button", { name: "Search postcode or location" })
      .click();
  });
  await allure.step("Click Your Details", async () => {
    await page.getByRole("button", { name: "Your Details" }).nth(1).click();
  });
  
  //Personal details
  const motabilityDetailsForm = new MotabilityDetailsFormROI(page);
  await motabilityDetailsForm.fillMotabilityDetailsROI();

  await allure.step("Click Review booking", async () => {
    await page.getByRole("button", { name: "Review booking" }).first().click();
  });
  await allure.step("Click Confirm booking", async () => {
    await page.getByRole("button", { name: "Confirm booking" }).nth(1).click();
  });
  await allure.step(
    "Verify Booking confirmed heading is displayed",
    async () => {
      await expect(
        page.getByRole("heading", { name: "Booking confirmed" }),
      ).toBeVisible();
    },
  );
});
test("Request a test drive - Vitara", async ({ page }) => {
  await allure.epic("Test Drive");
  await allure.feature("Requesting test drive");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request a test drive - e Vitara",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select customer type Business", async () => {
    await page.locator('label').filter({ hasText: 'Business' }).click();
  });
  await allure.step("Select model - Vitara", async () => {
    await page.locator('#main-content').getByText('VITARA', { exact: true }).click();
  });
  await allure.step("Click Choose a Dealer", async () => {
    await page.getByRole("button", { name: "Choose a Dealer" }).click();
  });
  await allure.step("Enter postcode or location", async () => {
    await page
      .getByRole("searchbox", { name: "County or town" })
      .fill("D02 X285");
  });
  await allure.step("Click search", async () => {
    await page
      .getByRole("button", { name: "Search postcode or location" })
      .click();
  });
  await allure.step("Click Your Details", async () => {
    await page.getByRole("button", { name: "Your Details" }).nth(1).click();
  });
  
  //Personal details
  const businessDetailsForm = new BusinessDetailsFormROI(page);
  await businessDetailsForm.fillBusinessDetailsROI();

  await allure.step("Click Review booking", async () => {
    await page.getByRole("button", { name: "Review booking" }).first().click();
  });
  await allure.step("Click Confirm booking", async () => {
    await page.getByRole("button", { name: "Confirm booking" }).nth(1).click();
  });
  await allure.step(
    "Verify Booking confirmed heading is displayed",
    async () => {
      await expect(
        page.getByRole("heading", { name: "Booking confirmed" }),
      ).toBeVisible();
    },
  );
});
test("Request a test drive - 3 products", async ({ page }) => {
  await allure.epic("Test Drive");
  await allure.feature("Requesting test drive");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to succesfully request a test drive - 3 products",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select customer type Business", async () => {
    await page.locator('label').filter({ hasText: 'Business' }).click();
  });
  await allure.step("Select 3 models", async () => {
    await page.locator('#main-content').getByText('VITARA', { exact: true }).click();
    await page.locator('#main-content').getByText('e VITARA', { exact: true }).click();
    await page.locator('.styles_toggle__e0m3u > img').first().click();
  });
  await allure.step("Click Choose a Dealer", async () => {
    await page.getByRole("button", { name: "Choose a Dealer" }).click();
  });
  await allure.step("Enter postcode or location", async () => {
    await page
      .getByRole("searchbox", { name: "County or town" })
      .fill("D02 X285");
  });
  await allure.step("Click search", async () => {
    await page
      .getByRole("button", { name: "Search postcode or location" })
      .click();
  });
  await allure.step("Click Your Details", async () => {
    await page.getByRole("button", { name: "Your Details" }).nth(1).click();
  });
  
  //Personal details
  const businessDetailsForm = new BusinessDetailsFormROI(page);
  await businessDetailsForm.fillBusinessDetailsROI();

  await allure.step("Click Review booking", async () => {
    await page.getByRole("button", { name: "Review booking" }).first().click();
  });
  await allure.step("Click Confirm booking", async () => {
    await page.getByRole("button", { name: "Confirm booking" }).nth(1).click();
  });
  await allure.step(
    "Verify Booking confirmed heading is displayed",
    async () => {
      await expect(
        page.getByRole("heading", { name: "Booking confirmed" }),
      ).toBeVisible();
    },
  );
});
test("Find a dealer - Request a callback", async ({ page }) => {
  await allure.epic("Dealer");
  await allure.feature("Request a callback");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to find a dealer and request a callback",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Enter postcode", async () => {
    await page
      .getByRole("searchbox", { name: "County or town" })
      .fill("D01 F5P2");
  });
  await allure.step("Click Search", async () => {
    await page.waitForTimeout(1000);
    await page.getByRole("button", { name: "Search for dealers" }).click();
  });
  await allure.step("Click Request A Callback", async () => {
    await page.getByRole('link', { name: 'Request a Call Back' }).click();
  });
  await allure.step("Select Personal", async () => {
    await page.getByRole("radio", { name: "Customer type Personal" }).check();
  });

  //Callback details
  const motabilityDetailsForm = new MotabilityDetailsFormROI(page);
  await motabilityDetailsForm.fillMotabilityDetailsROI();

  await allure.step("Accept Email opt in", async () => {
    await page.getByRole("checkbox", { name: "Email" }).check();
  });
  await allure.step("Click Review details", async () => {
    await page.getByRole("button", { name: "Review details", exact: true }).first().click();
  });
  await allure.step(
    "Verify Review your details heading is displayed",
    async () => {
      await expect(
        page.getByRole("heading", { name: "Review your details" }),
      ).toBeVisible();
    },
  );
});
test("Find a dealer - Request a test drive", async ({ page }) => { //captcha
  await allure.epic("Test Drive");
  await allure.feature("Requesting test drive");
  await allure.severity(Severity.CRITICAL);
  await allure.description(
    "User is able to find a dealer and request a test drive",
  );
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Enter postcode", async () => {
    await page
      .getByRole("searchbox", { name: "County or town" })
      .fill("D01 F5P2");
  });
  await allure.step("Click Search", async () => {
    await page.getByRole("button", { name: "Search for dealers" }).click();
  });
  await allure.step("Click Request A Test Drive", async () => {
    await page
      .locator("#main-content")
      .getByRole("link", { name: "Request A Test Drive" })
      .click();
  });
  await allure.step("Select Business type", async () => {
    await page.getByRole("radio", { name: "Customer type Business" }).check();
  });
  await allure.step("Select model", async () => {
    await page
      .locator(
        "label:nth-child(4) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
      )
      .click();
  });
  await allure.step("Click Review your booking", async () => {
    await page.getByRole("button", { name: "Review your booking" }).first().click();
  });
  
  //Business details
  const businessDetailsForm = new BusinessDetailsFormROI(page);
  await businessDetailsForm.fillBusinessDetailsROI();

  await allure.step("Accept Email opt in", async () => {
    await page.getByRole("checkbox", { name: "Email" }).check();
  });
  await allure.step("Click Review booking", async () => {
    await page.getByRole("button", { name: "Review booking" }).first().click();
  });
  await allure.step("Click Review booking again", async () => {
    await page.getByRole("button", { name: "Review booking" }).first().click();
  });
});
test("Business Enquiry - 24 cars", async ({ page }) => { // postcode instead of eircode
  await allure.epic("Business Enquiry");
  await allure.feature("Sending business enquiry for 24 cars");
  await allure.severity(Severity.CRITICAL);
  await allure.description("User is able to send a business enquiry for 24 cars");
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/business-enquiry-form/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select dealer option", async () => {
  await page.getByRole("radio", { name: "Up to 24 cars Your nearest" }).check();
});
await allure.step("Click Choose a Dealer", async () => {
  await page.getByRole("button", { name: "Choose a Dealer" }).click();
});
await allure.step("Enter postcode or location", async () => {
  await page.getByRole("searchbox", { name: "County or town" }).fill("D01 F5P2");
});
await allure.step("Click search", async () => {
  await page.getByRole("button", { name: "Search postcode or location" }).click();
});
await allure.step("Click Your details", async () => {
  await page.getByRole("button", { name: "Your details" }).nth(1).click();
});

//Business details
const businessDetailsForm = new BusinessDetailsFormROI(page);
await businessDetailsForm.fillBusinessDetailsROI();

await allure.step("Accept Email opt in", async () => {
  await page.getByRole("checkbox", { name: "Email" }).check();
});
await allure.step("Click Review your enquiry", async () => {
  await page.getByRole("button", { name: "Review your enquiry" }).click();
});
await allure.step("Click Send enquiry", async () => {
  await page.getByRole("button", { name: "Send enquiry" }).click();
});
await allure.step("Verify Thank you message is displayed", async () => {
  await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
});
});

test("Business Enquiry - 25+ cars", async ({ page }) => { // postcode instead of eircode
  await allure.epic("Business Enquiry");
  await allure.feature("Sending business enquiry for 25+ cars");
  await allure.severity(Severity.CRITICAL);
  await allure.description("User is able to send a business enquiry for 25+ cars");
  await allure.owner("QA Team");
  await allure.tag("smoke");
  await page.goto(
    "https://staging-cars-ireland.test-suzuki.co.uk/business-enquiry-form/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  );
  await acceptCookiesIfPresent(page);

  await allure.step("Select dealer option", async () => {
  await page.getByRole('radio', { name: '25+ cars The Suzuki buiness' }).check();
});
await allure.step("Click Choose a Dealer", async () => {
  await page.getByRole("button", { name: "Choose a Dealer" }).click();
});
// await allure.step("Enter postcode or location", async () => {
//   await page.getByRole("searchbox", { name: "Postcode or location" }).fill("MK4 4AE");
// });
// await allure.step("Click search", async () => {
//   await page.getByRole("button", { name: "Search postcode or location" }).click();
// });
// await allure.step("Click Your details", async () => {
//   await page.getByRole("button", { name: "Your details" }).nth(1).click();
// });

//Business details
const businessDetailsForm = new BusinessDetailsFormROI(page);
await businessDetailsForm.fillBusinessDetailsROI();

await allure.step("Accept Email opt in", async () => {
  await page.getByRole("checkbox", { name: "Email" }).check();
});
await allure.step("Click Review your enquiry", async () => {
  await page.getByRole("button", { name: "Review your enquiry" }).click();
});
await allure.step("Click Send enquiry", async () => {
  await page.getByRole("button", { name: "Send enquiry" }).click();
});
await allure.step("Verify Thank you message is displayed", async () => {
  await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
});
});