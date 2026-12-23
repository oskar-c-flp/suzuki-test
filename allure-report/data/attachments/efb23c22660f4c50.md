# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 2W.spec.ts >> Find a Dealer - Send an Enquiry
- Location: tests\2W.spec.ts:321:5

# Error details

```
Error: page.goto: net::ERR_CONNECTION_CLOSED at https://staging-bikes.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy
Call log:
  - navigating to "https://staging-bikes.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy", waiting until "load"

```

# Test source

```ts
  228 |     ).toBeVisible();
  229 |   });
  230 | });
  231 | 
  232 | test("Book a test ride - SV-7GX", async ({ page }) => {
  233 |   await allure.epic("Test Rides");
  234 |   await allure.feature("Booking - SV-7GX");
  235 |   await allure.severity(Severity.CRITICAL);
  236 |   await allure.description(
  237 |     "User is able to succesfully book a test ride - SV-7GX",
  238 |   );
  239 |   await allure.owner("QA Team");
  240 |   await allure.tag("smoke");
  241 |   await page.goto(
  242 |     "https://staging-bikes.test-suzuki.co.uk/book-a-test-ride/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  243 |   );
  244 | 
  245 |   await acceptCookiesIfPresent(page);
  246 |   await allure.step("Choose model - SV-7GX", async () => {
  247 |     await page
  248 |       .getByRole("button", { name: "TEST RIDE ME arrow" })
  249 |       .nth(5)
  250 |       .click();
  251 |   });
  252 |   await allure.step("Provide postcode", async () => {
  253 |     await page
  254 |       .getByRole("textbox", { name: "Postcode or town" })
  255 |       .fill("SW1W 0NY");
  256 |     await page.getByRole("button", { name: "magnify glass" }).click();
  257 |   });
  258 |   await allure.step("Click Next button", async () => {
  259 |     await page.getByRole("button", { name: "Next arrow" }).click();
  260 |   });
  261 |   await allure.step("Fill Contact Details", async () => {
  262 |     const contactForm = new ContactForm(page);
  263 |     await contactForm.fillContactDetails();
  264 |   });
  265 |   await allure.step("Send a request", async () => {
  266 |     await page.getByRole("button", { name: "SEND REQUEST arrow" }).click();
  267 |   });
  268 | 
  269 |   await allure.step("Assert test", async () => {
  270 |     await expect(
  271 |       page.getByRole("heading", { name: "Thank you!" }),
  272 |     ).toBeVisible();
  273 |   });
  274 | });
  275 | 
  276 | test("Book a test ride - DR-Z4S", async ({ page }) => {
  277 |   await allure.epic("Test Rides");
  278 |   await allure.feature("Booking - DR-Z4S");
  279 |   await allure.severity(Severity.CRITICAL);
  280 |   await allure.description(
  281 |     "User is able to succesfully book a test ride - DR-Z4S",
  282 |   );
  283 |   await allure.owner("QA Team");
  284 |   await allure.tag("smoke");
  285 |   await page.goto(
  286 |     "https://staging-bikes.test-suzuki.co.uk/book-a-test-ride/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  287 |   );
  288 | 
  289 |   await acceptCookiesIfPresent(page);
  290 |   await allure.step("Choose model - DR-Z4S", async () => {
  291 |     await page
  292 |       .locator(
  293 |         "div:nth-child(19) > .styles_bike_card_info__DrytD > .styles_bike_card_link__5Qd8B > .styles_white_btn___Mgd5",
  294 |       )
  295 |       .click();
  296 |   });
  297 |   await allure.step("Provide postcode", async () => {
  298 |     await page
  299 |       .getByRole("textbox", { name: "Postcode or town" })
  300 |       .fill("SW1W 0NY");
  301 |     await page.getByRole("button", { name: "magnify glass" }).click();
  302 |   });
  303 |   await allure.step("Click Next button", async () => {
  304 |     await page.getByRole("button", { name: "Next arrow" }).click();
  305 |   });
  306 |   await allure.step("Fill Contact Details", async () => {
  307 |     const contactForm = new ContactForm(page);
  308 |     await contactForm.fillContactDetails();
  309 |   });
  310 |   await allure.step("Send a request", async () => {
  311 |     await page.getByRole("button", { name: "SEND REQUEST arrow" }).click();
  312 |   });
  313 | 
  314 |   await allure.step("Assert test", async () => {
  315 |     await expect(
  316 |       page.getByRole("heading", { name: "Thank you!" }),
  317 |     ).toBeVisible();
  318 |   });
  319 | });
  320 | 
  321 | test("Find a Dealer - Send an Enquiry", async ({ page }) => {
  322 |   await allure.epic("Find A dealer");
  323 |   await allure.feature("Enquiry Send");
  324 |   await allure.severity(Severity.CRITICAL);
  325 |   await allure.description("User is able to send an enquiry to a dealer");
  326 |   await allure.owner("QA Team");
  327 |   await allure.tag("smoke");
> 328 |   await page.goto(
      |              ^ Error: page.goto: net::ERR_CONNECTION_CLOSED at https://staging-bikes.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy
  329 |     "https://staging-bikes.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  330 |   );
  331 | 
  332 |   await acceptCookiesIfPresent(page);
  333 |   await allure.step("Enter location in search box", async () => {
  334 |     await page
  335 |       .getByRole("searchbox", { name: "Postcode or location" })
  336 |       .fill("London");
  337 |   });
  338 |   await allure.step("Click Search for dealers", async () => {
  339 |     await page.getByRole('button', { name: 'Search for dealers' }).click();
  340 |   });
  341 |   await allure.step("Open dealer page", async () => {
  342 |     await page.getByRole('link', { name: 'View Dealer Page' }).click();
  343 |   });
  344 |   await allure.step("Click Send an Enquiry", async () => {
  345 |     await page.getByRole('link', { name: 'tag-icon Send an Enquiry' }).click();
  346 |   });
  347 |   await allure.step("Fill Contact Details", async () => {
  348 |     const contactForm = new ContactForm(page);
  349 |     await contactForm.fillContactDetails();
  350 |   });
  351 |   await allure.step("Fill in enquiry message", async () => {
  352 |     await page.getByRole("textbox", { name: "Enquiry" }).fill("test enquiry");
  353 |   });
  354 |   await allure.step("Email opt in", async () => {
  355 |     await page.getByRole("checkbox").nth(1).check();
  356 |   });
  357 |   await allure.step("Submit the enquiry form", async () => {
  358 |     await page.getByRole("button", { name: "Submit" }).click();
  359 |   });
  360 | 
  361 |   await allure.step("Verify Thank You message is displayed", async () => {
  362 |     await expect(
  363 |       page.getByRole("heading", { name: "Thank You!" }),
  364 |     ).toBeVisible();
  365 |   });
  366 | });
  367 | 
  368 | test("Config - SV-7GX", async ({ page }) => {
  369 |   await allure.epic("Config");
  370 |   await allure.feature("Bike configuration");
  371 |   await allure.severity(Severity.CRITICAL);
  372 |   await allure.description(
  373 |     "User is able to configure a bike send an enquiry to a dealer",
  374 |   );
  375 |   await allure.owner("QA Team");
  376 |   await allure.tag("smoke");
  377 |   await page.goto(
  378 |     "https://staging-bikes.test-suzuki.co.uk/bikes/sport/sv-7gx/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  379 |   );
  380 | 
  381 |   await acceptCookiesIfPresent(page);
  382 |   await allure.step("Open Colours & Accessories", async () => {
  383 |     await page.getByRole("link", { name: "Colours & Accessories" }).click();
  384 |   });
  385 |   await allure.step("Select Touring Screen (Clear)", async () => {
  386 |     await page
  387 |       .locator('iframe[title="Configurator Form"]')
  388 |       .contentFrame()
  389 |       .getByRole("button", { name: "Touring Screen (Clear)" })
  390 |       .click();
  391 |   });
  392 |   await allure.step("Select Grip Heater", async () => {
  393 |     await page
  394 |       .locator('iframe[title="Configurator Form"]')
  395 |       .contentFrame()
  396 |       .getByRole("button", { name: "Grip Heater Grip Heater" })
  397 |       .click();
  398 |   });
  399 |   await allure.step("Select Frame Slider", async () => {
  400 |     await page
  401 |       .locator('iframe[title="Configurator Form"]')
  402 |       .contentFrame()
  403 |       .getByRole("button", { name: "Frame Slider Frame Slider" })
  404 |       .click();
  405 |   });
  406 |   await allure.step("Click Send to dealer", async () => {
  407 |     await page.getByRole("button", { name: "Send to dealer" }).click();
  408 |   });
  409 |   await allure.step("Enter postcode", async () => {
  410 |     await page
  411 |       .getByRole("textbox", { name: "Postcode or town" })
  412 |       .fill("sw1w 0ny");
  413 |   });
  414 |   await allure.step("Click search", async () => {
  415 |     await page.getByRole("button", { name: "magnify glass" }).click();
  416 |   });
  417 |   await allure.step("Click Next", async () => {
  418 |     await page.getByRole("button", { name: "Next arrow" }).click();
  419 |   });
  420 |   await allure.step("Fill Contact Details", async () => {
  421 |     const contactForm = new ContactForm(page);
  422 |     await contactForm.fillContactDetails();
  423 |   });
  424 |   await allure.step("Email opt in", async () => {
  425 |     await page.getByRole("checkbox").nth(1).check();
  426 |   });
  427 |   await allure.step("Send request", async () => {
  428 |     await page.getByRole("button", { name: "Send request arrow" }).click();
```