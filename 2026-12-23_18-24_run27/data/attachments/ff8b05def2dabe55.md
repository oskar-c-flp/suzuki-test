# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Finance - e Vitara
- Location: tests/4W.spec.ts:653:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Thank you!' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Thank you!' })

```

```yaml
- alert
- status
- link "Skip to main content":
  - /url: "#main-content"
- banner:
  - button "Close notification banner"
  - navigation "Quick links":
    - list:
      - listitem:
        - link "Find us":
          - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GaW5kJTIwdXM
      - listitem:
        - link "Book a Test Drive":
          - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Cb29rJTIwYSUyMFRlc3QlMjBEcml2ZQ
      - listitem:
        - link "Book a Service":
          - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Cb29rJTIwYSUyMFNlcnZpY2U
      - listitem:
        - link "Request a callback":
          - /url: https://staging-cars.test-suzuki.co.uk/request-a-call-back/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMENhbGxiYWNr
          - text: Request a Callback
      - listitem:
        - link "Request a brochure":
          - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMGJyb2NodXJl
      - listitem:
        - link "Finance Calculator":
          - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GaW5hbmNlJTIwQ2FsY3VsYXRvcg
  - link "Suzuki homepage":
    - /url: /
  - navigation "Main navigation":
    - list:
      - link "NEW CARS, 1 of 7":
        - /url: "#"
        - text: NEW CARS
      - link "USED CARS, 2 of 7":
        - /url: "#"
        - text: USED CARS
      - link "MOTABILITY, 3 of 7":
        - /url: "#"
        - text: MOTABILITY
      - link "BUSINESS, 4 of 7":
        - /url: "#"
        - text: BUSINESS
      - link "OFFERS & FINANCE, 5 of 7":
        - /url: "#"
        - text: OFFERS & FINANCE
      - link "NEWS":
        - /url: https://staging-cars.test-suzuki.co.uk/news-events/
      - link "OWNERS, 7 of 7":
        - /url: "#"
        - text: OWNERS
    - status
    - button "Search Suzuki website. Focus moves to search field when activated."
- main:
  - img "car"
  - text: Your new e VITARA MOTION
  - button "Back"
  - heading "Send to dealer" [level=1]
  - paragraph: Step 3 of 3
  - heading "review your Enquiry" [level=1]
  - paragraph: Please check the information you have provided before confirming your booking.
  - term: Dealer
  - definition: Brayley Milton Keynes, 27 Barnsdale Drive, Westcroft, Milton Keynes, Buckinghamshire, MK4 4DD
  - button "Edit dealer section"
  - term: Your details
  - definition: Test Data
  - definition: MK4 4AE
  - definition: hello@suzuki.co.uk
  - definition: "022634646"
  - button "Edit your details section"
  - term: Business details
  - definition: Test
  - definition: Street, Town, MK4 4AE
  - button "Edit business details section"
  - iframe
  - paragraph: Recaptcha is required
  - button "Send enquiry" [disabled]
  - status: 6 locations found. Brayley Milton Keynes selected.
  - button "Send enquiry" [disabled]
  - button "Back to Top":
    - img "Back to Top"
