import { Page } from "@playwright/test";
import * as allure from "allure-js-commons";

export async function acceptCookiesIfPresent(page: Page): Promise<void> {
  await page.waitForFunction(
    () => typeof (window as any).OneTrust?.AllowAll === "function",
    { timeout: 10000 },
  );

  await allure.step("Accept all cookies", async () => {
    await page.evaluate(() => {
      (window as any).OneTrust.AllowAll();
    });
  });
}
export class ContactForm {
  constructor(private page: Page) {}

  async fillContactDetails() {
    await allure.step("Select title", async () => {
      await this.page.getByText("Please select").click();
      await this.page.getByText("Mr", { exact: true }).click();
    });
    await allure.step("Fill First name and Last name fields", async () => {
      await this.page.locator("#firstName").fill("Test");
      await this.page.locator("#surname").fill("Data");
    });
    await allure.step("Fill Phone Number field", async () => {
      await this.page.locator("#phoneNumber").fill("022212134");
    });
    await allure.step("Fill E-mail field", async () => {
      await this.page.locator("#emailAddress").click();
      await this.page.locator("#emailAddress").fill("test@gmail.com");
    });
  }
}
export class PersonalDetailsForm {
  constructor(private page: Page) {}

  async fillPersonalDetails() {
    await allure.step("Select title", async () => {
      await this.page.getByRole("combobox", { name: "Select Title" }).click();
      await this.page.getByRole("option", { name: "Mr", exact: true }).click();
    });
    await allure.step("Fill First name and last name", async () => {
      await this.page
        .getByRole("textbox", { name: "First Name (required)" })
        .fill("Test");
      await this.page
        .getByRole("textbox", { name: "Last Name (required)" })
        .fill("Data");
    });
    await allure.step("Fill Email", async () => {
      await this.page
        .getByRole("textbox", { name: "Email (required)" })
        .fill("hello@suzuki.co.uk");
    });
  }
}
export class MotabilityDetailsForm {
  constructor(private page: Page) {}

  async fillMotabilityDetails() {
    await allure.step("Select title", async () => {
      await this.page.getByRole("combobox", { name: "Select Title" }).click();
      await this.page.getByRole("option", { name: "Mr", exact: true }).click();
    });
    await allure.step("Fill First name and Last name fields", async () => {
      await this.page
        .getByRole("textbox", { name: "First name (required)" })
        .fill("Test");
      await this.page
        .getByRole("textbox", { name: "Last name (required)" })
        .fill("Data");
    });
    await allure.step("Fill Postcode", async () => {
      await this.page
        .getByRole("textbox", { name: "Postcode (required)" })
        .fill("SW1W 0NY");
    });
    await allure.step("Fill Building number / name", async () => {
      await this.page
        .getByRole("textbox", { name: "Building number / name (" })
        .fill("7E");
    });
    await allure.step("Fill Email", async () => {
      await this.page
        .getByRole("textbox", { name: "Email (required)" })
        .fill("test@gmail.com");
    });
    await allure.step("Fill Phone number", async () => {
      await this.page
        .getByRole("textbox", { name: "Phone Number (required)" })
        .fill("022845456");
    });
  }
}
export class CallbackDetailsFormROI {
  constructor(private page: Page) {}

  async fillCallbackDetailsROI() {
    await allure.step("Select title", async () => {
      await this.page.getByRole("combobox", { name: "Select Title" }).click();
      await this.page.getByRole("option", { name: "Mr", exact: true }).click();
    });
    await allure.step("Fill First name and Last name fields", async () => {
      await this.page
        .getByRole("textbox", { name: "First name (required)" })
        .fill("Test");
      await this.page
        .getByRole("textbox", { name: "Last name (required)" })
        .fill("Data");
    });
    await allure.step("Fill Postcode", async () => {
      await this.page
        .getByRole("textbox", { name: "Eircode (required)" })
        .fill("SW1W 0NY");
    });
    await allure.step("Fill Building number / name", async () => {
      await this.page
        .getByRole("textbox", { name: "Building number / name (" })
        .fill("7E");
    });
    await allure.step("Fill Email", async () => {
      await this.page
        .getByRole("textbox", { name: "Email (required)" })
        .fill("test@gmail.com");
    });
    await allure.step("Fill Phone number", async () => {
      await this.page
        .getByRole("textbox", { name: "Phone Number (required)" })
        .fill("022845456");
    });
  }
}
export class BusinessDetailsForm {
  constructor(private page: Page) {}

