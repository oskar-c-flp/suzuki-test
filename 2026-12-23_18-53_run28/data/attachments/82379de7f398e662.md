# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Find a dealer - Request a test drive
- Location: tests\4W.spec.ts:520:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Review booking' }).first()

```

# Test source

```ts
  474 |   await allure.description(
  475 |     "User is able to find a dealer and request a callback",
  476 |   );
  477 |   await allure.owner("QA Team");
  478 |   await allure.tag("smoke");
  479 |   await page.goto(
  480 |     "https://staging-cars.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  481 |   );
  482 |   await acceptCookiesIfPresent(page);
  483 | 
  484 |   await allure.step("Enter postcode", async () => {
  485 |     await page
  486 |       .getByRole("searchbox", { name: "Postcode or location" })
  487 |       .fill("mk4 4ae");
  488 |   });
  489 |   await allure.step("Click Search", async () => {
  490 |     await page.getByRole('button', { name: 'Search for dealers' }).click();
  491 |   });
  492 |   await allure.step("Click Request A Callback", async () => {
  493 |     await page.getByRole('link', { name: 'Request A Callback', exact: true }).click();
  494 |   });
  495 |   await allure.step("Select Personal", async () => {
  496 |     await page.waitForTimeout(300);
  497 |     await page.getByRole('radio', { name: 'Customer type Personal' }).check();
  498 |   });
  499 | 
  500 |   //Motability details
  501 |   const motabilityDetailsForm = new MotabilityDetailsForm(page);
  502 |   await motabilityDetailsForm.fillMotabilityDetails();
  503 | 
  504 |   await allure.step("Accept Email opt in", async () => {
  505 |     await page.getByRole("checkbox", { name: "Email" }).check();
  506 |   });
  507 |   await allure.step("Click Review details", async () => {
  508 |     await page.getByRole("button", { name: "Review details" }).first().click();
  509 |   });
  510 |   await allure.step(
  511 |     "Verify Review your details heading is displayed",
  512 |     async () => {
  513 |       await expect(
  514 |         page.getByRole("heading", { name: "Review your details" }),
  515 |       ).toBeVisible();
  516 |     },
  517 |   );
  518 | });
  519 | 
  520 | test("Find a dealer - Request a test drive", async ({ page }) => { // captcha tez
  521 |   await allure.epic("Test Drive");
  522 |   await allure.feature("Requesting test drive");
  523 |   await allure.severity(Severity.CRITICAL);
  524 |   await allure.description(
  525 |     "User is able to find a dealer and request a test drive",
  526 |   );
  527 |   await allure.owner("QA Team");
  528 |   await allure.tag("smoke");
  529 |   await page.goto(
  530 |     "https://staging-cars.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  531 |   );
  532 |   await acceptCookiesIfPresent(page);
  533 | 
  534 |   await allure.step("Enter postcode", async () => {
  535 |     await page
  536 |       .getByRole("searchbox", { name: "Postcode or location" })
  537 |       .fill("mk4 4ae");
  538 |   });
  539 |   await allure.step("Click Search", async () => {
  540 |     await page.getByRole("button", { name: "Search for dealers" }).click();
  541 |   });
  542 |   await allure.step("Click Request A Test Drive", async () => {
  543 |     await page
  544 |       .locator("#main-content")
  545 |       .getByRole("link", { name: "Request A Test Drive" })
  546 |       .click();
  547 |   });
  548 |   await allure.step("Select Business type", async () => {
  549 |     await page.waitForTimeout(300);
  550 |     await page.getByRole("radio", { name: "Customer type Business" }).check();
  551 |   });
  552 |   await allure.step("Select model", async () => {
  553 |     await page
  554 |       .locator(
  555 |         "label:nth-child(4) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
  556 |       )
  557 |       .click();
  558 |   });
  559 |   await allure.step("Click Review your booking", async () => {
  560 |     await page.getByRole("button", { name: "Review your booking" }).click();
  561 |   });
  562 |   
  563 |   //Business details
  564 |   const businessDetailsForm = new BusinessDetailsForm(page);
  565 |   await businessDetailsForm.fillBusinessDetails();
  566 | 
  567 |   await allure.step("Accept Email opt in", async () => {
  568 |     await page.getByRole("checkbox", { name: "Email" }).check();
  569 |   });
  570 |   await allure.step("Click Review booking", async () => {
  571 |     await page.getByRole("button", { name: "Review booking" }).first().click();
  572 |   });
  573 |   await allure.step("Click Review booking again", async () => {
> 574 |     await page.getByRole("button", { name: "Review booking" }).first().click();
      |                                                                        ^ Error: locator.click: Target page, context or browser has been closed
  575 |   });
  576 | });
  577 | 
  578 | test("Finance - Vitara", async ({ page }) => {
  579 |   await allure.epic("Finance");
  580 |   await allure.feature("Calculating financing options");
  581 |   await allure.severity(Severity.CRITICAL);
  582 |   await allure.description("User is able to calculate financing - Vitara");
  583 |   await allure.owner("QA Team");
  584 |   await allure.tag("smoke");
  585 |   await page.goto(
  586 |     "https://staging-cars.test-suzuki.co.uk/offers-finance/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  587 |   );
  588 |   await acceptCookiesIfPresent(page);
  589 | 
  590 |   await allure.step("Click Explore Vitara offers", async () => {
  591 |     await page.getByRole('link', { name: 'Explore Vitara offers' }).click();
  592 |   });
  593 |   
  594 |   await allure.step("Click Finance Calculator", async () => {
  595 |     await expect(page).toHaveURL(/vitara-offers-and-finance\//);
  596 |     await page.getByLabel('Main banner').getByRole('link', { name: 'Finance Calculator' }).click();
  597 |   });
  598 |   await allure.step("Select customer type Personal", async () => {
  599 |     await expect(page).toHaveURL(new RegExp("model=Vitara&grade=Motion%20Mild%20Hybrid"));
  600 |     await expect(async () => {
  601 |       await page.locator("label").filter({ hasText: "Personal" }).click();
  602 |       await expect(page.getByRole("radio", { name: /Personal/ })).toBeChecked();
  603 | }).toPass();
  604 |   });
  605 |   await allure.step("Set deposit percentage slider", async () => {
  606 |     await page.getByRole('slider', { name: 'A larger deposit could reduce' }).fill('30');
  607 |   });
  608 |   await allure.step("Set annual mileage slider", async () => {
  609 |     const mileage_slider = page.getByRole("slider", { name: "What’s your annual mileage?" });
  610 |     await mileage_slider.scrollIntoViewIfNeeded();
  611 |     await mileage_slider.fill("14000");
  612 |   });
  613 |   await allure.step("Fill Deposit amount", async () => {
  614 |     await page.getByRole("textbox", { name: "Deposit" }).fill("4000");
  615 |   });
  616 |   await allure.step("Click Calculate financing", async () => {
  617 |     await page.getByRole("button", { name: "Calculate financing" }).click();
  618 |   });
  619 |   await allure.step("Click Send to dealer", async () => {
  620 |     await page.getByRole("button", { name: "Send to dealer" }).click();
  621 |   });
  622 |   await allure.step("Enter postcode or location", async () => {
  623 |     await page
  624 |       .getByRole("searchbox", { name: "Postcode or location" })
  625 |       .fill("mk4 4ae");
  626 |   });
  627 |   await allure.step("Click search", async () => {
  628 |     await page
  629 |       .getByRole("button", { name: "Search postcode or location" })
  630 |       .click();
  631 |   });
  632 |   await allure.step("Click Your details", async () => {
  633 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  634 |   });
  635 | 
  636 |   //Personal details
  637 |   const personalDetailsForm = new PersonalDetailsForm(page);
  638 |   await personalDetailsForm.fillPersonalDetails();
  639 | 
  640 |   await allure.step("Fill Phone number", async () => {
  641 |     await page
  642 |       .getByRole("textbox", { name: "Phone (required)" })
  643 |       .fill("022636565");
  644 |   });
  645 |   await allure.step("Click Review details", async () => {
  646 |     await page.getByRole("button", { name: "Review details" }).first().click();
  647 |   });
  648 |   await allure.step("Verify Thank you message is displayed", async () => {
  649 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  650 |   });
  651 | });
  652 | 
  653 | test("Finance - e Vitara", async ({ page }) => { //captcha
  654 |   await allure.epic("Finance");
  655 |   await allure.feature("Calculating financing options");
  656 |   await allure.severity(Severity.CRITICAL);
  657 |   await allure.description("User is able to calculate financing - e Vitara");
  658 |   await allure.owner("QA Team");
  659 |   await allure.tag("smoke");
  660 |   await page.goto(
  661 |     "https://staging-cars.test-suzuki.co.uk/offers-finance/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  662 |   );
  663 |   await acceptCookiesIfPresent(page);
  664 | 
  665 |   await allure.step("Click Explore e Vitara offers", async () => {
  666 |     await page.getByRole('link', { name: 'Explore e Vitara offers' }).click();
  667 |   });
  668 |   
  669 |   await allure.step("Click Finance Calculator", async () => {
  670 |     await expect(page).toHaveURL(/vitara-offers-and-finance\//);
  671 |     await page.getByLabel('Main banner').getByRole('link', { name: 'Finance Calculator' }).click();
  672 |   });
  673 |   await allure.step("Select customer type Business", async () => {
  674 |     await expect(page).toHaveURL(/grade=MOTION/);
```