- contentinfo:
  - paragraph: Not finished? It's all here...
  - button "Search for results":
    - img "Search icon"
  - searchbox "Search"
  - text: "Popular searches:"
  - list:
    - listitem:
      - link "Vitara":
        - /url: /search/?search=Vitara&pageCount=1
    - listitem:
      - link "Motability":
        - /url: /search/?search=Motability&pageCount=1
    - listitem:
      - link "Dealers":
        - /url: /search/?search=Dealers&pageCount=1
    - listitem:
      - link "Hybrid":
        - /url: /search/?search=Hybrid&pageCount=1
    - listitem:
      - link "Contact":
        - /url: /search/?search=Contact&pageCount=1
    - listitem:
      - link "Swift":
        - /url: /search/?search=Swift&pageCount=1
    - listitem:
      - link "0% Car Finance":
        - /url: /search/?search=0%25%20Car%20Finance&pageCount=1
    - listitem:
      - link "Electric":
        - /url: /search/?search=Electric&pageCount=1
  - text: Models
  - list:
    - listitem:
      - link "e Vitara":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1lJTIwVml0YXJh
    - listitem:
      - link "Swift":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Td2lmdA
    - listitem:
      - link "S-Cross":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TLUNyb3Nz
    - listitem:
      - link "Vitara":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1WaXRhcmE
    - listitem:
      - link "Across":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/across/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BY3Jvc3M
    - listitem:
      - link "Ignis":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/ignis/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1JZ25pcw
    - listitem:
      - link "Swace":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swace/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Td2FjZQ
    - listitem:
      - link "Swift Sport":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Td2lmdCUyMFNwb3J0
    - listitem:
      - link "Jimny":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/jimny/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1KaW1ueQ
  - text: About Suzuki
  - list:
    - listitem:
      - link "About Us":
        - /url: https://staging-cars.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BYm91dCUyMFVz
    - listitem:
      - link "Awards":
        - /url: https://staging-cars.test-suzuki.co.uk/awards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Bd2FyZHM
    - listitem:
      - link "Contact Us":
        - /url: https://staging-cars.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Db250YWN0JTIwVXM
    - listitem:
      - link "Careers":
        - /url: https://staging-cars.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DYXJlZXJz
    - listitem:
      - link "Apprenticeships":
        - /url: https://staging-cars.test-suzuki.co.uk/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BcHByZW50aWNlc2hpcHM
  - text: Business
  - list:
    - listitem:
      - link "Company Car Driver":
        - /url: https://staging-cars.test-suzuki.co.uk/business/company-car/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Db21wYW55JTIwQ2FyJTIwRHJpdmVy
    - listitem:
      - link "Fleet Managers":
        - /url: https://staging-cars.test-suzuki.co.uk/business/fleet-manager/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GbGVldCUyME1hbmFnZXJz
    - listitem:
      - link "Driving Instructors":
        - /url: https://staging-cars.test-suzuki.co.uk/business/driving-school-programme/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Ecml2aW5nJTIwSW5zdHJ1Y3RvcnM
    - listitem:
      - link "Suzuki Dealer Franchise":
        - /url: https://staging-cars.test-suzuki.co.uk/franchised-suzuki-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TdXp1a2klMjBEZWFsZXIlMjBGcmFuY2hpc2U
  - text: Owners
  - list:
    - listitem:
      - link "Book a Service":
        - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Cb29rJTIwYSUyMFNlcnZpY2U
    - listitem:
      - link "Suzuki Servicing":
        - /url: https://staging-cars.test-suzuki.co.uk/owners/servicing/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TdXp1a2klMjBTZXJ2aWNpbmc
    - listitem:
      - link "Handbooks":
        - /url: https://staging-cars.test-suzuki.co.uk/owners/using-your-car/owners-handbooks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1IYW5kYm9va3M
  - text: Suzuki Global
  - list:
    - listitem:
      - link "Bikes":
        - /url: https://staging-bikes.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1CaWtlcw
    - listitem:
      - link "ATV":
        - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BVFY
    - listitem:
      - link "Marine":
        - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1NYXJpbmU
  - text: Useful Information
  - list:
    - listitem:
      - link "Privacy Policy":
        - /url: https://staging-cars.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Qcml2YWN5JTIwUG9saWN5
    - listitem:
      - link "Cookie Policy":
        - /url: https://staging-cars.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Db29raWUlMjBQb2xpY3k
    - listitem:
      - link "Quality Policy":
        - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1RdWFsaXR5JTIwUG9saWN5
    - listitem:
      - link "Legal":
        - /url: https://staging-cars.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1MZWdhbA
    - listitem:
      - link "Section 172 Statement":
        - /url: https://staging-cars.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TZWN0aW9uJTIwMTcyJTIwU3RhdGVtZW50
    - listitem:
      - link "Tax Strategy":
        - /url: https://staging-cars.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1UYXglMjBTdHJhdGVneQ
    - listitem:
      - link "Human Trafficking Statement, opens in new tab":
        - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1IdW1hbiUyMFRyYWZmaWNraW5nJTIwU3RhdGVtZW50
        - text: Human Trafficking Statement
    - listitem:
      - link "Certificate of Conformity":
        - /url: https://staging-cars.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DZXJ0aWZpY2F0ZSUyMG9mJTIwQ29uZm9ybWl0eQ
    - listitem:
      - link "Sitemap":
        - /url: https://staging-cars.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TaXRlbWFw
    - listitem:
      - link "Manage Cookies":
        - /url: /send-to-dealer/?itemID=SIEV00MOT5EE%20A&name=e%20VITARA%20MOTION&model=e%20VITARA&price=24999&categ=SUV%20Styling%3APractical%3AAutomatic%3A4x4&gtm=eyJkcml2ZXRyYWluVGl0bGUiOiIyIFdoZWVsLURyaXZlIiwibXBnVmFsdWUiOiIyMzgiLCJnYU1vZGVsWWVhciI6IjIwMjYifQ==&doorType=&fuelType=Electric&exteriorColour=Arctic%20White%20Pearl&transmission=Single-speed%20auto&vmff=ZSBWSVRBUkEgNDlrV2ggTU9USU9O&mffq=ZSBWaXRhcmE=&mileage=14000&firstPayment=406.52&monthlyPayment=406.66&noOfPayments=30&finalOptionalPayment=9206&cashPrice=24999.00&cashDeposit=4000&totalCredit=20999&totalPayable=24999&duration=30&apr=0&financeType=PCP&fixedRateInterest=0&excessMileageRate=9.6&purchaseFee=0&customerType=Business&capcode=U0lFVjAwTU9UNUVFIEE=&capid=&isRedirectFromFinance=true&grIm=aHR0cHM6Ly9tZWRpYS51bWJyYWNvLmlvL3N0YWdlLXN1enVraS1nYi9hM2lib3Biei9zdXp1a2ktZS12aXRhcmEtbW90aW9uLWNlbGVzdGlhbC1ibHVlLXBlYXJsLW1ldGFsbGljLnBuZw==&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwZSUyMFZpdGFyYSUyMENhciUyMEZpbmFuY2UlMjBDYWxjdWxhdG9yJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TZW5kJTIwdG8lMjBkZWFsZXI#
  - text: Motability
  - list:
    - listitem:
      - link "What is Motability":
        - /url: https://staging-cars.test-suzuki.co.uk/motability/what-is-motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1XaGF0JTIwaXMlMjBNb3RhYmlsaXR5
    - listitem:
      - link "Motability Offers":
        - /url: https://staging-cars.test-suzuki.co.uk/motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Nb3RhYmlsaXR5JTIwT2ZmZXJz
  - text: Categories
  - list:
    - listitem:
      - link "Electric Cars":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/electric-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1FbGVjdHJpYyUyMENhcnM
    - listitem:
      - link "SUV Cars":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/suv-crossovers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TVVYlMjBDYXJz
    - listitem:
      - link "Small Cars":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/small-hatchbacks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TbWFsbCUyMENhcnM
    - listitem:
      - link "Hybrid Cars":
        - /url: https://staging-cars.test-suzuki.co.uk/hybrid/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1IeWJyaWQlMjBDYXJz
    - listitem:
      - link "City Cars":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/city-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DaXR5JTIwQ2Fycw
    - listitem:
      - link "Automatic Cars":
        - /url: https://staging-cars.test-suzuki.co.uk/automatic-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BdXRvbWF0aWMlMjBDYXJz
    - listitem:
      - link "Family Cars":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/family-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GYW1pbHklMjBDYXJz
    - listitem:
      - link "Plug-In Hybrid Cars":
        - /url: https://staging-cars.test-suzuki.co.uk/hybrid/plug-in-hybrid-electric-vehicles/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1QbHVnLUluJTIwSHlicmlkJTIwQ2Fycw
    - listitem:
      - link "AllGrip":
        - /url: https://staging-cars.test-suzuki.co.uk/allgrip/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BbGxHcmlw
  - text: Get your Suzuki
  - list:
    - listitem:
      - link "Request a Brochure":
        - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMEJyb2NodXJl
    - listitem:
      - link "Find us":
        - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GaW5kJTIwdXM
    - listitem:
      - link "Request A Test Drive":
        - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwQSUyMFRlc3QlMjBEcml2ZQ
    - listitem:
      - link "Car Configurator":
        - /url: https://staging-cars.test-suzuki.co.uk/new-cars/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DYXIlMjBDb25maWd1cmF0b3I
    - listitem:
      - link "Finance Calculator":
        - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GaW5hbmNlJTIwQ2FsY3VsYXRvcg
  - text: Suzuki on social media
  - link "Visit our Facebook page (opens in new tab)":
    - /url: http://facebook.com/suzukicarsuk/
  - link "Visit our X (formerly Twitter) page (opens in new tab)":
    - /url: http://twitter.com/SuzukiCarsUK
  - link "Visit our Instagram page (opens in new tab)":
    - /url: https://instagram.com/suzukicarsuk
  - link "Visit our YouTube page (opens in new tab)":
    - /url: https://www.youtube.com/user/SuzukiCarsUK
  - list "Legal and policy links":
    - listitem:
      - link "Quality Policy":
        - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
    - listitem:
      - link "Human Trafficking Statement":
        - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
    - listitem:
      - link "Manage Cookies":
        - /url: /send-to-dealer/?itemID=SIEV00MOT5EE%20A&name=e%20VITARA%20MOTION&model=e%20VITARA&price=24999&categ=SUV%20Styling%3APractical%3AAutomatic%3A4x4&gtm=eyJkcml2ZXRyYWluVGl0bGUiOiIyIFdoZWVsLURyaXZlIiwibXBnVmFsdWUiOiIyMzgiLCJnYU1vZGVsWWVhciI6IjIwMjYifQ==&doorType=&fuelType=Electric&exteriorColour=Arctic%20White%20Pearl&transmission=Single-speed%20auto&vmff=ZSBWSVRBUkEgNDlrV2ggTU9USU9O&mffq=ZSBWaXRhcmE=&mileage=14000&firstPayment=406.52&monthlyPayment=406.66&noOfPayments=30&finalOptionalPayment=9206&cashPrice=24999.00&cashDeposit=4000&totalCredit=20999&totalPayable=24999&duration=30&apr=0&financeType=PCP&fixedRateInterest=0&excessMileageRate=9.6&purchaseFee=0&customerType=Business&capcode=U0lFVjAwTU9UNUVFIEE=&capid=&isRedirectFromFinance=true&grIm=aHR0cHM6Ly9tZWRpYS51bWJyYWNvLmlvL3N0YWdlLXN1enVraS1nYi9hM2lib3Biei9zdXp1a2ktZS12aXRhcmEtbW90aW9uLWNlbGVzdGlhbC1ibHVlLXBlYXJsLW1ldGFsbGljLnBuZw==&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwZSUyMFZpdGFyYSUyMENhciUyMEZpbmFuY2UlMjBDYWxjdWxhdG9yJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TZW5kJTIwdG8lMjBkZWFsZXI#
    - listitem:
      - link "Sitemap":
        - /url: https://staging-cars.test-suzuki.co.uk/sitemap/
    - link "Cyber Essentials Certified":
      - /url: /cyber-essentials-certificate/
      - img "Suzuki Cyber Essentials Certified"