  async fillBusinessDetails() {
    await allure.step("Select title", async () => {
      await this.page.getByRole("combobox", { name: "Select Title" }).click();
      await this.page.getByRole("option", { name: "Mr", exact: true }).click();
    });
    await allure.step("Fill First name and Last name fields", async () => {
      await this.page
        .getByRole("textbox", { name: "First Name (required)" })
        .fill("Test");
      await this.page
        .getByRole("textbox", { name: "Last Name (required)" })
        .fill("Data");
    });
    await allure.step("Fill Job title", async () => {
      await this.page
        .getByRole("textbox", { name: "Job Title (required)" })
        .fill("Test");
    });
    await allure.step("Fill Business email", async () => {
      await this.page
        .getByRole("textbox", { name: "Business email (required)" })
        .fill("hello@suzuki.co.uk");
    });
    await allure.step("Fill Business phone", async () => {
      await this.page
        .getByRole("textbox", { name: "Business Phone (required)" })
        .fill("022634646");
    });
    await allure.step("Fill Business name", async () => {
      await this.page
        .getByRole("textbox", { name: "Business name (required)" })
        .fill("Test");
    });
    await allure.step("Fill Business postcode", async () => {
      await this.page
        .getByRole("textbox", { name: "Business Postcode (required)" })
        .fill("MK4 4AE");
    });
    // await allure.step("Fill Business postcode", async () => {
    //   await this.page.getByRole('textbox', { name: 'Business postcode *' }).fill("MK4 4AE");
    // });
    await allure.step("Fill Building number / name", async () => {
      await this.page
        .getByRole("textbox", { name: "Building number / name (" })
        .fill("7e");
    });
    await allure.step("Fill Street name", async () => {
      await this.page
        .getByRole("textbox", { name: "Street name (required)" })
        .fill("Street");
    });
    await allure.step("Fill Town", async () => {
      await this.page
        .getByRole("textbox", { name: "Town (required)" })
        .fill("Town");
    });
    await allure.step("Fill County", async () => {
      await this.page
        .getByRole("textbox", { name: "County (required)" })
        .fill("County");
    });
  }
}
export class MotabilityDetailsFormROI {
  constructor(private page: Page) {}

  async fillMotabilityDetailsROI() {
    await allure.step("Select title", async () => {
      await this.page.getByRole("combobox", { name: "Select Title" }).click();
      await this.page.getByRole("option", { name: "Mr", exact: true }).click();
    });
    await allure.step("Fill First name and Last name fields", async () => {
      await this.page
        .getByRole("textbox", { name: "First name (required)" })
        .fill("Test");
      await this.page
        .getByRole("textbox", { name: "Last name (required)" })
        .fill("Data");
    });
    await allure.step("Fill Postcode", async () => {
      await this.page
        .getByRole("textbox", { name: "Eircode (required)" })
        .fill("D02 Y006");
    });
    await allure.step("Fill Building number / name", async () => {
      await this.page
        .getByRole("textbox", { name: "Building number / name (" })
        .fill("7E");
    });
    await allure.step("Fill Email", async () => {
      await this.page
        .getByRole("textbox", { name: "Email (required)" })
        .fill("test@gmail.com");
    });
    await allure.step("Fill Phone number", async () => {
      await this.page
        .getByRole("textbox", { name: "Phone Number (required)" })
        .fill("022845456");
    });
  }
}
export class BusinessDetailsFormROI {
  constructor(private page: Page) {}