- alert: Send to Dealer | Suzuki Cars UK
- img
- img
- img
- img
- img
- img
- img
```

# Test source

```ts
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
  675 |     await expect(async () => {
  676 |       await page.locator("label").filter({ hasText: "Business" }).click();
  677 |       await expect(page.getByRole("radio", { name: /Business/ })).toBeChecked();
  678 | }).toPass();
  679 |   });
  680 |   await allure.step("Set deposit percentage slider", async () => {
  681 |     await page.getByRole('slider', { name: 'A larger deposit could reduce' }).fill('30');
  682 |   });
  683 |   await allure.step("Set annual mileage slider", async () => {
  684 |     const mileage_slider = page.getByRole("slider", { name: "What’s your annual mileage?" });
  685 |     await mileage_slider.scrollIntoViewIfNeeded();
  686 |     await mileage_slider.fill("14000");
  687 |   });
  688 |   await allure.step("Fill Deposit amount", async () => {
  689 |     await page.getByRole("textbox", { name: "Deposit" }).fill("4000");
  690 |   });
  691 |   await allure.step("Click Calculate financing", async () => {
  692 |     await page.getByRole("button", { name: "Calculate financing" }).click();
  693 |   });
  694 |   await allure.step("Click Send to dealer", async () => {
  695 |     await page.getByRole("button", { name: "Send to dealer" }).click();
  696 |   });
  697 |   await allure.step("Enter postcode or location", async () => {
  698 |     await page
  699 |       .getByRole("searchbox", { name: "Postcode or location" })
  700 |       .fill("mk4 4ae");
  701 |   });
  702 |   await allure.step("Click search", async () => {
  703 |     await page
  704 |       .getByRole("button", { name: "Search postcode or location" })
  705 |       .click();
  706 |   });
  707 |   await allure.step("Click Your details", async () => {
  708 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  709 |   });
  710 |   
  711 |   //Business details
  712 |   const businessDetailsForm = new BusinessDetailsForm(page);
  713 |   await businessDetailsForm.fillBusinessDetails();
  714 |   
  715 |   await allure.step("Click Review details", async () => {
  716 |     await page.getByRole("button", { name: "Review details" }).first().click();
  717 |   });
  718 |   await allure.step("Verify Thank you message is displayed", async () => {
> 719 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
      |                                                                     ^ Error: expect(locator).toBeVisible() failed
  720 |   });
  721 | });
  722 | 
  723 | test("Finance - Swift", async ({ page }) => { //captcha
  724 |   await allure.epic("Finance");
  725 |   await allure.feature("Calculating financing options");
  726 |   await allure.severity(Severity.CRITICAL);
  727 |   await allure.description("User is able to calculate financing - Swift");
  728 |   await allure.owner("QA Team");
  729 |   await allure.tag("smoke");
  730 |   await page.goto(
  731 |     "https://staging-cars.test-suzuki.co.uk/offers-finance/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  732 |   );
  733 |   await acceptCookiesIfPresent(page);
  734 | 
  735 |   await allure.step("Click Explore Swift offers", async () => {
  736 |     await page.getByRole('link', { name: 'Explore Swift offers' }).click();
  737 |   });
  738 |   
  739 |   await allure.step("Click Finance Calculator", async () => {
  740 |     await expect(page).toHaveURL(/swift-offers-and-finance\//);
  741 |     await page.getByLabel('Main banner').getByRole('link', { name: 'Finance Calculator' }).click();
  742 |   });
  743 |   await allure.step("Select customer type Personal", async () => {
  744 |     await expect(page).toHaveURL(new RegExp("model=Swift&grade=Motion%20Mild%20Hybrid"));
  745 |     await expect(async () => {
  746 |       await page.locator("label").filter({ hasText: "Personal" }).click();
  747 |       await expect(page.getByRole("radio", { name: /Personal/ })).toBeChecked();
  748 | }).toPass();
  749 |   });
  750 |   await allure.step("Set deposit percentage slider", async () => {
  751 |     await page.getByRole('slider', { name: 'A larger deposit could reduce' }).fill('30');
  752 |   });
  753 |   await allure.step("Set annual mileage slider", async () => {
  754 |     const mileage_slider = page.getByRole("slider", { name: "What’s your annual mileage?" });
  755 |     await mileage_slider.scrollIntoViewIfNeeded();
  756 |     await mileage_slider.fill("14000");
  757 |   });
  758 |   await allure.step("Fill Deposit amount", async () => {
  759 |     await page.getByRole("textbox", { name: "Deposit" }).fill("4000");
  760 |   });
  761 |   await allure.step("Click Calculate financing", async () => {
  762 |     await page.getByRole("button", { name: "Calculate financing" }).click();
  763 |   });
  764 |   await allure.step("Click Send to dealer", async () => {
  765 |     await page.getByRole("button", { name: "Send to dealer" }).click();
  766 |   });
  767 |   await allure.step("Enter postcode or location", async () => {
  768 |     await page
  769 |       .getByRole("searchbox", { name: "Postcode or location" })
  770 |       .fill("mk4 4ae");
  771 |   });
  772 |   await allure.step("Click search", async () => {
  773 |     await page
  774 |       .getByRole("button", { name: "Search postcode or location" })
  775 |       .click();
  776 |   });
  777 |   await allure.step("Click Your details", async () => {
  778 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  779 |   });
  780 | 
  781 |   //Personal details
  782 |   const personalDetailsForm = new PersonalDetailsForm(page);
  783 |   await personalDetailsForm.fillPersonalDetails();
  784 | 
  785 |   await allure.step("Fill Phone number", async () => {
  786 |     await page
  787 |       .getByRole("textbox", { name: "Phone (required)" })
  788 |       .fill("022636565");
  789 |   });
  790 |   await allure.step("Click Review details", async () => {
  791 |     await page.getByRole("button", { name: "Review details" }).first().click();
  792 |   });
  793 |   await allure.step("Verify Thank you message is displayed", async () => {
  794 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  795 |   });
  796 | });
  797 | test("Config - VITARA", async ({ page }) => { //captcha 
  798 |   await allure.epic("Finance");
  799 |   await allure.feature("Calculating financing options");
  800 |   await allure.severity(Severity.CRITICAL);
  801 |   await allure.description("User is able to calculate financing - Swift");
  802 |   await allure.owner("QA Team");
  803 |   await allure.tag("smoke");
  804 |   await page.goto(
  805 |     "https://staging-cars.test-suzuki.co.uk/new-cars/vitara/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  806 |   );
  807 |   await acceptCookiesIfPresent(page);
  808 |   
  809 |   const configurator = page.locator('iframe[title="Configurator Form"]').contentFrame();
  810 | 
  811 |   await allure.step("Fill access code", async () => {
  812 |     await configurator.getByRole("textbox").fill(process.env.CONFIGURATOR_CODE!);
  813 |   });
  814 |   await allure.step("Click Login", async () => {
  815 |     await configurator.getByRole("button", { name: "Login" }).click();
  816 |   });
  817 |   const configureBtn = page
  818 |   .locator('iframe[title="Configurator Form"]')
  819 |   .contentFrame()
```