  async fillBusinessDetailsROI() {
    await allure.step("Select title", async () => {
      await this.page.getByRole("combobox", { name: "Select Title" }).click();
      await this.page.getByRole("option", { name: "Mr", exact: true }).click();
    });
    await allure.step("Fill First name and Last name fields", async () => {
      await this.page
        .getByRole("textbox", { name: "First Name (required)" })
        .fill("Test");
      await this.page
        .getByRole("textbox", { name: "Last Name (required)" })
        .fill("Data");
    });
    await allure.step("Fill Job title", async () => {
      await this.page
        .getByRole("textbox", { name: "Job Title (required)" })
        .fill("Test");
    });
    await allure.step("Fill Business email", async () => {
      await this.page
        .getByRole("textbox", { name: "Business email (required)" })
        .fill("hello@suzuki.co.uk");
    });
    await allure.step("Fill Business phone", async () => {
      await this.page
        .getByRole("textbox", { name: "Business Phone (required)" })
        .fill("022634646");
    });
    await allure.step("Fill Business name", async () => {
      await this.page
        .getByRole("textbox", { name: "Business name (required)" })
        .fill("Test");
    });
    // await allure.step("Fill Business postcode", async () => {
    //   await this.page.getByRole("textbox", { name: "Business Postcode (required)" }).fill("MK4 4AE");
    // });
    await allure.step("Fill Business postcode", async () => {
      await this.page
        .getByRole("textbox", { name: "Business Eircode (required)" })
        .fill("D02 Y006");
    });
    await allure.step("Fill Building number / name", async () => {
      await this.page
        .getByRole("textbox", { name: "Building number / name (" })
        .fill("7e");
    });
    await allure.step("Fill Street name", async () => {
      await this.page
        .getByRole("textbox", { name: "Street name (required)" })
        .fill("Street");
    });
    await allure.step("Fill Town", async () => {
      await this.page
        .getByRole("textbox", { name: "Town (required)" })
        .fill("Town");
    });
    await allure.step("Fill County", async () => {
      await this.page
        .getByRole("textbox", { name: "County (required)" })
        .fill("County");
    });
  }
}
export class ContactFormMarine {
  constructor(private page: Page) {}

  async fillContactDetailsMarine() {
    await allure.step("Select title", async () => {
      await this.page.getByText("Please select").click();
      await this.page.getByText("Mr", { exact: true }).click();
    });
    await allure.step("Fill First name and Last name fields", async () => {
      await this.page.locator("#firstName").fill("Test");
      await this.page.locator("#surname").fill("Data");
    });
    await allure.step("Fill E-mail field", async () => {
      await this.page.locator("#emailAddress").click();
      await this.page.locator("#emailAddress").fill("test@gmail.com");
    });
  }
}
export class ContactFormMarineROI {
  constructor(private page: Page) {}

  async fillContactDetailsMarineROI() {
    await allure.step("Select title", async () => {
      await this.page.getByText("Please select").click();
      await this.page.getByText("Mr", { exact: true }).click();
    });
    await allure.step("Fill First name and Last name fields", async () => {
      await this.page.getByRole("textbox").first().fill("Test");
      await this.page.getByRole("textbox").nth(1).fill("Data");
    });
    await allure.step("Fill Email", async () => {
      await this.page.getByRole("textbox").nth(2).fill("test@gmail.com");
    });
  }
}
export class ContactFormATV {
  constructor(private page: Page) {}

  async fillContactDetailsATV() {
    await allure.step("Select title", async () => {
      await this.page.getByText("Please select").click();
      await this.page.getByText("Mr", { exact: true }).click();
    });
    await allure.step("Fill First name and Last name fields", async () => {
      await this.page.getByRole("textbox").first().fill("Test");
      await this.page.getByRole("textbox").nth(1).fill("Data");
    });
    await allure.step("Fill Phone field", async () => {
      await this.page.getByRole("textbox").nth(2).fill("022634646");
    });
    await allure.step("Fill Email field", async () => {
      await this.page
        .getByRole("textbox", { name: "Email" })
        .fill("hello@suzuki.co.uk");
    });
  }
}
export async function selectTomorrow(page: Page) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const targetMonth = tomorrow.toLocaleString('en-US', { month: 'long' });
    const targetYear = tomorrow.getFullYear();
    const targetDay = tomorrow.getDate().toString();

    const monthYear = page.locator('.react-datepicker__current-month');

    while (true) {
        const displayedMonthYear = await monthYear.textContent();

        if (displayedMonthYear?.includes(targetMonth) &&
            displayedMonthYear?.includes(targetYear.toString())) {
            break;
        }

        await page.locator('.react-datepicker__navigation--next').click();
    }

    const targetDate = page.locator(
        '.react-datepicker__day:not(.react-datepicker__day--outside-month)'
    ).filter({
        hasText: new RegExp(`^${targetDay}$`)
    });

    await targetDate.click();
}