# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Config - SWIFT
- Location: tests\4W.spec.ts:893:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Review details' }).first()
    - locator resolved to <button disabled type="button" class="styles_button_wrapper__M3BJg styles_button_disabled__zhtRU">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    - waiting for element to be visible, enabled and stable
    - element is not enabled
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is not stable
  30 × retrying click action
       - waiting 500ms
       - waiting for element to be visible, enabled and stable
       - element is not enabled
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - alert [ref=e3]
    - status [ref=e4]
    - link "Skip to main content" [ref=e5] [cursor=pointer]:
      - /url: "#main-content"
    - banner [ref=e6]:
      - button "Close notification banner" [ref=e7] [cursor=pointer]
      - generic [ref=e9]:
        - navigation "Quick links" [ref=e10]:
          - list [ref=e11]:
            - listitem [ref=e12]:
              - link "Find us" [ref=e13] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GaW5kJTIwdXM
            - listitem [ref=e16]:
              - link "Book a Test Drive" [ref=e17] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Cb29rJTIwYSUyMFRlc3QlMjBEcml2ZQ
            - listitem [ref=e20]:
              - link "Book a Service" [ref=e21] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Cb29rJTIwYSUyMFNlcnZpY2U
            - listitem [ref=e24]:
              - link "Request a callback" [ref=e25] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-call-back/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMENhbGxiYWNr
                - generic [ref=e27]: Request a Callback
            - listitem [ref=e28]:
              - link "Request a brochure" [ref=e29] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMGJyb2NodXJl
            - listitem [ref=e32]:
              - link "Finance Calculator" [ref=e33] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GaW5hbmNlJTIwQ2FsY3VsYXRvcg
        - link "Suzuki homepage" [ref=e36] [cursor=pointer]:
          - /url: /
        - navigation "Main navigation" [ref=e38]:
          - list [ref=e42]:
            - link "NEW CARS, 1 of 7" [ref=e43] [cursor=pointer]:
              - /url: "#"
              - text: NEW CARS
            - link "USED CARS, 2 of 7" [ref=e44] [cursor=pointer]:
              - /url: "#"
              - text: USED CARS
            - link "MOTABILITY, 3 of 7" [ref=e45] [cursor=pointer]:
              - /url: "#"
              - text: MOTABILITY
            - link "BUSINESS, 4 of 7" [ref=e46] [cursor=pointer]:
              - /url: "#"
              - text: BUSINESS
            - link "OFFERS & FINANCE, 5 of 7" [ref=e47] [cursor=pointer]:
              - /url: "#"
              - text: OFFERS & FINANCE
            - link "NEWS" [ref=e48] [cursor=pointer]:
              - /url: https://staging-cars.test-suzuki.co.uk/news-events/
            - link "OWNERS, 7 of 7" [ref=e49] [cursor=pointer]:
              - /url: "#"
              - text: OWNERS
          - status [ref=e50]
          - button "Search Suzuki website. Focus moves to search field when activated." [ref=e51] [cursor=pointer]
    - main [ref=e55]:
      - generic [ref=e56]:
        - generic [ref=e57]:
          - generic [ref=e61]:
            - img "car" [ref=e62]
            - generic [ref=e63]: Your new Swift Motion Mild Hybrid
          - generic [ref=e64]:
            - generic [ref=e65]:
              - button "Back" [ref=e66] [cursor=pointer]
              - heading "Send to dealer" [level=1] [ref=e67]
              - paragraph [ref=e68]: Step 3 of 3
            - heading "review your Enquiry" [level=1] [ref=e69]
          - generic [ref=e70]:
            - generic [ref=e72]:
              - paragraph [ref=e75]: Please check the information you have provided before confirming your booking.
              - generic [ref=e76]:
                - generic [ref=e77]:
                  - generic [ref=e78]:
                    - term [ref=e79]: Dealer
                    - definition [ref=e80]:
                      - generic [ref=e81]: Brayley Milton Keynes,
                      - generic [ref=e82]: 27 Barnsdale Drive,
                      - generic [ref=e83]: Westcroft,
                      - generic [ref=e84]: Milton Keynes,
                      - generic [ref=e85]: Buckinghamshire,
                      - text: MK4 4DD
                  - button "Edit dealer section" [active] [ref=e86] [cursor=pointer]:
                    - generic [ref=e87]: Edit
                - generic [ref=e89]:
                  - generic [ref=e90]:
                    - term [ref=e91]: Your details
                    - definition [ref=e92]: Test Data
                    - definition [ref=e93]: MK4 4AE
                    - definition [ref=e94]: hello@suzuki.co.uk
                    - definition [ref=e95]: "022234324"
                  - button "Edit your details section" [ref=e96] [cursor=pointer]:
                    - generic [ref=e97]: Edit
                - generic [ref=e99]:
                  - generic [ref=e100]:
                    - term [ref=e101]: Business details
                    - definition [ref=e102]: Test
                    - definition [ref=e103]: Street, Town, MK4 4AE
                  - button "Edit business details section" [ref=e104] [cursor=pointer]:
                    - generic [ref=e105]: Edit
              - generic [ref=e107]:
                - iframe [ref=e112]:
                  - generic [ref=f14e2]:
                    - generic [ref=f14e3]:
                      - checkbox "I'm not a robot" [ref=f14e7]
                      - generic [ref=f14e9]: I'm not a robot
                    - generic [ref=f14e12]: reCAPTCHA
                - paragraph [ref=e113]: Recaptcha is required
            - button "Send enquiry" [disabled] [ref=e116]
        - status [ref=e119]: 6 locations found. Brayley Milton Keynes selected.
      - button "Send enquiry" [disabled] [ref=e121]
      - button [ref=e125] [cursor=pointer]:
        - img "Back to Top" [ref=e126]
    - contentinfo [ref=e127]:
      - generic [ref=e128]:
        - paragraph [ref=e129]: Not finished? It's all here...
        - generic [ref=e130]:
          - button "Search for results" [ref=e131] [cursor=pointer]:
            - img "Search icon" [ref=e132]
          - searchbox "Search" [ref=e133]
        - generic [ref=e134]:
          - generic [ref=e135]: "Popular searches:"
          - list [ref=e136]:
            - listitem [ref=e137]:
              - link "Vitara" [ref=e138] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e140]:
              - link "Motability" [ref=e141] [cursor=pointer]:
                - /url: /search/?search=Motability&pageCount=1
            - listitem [ref=e143]:
              - link "Dealers" [ref=e144] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e146]:
              - link "Hybrid" [ref=e147] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e149]:
              - link "Contact" [ref=e150] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e152]:
              - link "Swift" [ref=e153] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
            - listitem [ref=e155]:
              - link "0% Car Finance" [ref=e156] [cursor=pointer]:
                - /url: /search/?search=0%25%20Car%20Finance&pageCount=1
            - listitem [ref=e158]:
              - link "Electric" [ref=e159] [cursor=pointer]:
                - /url: /search/?search=Electric&pageCount=1
      - generic [ref=e162]:
        - generic [ref=e163]:
          - generic [ref=e164]: Models
          - list [ref=e165]:
            - listitem [ref=e166]:
              - link "e Vitara" [ref=e167] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1lJTIwVml0YXJh
            - listitem [ref=e168]:
              - link "Swift" [ref=e169] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Td2lmdA
            - listitem [ref=e170]:
              - link "S-Cross" [ref=e171] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TLUNyb3Nz
            - listitem [ref=e172]:
              - link "Vitara" [ref=e173] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1WaXRhcmE
            - listitem [ref=e174]:
              - link "Across" [ref=e175] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/across/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BY3Jvc3M
            - listitem [ref=e176]:
              - link "Ignis" [ref=e177] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/ignis/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1JZ25pcw
            - listitem [ref=e178]:
              - link "Swace" [ref=e179] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swace/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Td2FjZQ
            - listitem [ref=e180]:
              - link "Swift Sport" [ref=e181] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Td2lmdCUyMFNwb3J0
            - listitem [ref=e182]:
              - link "Jimny" [ref=e183] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/jimny/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1KaW1ueQ
        - generic [ref=e184]:
          - generic [ref=e185]: About Suzuki
          - list [ref=e186]:
            - listitem [ref=e187]:
              - link "About Us" [ref=e188] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BYm91dCUyMFVz
            - listitem [ref=e189]:
              - link "Awards" [ref=e190] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/awards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Bd2FyZHM
            - listitem [ref=e191]:
              - link "Contact Us" [ref=e192] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Db250YWN0JTIwVXM
            - listitem [ref=e193]:
              - link "Careers" [ref=e194] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DYXJlZXJz
            - listitem [ref=e195]:
              - link "Apprenticeships" [ref=e196] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BcHByZW50aWNlc2hpcHM
        - generic [ref=e197]:
          - generic [ref=e198]: Business
          - list [ref=e199]:
            - listitem [ref=e200]:
              - link "Company Car Driver" [ref=e201] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/company-car/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Db21wYW55JTIwQ2FyJTIwRHJpdmVy
            - listitem [ref=e202]:
              - link "Fleet Managers" [ref=e203] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/fleet-manager/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GbGVldCUyME1hbmFnZXJz
            - listitem [ref=e204]:
              - link "Driving Instructors" [ref=e205] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/driving-school-programme/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Ecml2aW5nJTIwSW5zdHJ1Y3RvcnM
            - listitem [ref=e206]:
              - link "Suzuki Dealer Franchise" [ref=e207] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/franchised-suzuki-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TdXp1a2klMjBEZWFsZXIlMjBGcmFuY2hpc2U
        - generic [ref=e208]:
          - generic [ref=e209]: Owners
          - list [ref=e210]:
            - listitem [ref=e211]:
              - link "Book a Service" [ref=e212] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Cb29rJTIwYSUyMFNlcnZpY2U
            - listitem [ref=e213]:
              - link "Suzuki Servicing" [ref=e214] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/servicing/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TdXp1a2klMjBTZXJ2aWNpbmc
            - listitem [ref=e215]:
              - link "Handbooks" [ref=e216] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/using-your-car/owners-handbooks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1IYW5kYm9va3M
        - generic [ref=e217]:
          - generic [ref=e218]: Suzuki Global
          - list [ref=e219]:
            - listitem [ref=e220]:
              - link "Bikes" [ref=e221] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1CaWtlcw
            - listitem [ref=e222]:
              - link "ATV" [ref=e223] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BVFY
            - listitem [ref=e224]:
              - link "Marine" [ref=e225] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1NYXJpbmU
        - generic [ref=e226]:
          - generic [ref=e227]: Useful Information
          - list [ref=e228]:
            - listitem [ref=e229]:
              - link "Privacy Policy" [ref=e230] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Qcml2YWN5JTIwUG9saWN5
            - listitem [ref=e231]:
              - link "Cookie Policy" [ref=e232] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Db29raWUlMjBQb2xpY3k
            - listitem [ref=e233]:
              - link "Quality Policy" [ref=e234] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1RdWFsaXR5JTIwUG9saWN5
            - listitem [ref=e235]:
              - link "Legal" [ref=e236] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1MZWdhbA
            - listitem [ref=e237]:
              - link "Section 172 Statement" [ref=e238] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TZWN0aW9uJTIwMTcyJTIwU3RhdGVtZW50
            - listitem [ref=e239]:
              - link "Tax Strategy" [ref=e240] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1UYXglMjBTdHJhdGVneQ
            - listitem [ref=e241]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e242] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1IdW1hbiUyMFRyYWZmaWNraW5nJTIwU3RhdGVtZW50
                - text: Human Trafficking Statement
            - listitem [ref=e243]:
              - link "Certificate of Conformity" [ref=e244] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DZXJ0aWZpY2F0ZSUyMG9mJTIwQ29uZm9ybWl0eQ
            - listitem [ref=e245]:
              - link "Sitemap" [ref=e246] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TaXRlbWFw
            - listitem [ref=e247]:
              - link "Manage Cookies" [ref=e248] [cursor=pointer]:
                - /url: /send-to-dealer/?itemID=SISW12MOT5HPIM%20%206&gtm=eyJlbmdpbmVEaXNwbGFjZW1lbnQiOjExOTcsImNPMkVtaXNzaW9ucyI6Ijk5IiwibXBnVmFsdWUiOiI2NC4yIiwiZHJpdmV0cmFpblRpdGxlIjoiMi13aGVlbCBEcml2ZSIsImdhTW9kZWxZZWFyIjoiMjAyNCIsInByaWNlIjoxNzM0OSwiZG9vcnNUaXRsZSI6IjUgRG9vcnMiLCJmdWVsVHlwZSI6IlBldHJvbCIsImZ1ZWxUaXRsZSI6IjEuMiJ9&name=Swift%20Motion%20Mild%20Hybrid&vmff=U3dpZnQgMS4yIE1pbGQgSHlicmlkIE1vdGlvbg%3D%3D&mileage=14000&initialRental=1&price=17349&customerType=Business&grIm=aHR0cHM6Ly9pbWFnZXMtbGl2ZS5zdXp1a2kuemx0aHVuZGVyLm5ldC93aGl0ZV92b2lkX3N1enVraS9zdXp1a2kvc3dpZnQvMjAyNS81MThlODlhNDk2M2Y4OGJlLzhlYzQ2OGZiOTZhMGMzMmJlZTc1YjI1Y2RlZTdjYTRjNzNjYmJlYjlfOTY5eDY2Ny5wbmc%3D&exteriorColour=Burning%20Red%20%2F%20Super%20Black&capCode=SISW12MOT5HPIM%20%206&transmission=5-Speed%20Manual&capcode=U0lTVzEyTU9UNUhQSU0gIDY=&capid=&isRedirectFromFinance=true&categ=none&model=Swift&monthlyPayment=238.58&noOfPayments=30&finalOptionalPayment=8191&cashPrice=17349.00&cashDeposit=4000&fDA=500&deposit=4500&totalCredit=12849&totalPayable=19609.82&duration=30&apr=8.9&financeType=PCP&fixedRateInterest=8.52&excessMileageRate=4.8&purchaseFee=10&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Q2FyJTIwQ29uZmlndXJhdG9yJTIwZm9yJTIwU3V6dWtpJTIwU3dpZnQlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNlbmQlMjB0byUyMGRlYWxlcg#
        - generic [ref=e249]:
          - generic [ref=e250]: Motability
          - list [ref=e251]:
            - listitem [ref=e252]:
              - link "What is Motability" [ref=e253] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/what-is-motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1XaGF0JTIwaXMlMjBNb3RhYmlsaXR5
            - listitem [ref=e254]:
              - link "Motability Offers" [ref=e255] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Nb3RhYmlsaXR5JTIwT2ZmZXJz
        - generic [ref=e256]:
          - generic [ref=e257]: Categories
          - list [ref=e258]:
            - listitem [ref=e259]:
              - link "Electric Cars" [ref=e260] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/electric-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1FbGVjdHJpYyUyMENhcnM
            - listitem [ref=e261]:
              - link "SUV Cars" [ref=e262] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/suv-crossovers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TVVYlMjBDYXJz
            - listitem [ref=e263]:
              - link "Small Cars" [ref=e264] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/small-hatchbacks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TbWFsbCUyMENhcnM
            - listitem [ref=e265]:
              - link "Hybrid Cars" [ref=e266] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1IeWJyaWQlMjBDYXJz
            - listitem [ref=e267]:
              - link "City Cars" [ref=e268] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/city-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DaXR5JTIwQ2Fycw
            - listitem [ref=e269]:
              - link "Automatic Cars" [ref=e270] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/automatic-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BdXRvbWF0aWMlMjBDYXJz
            - listitem [ref=e271]:
              - link "Family Cars" [ref=e272] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/family-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GYW1pbHklMjBDYXJz
            - listitem [ref=e273]:
              - link "Plug-In Hybrid Cars" [ref=e274] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/plug-in-hybrid-electric-vehicles/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1QbHVnLUluJTIwSHlicmlkJTIwQ2Fycw
            - listitem [ref=e275]:
              - link "AllGrip" [ref=e276] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/allgrip/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BbGxHcmlw
        - generic [ref=e277]:
          - generic [ref=e278]: Get your Suzuki
          - list [ref=e279]:
            - listitem [ref=e280]:
              - link "Request a Brochure" [ref=e281] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMEJyb2NodXJl
            - listitem [ref=e282]:
              - link "Find us" [ref=e283] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GaW5kJTIwdXM
            - listitem [ref=e284]:
              - link "Request A Test Drive" [ref=e285] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwQSUyMFRlc3QlMjBEcml2ZQ
            - listitem [ref=e286]:
              - link "Car Configurator" [ref=e287] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DYXIlMjBDb25maWd1cmF0b3I
            - listitem [ref=e288]:
              - link "Finance Calculator" [ref=e289] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GaW5hbmNlJTIwQ2FsY3VsYXRvcg
        - generic [ref=e290]:
          - generic [ref=e291]: Suzuki on social media
          - generic [ref=e292]:
            - link "Visit our Facebook page (opens in new tab)" [ref=e293] [cursor=pointer]:
              - /url: http://facebook.com/suzukicarsuk/
            - link "Visit our X (formerly Twitter) page (opens in new tab)" [ref=e294] [cursor=pointer]:
              - /url: http://twitter.com/SuzukiCarsUK
            - link "Visit our Instagram page (opens in new tab)" [ref=e295] [cursor=pointer]:
              - /url: https://instagram.com/suzukicarsuk
            - link "Visit our YouTube page (opens in new tab)" [ref=e296] [cursor=pointer]:
              - /url: https://www.youtube.com/user/SuzukiCarsUK
      - list "Legal and policy links" [ref=e297]:
        - listitem [ref=e298]:
          - link "Quality Policy" [ref=e299] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e300]:
          - link "Human Trafficking Statement" [ref=e301] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e302]:
          - link "Manage Cookies" [ref=e303] [cursor=pointer]:
            - /url: /send-to-dealer/?itemID=SISW12MOT5HPIM%20%206&gtm=eyJlbmdpbmVEaXNwbGFjZW1lbnQiOjExOTcsImNPMkVtaXNzaW9ucyI6Ijk5IiwibXBnVmFsdWUiOiI2NC4yIiwiZHJpdmV0cmFpblRpdGxlIjoiMi13aGVlbCBEcml2ZSIsImdhTW9kZWxZZWFyIjoiMjAyNCIsInByaWNlIjoxNzM0OSwiZG9vcnNUaXRsZSI6IjUgRG9vcnMiLCJmdWVsVHlwZSI6IlBldHJvbCIsImZ1ZWxUaXRsZSI6IjEuMiJ9&name=Swift%20Motion%20Mild%20Hybrid&vmff=U3dpZnQgMS4yIE1pbGQgSHlicmlkIE1vdGlvbg%3D%3D&mileage=14000&initialRental=1&price=17349&customerType=Business&grIm=aHR0cHM6Ly9pbWFnZXMtbGl2ZS5zdXp1a2kuemx0aHVuZGVyLm5ldC93aGl0ZV92b2lkX3N1enVraS9zdXp1a2kvc3dpZnQvMjAyNS81MThlODlhNDk2M2Y4OGJlLzhlYzQ2OGZiOTZhMGMzMmJlZTc1YjI1Y2RlZTdjYTRjNzNjYmJlYjlfOTY5eDY2Ny5wbmc%3D&exteriorColour=Burning%20Red%20%2F%20Super%20Black&capCode=SISW12MOT5HPIM%20%206&transmission=5-Speed%20Manual&capcode=U0lTVzEyTU9UNUhQSU0gIDY=&capid=&isRedirectFromFinance=true&categ=none&model=Swift&monthlyPayment=238.58&noOfPayments=30&finalOptionalPayment=8191&cashPrice=17349.00&cashDeposit=4000&fDA=500&deposit=4500&totalCredit=12849&totalPayable=19609.82&duration=30&apr=8.9&financeType=PCP&fixedRateInterest=8.52&excessMileageRate=4.8&purchaseFee=10&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Q2FyJTIwQ29uZmlndXJhdG9yJTIwZm9yJTIwU3V6dWtpJTIwU3dpZnQlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNlbmQlMjB0byUyMGRlYWxlcg#
        - listitem [ref=e304]:
          - link "Sitemap" [ref=e305] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e306] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e307]
  - alert [ref=e308]: Send to Dealer | Suzuki Cars UK
  - generic: ...
```

# Test source

```ts
  883  |     await page.getByRole("button", { name: "Review details" }).first().click();
  884  |   });
  885  |   
  886  |   await allure.step("Click Review details", async () => {
  887  |     await page.getByRole("button", { name: "Review details" }).first().click();
  888  |   });
  889  |   await allure.step("Verify Thank you message is displayed", async () => {
  890  |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  891  |   });
  892  | });
  893  | test("Config - SWIFT", async ({ page }) => {
  894  |   await allure.epic("Finance");
  895  |   await allure.feature("Calculating financing options");
  896  |   await allure.severity(Severity.CRITICAL);
  897  |   await allure.description("User is able to calculate financing - Swift");
  898  |   await allure.owner("QA Team");
  899  |   await allure.tag("smoke");
  900  |   await page.goto(
  901  |     "https://staging-cars.test-suzuki.co.uk/new-cars/swift/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  902  |   );
  903  |   await acceptCookiesIfPresent(page);
  904  |   
  905  |   const configurator = page.locator('iframe[title="Configurator Form"]').contentFrame();
  906  | 
  907  |   await allure.step("Fill access code", async () => {
  908  |     await configurator.getByRole("textbox").fill(process.env.CONFIGURATOR_CODE!);
  909  |   });
  910  |   await allure.step("Click Login", async () => {
  911  |     await configurator.getByRole("button", { name: "Login" }).click();
  912  |   });
  913  |   const configureBtn = page
  914  |   .locator('iframe[title="Configurator Form"]')
  915  |   .contentFrame()
  916  |   .getByRole("button", { name: "Configure" });
  917  |   await page.evaluate(() => window.scrollBy(0, 500));
  918  |   await allure.step("Click Configure", async () => {
  919  |     await configureBtn.scrollIntoViewIfNeeded();
  920  |     await expect(configureBtn).toBeVisible();
  921  |     await expect(configureBtn).toBeEnabled();
  922  |     await configureBtn.click();
  923  |   });
  924  |   await allure.step("Select colour", async () => {
  925  |     await configurator.locator("#swatch_D7Z").click();
  926  |   });
  927  |   await allure.step("Click Summary", async () => {
  928  |     await configurator.getByRole("button", { name: "Summary" }).click();
  929  |   });
  930  |   await allure.step("Click Finance Calculator", async () => {
  931  |     await configurator.getByRole("button", { name: "Finance Calculator" }).click();
  932  |   });
  933  |   await allure.step("Select customer type Personal", async () => {
  934  |     await page.waitForTimeout(300);
  935  |     await page.locator("label").filter({ hasText: "Business" }).click();
  936  |   });
  937  |   await allure.step("Set monthly payments slider", async () => {
  938  |     await page.waitForTimeout(300);
  939  |     await page.getByRole("slider", { name: "How many monthly payments?" }).fill("30");
  940  |   });
  941  |   await allure.step("Set annual mileage slider", async () => {
  942  |     await page.waitForTimeout(300);
  943  |     await page.getByRole("slider", { name: "What's your annual mileage?" }).fill("14000");
  944  |   });
  945  |   await allure.step("Fill Deposit amount", async () => {
  946  |     await page.waitForTimeout(300);
  947  |     await page.getByRole("textbox", { name: "Deposit (Required)" }).fill("4000");
  948  |   });
  949  |   await allure.step("Click Calculate financing", async () => {
  950  |     await page.waitForTimeout(300);
  951  |     await page.getByRole("button", { name: "Calculate financing" }).click();
  952  |   });
  953  |   await allure.step("Click Submit to dealer", async () => {
  954  |     await page.waitForTimeout(1000);
  955  |     await page.getByRole("button", { name: "Submit to dealer" }).scrollIntoViewIfNeeded();
  956  |     await page.getByRole("button", { name: "Submit to dealer" }).click();
  957  |   });
  958  |   await allure.step("Enter postcode or location", async () => {
  959  |     await page.getByRole("searchbox", { name: "Postcode or location" }).fill("mk4 4ae");
  960  |   });
  961  |   await allure.step("Click search", async () => {
  962  |     await page.getByRole("button", { name: "Search postcode or location" }).click();
  963  |   });
  964  |   await allure.step("Click Your details", async () => {
  965  |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  966  |   });
  967  | 
  968  |   //Personal details
  969  |   const personalDetailsForm = new BusinessDetailsForm(page);
  970  |   await personalDetailsForm.fillBusinessDetails();
  971  | 
  972  |   await allure.step("Fill Phone number", async () => {
  973  |     await page.getByRole("textbox", { name: "Phone (required)" }).fill("022234324");
  974  |   });
  975  |   await allure.step("Accept Email opt in", async () => {
  976  |     await page.getByRole("checkbox", { name: "Email" }).check();
  977  |   });
  978  |   await allure.step("Click Review details", async () => {
  979  |     await page.getByRole("button", { name: "Review details" }).first().click();
  980  |   });
  981  |   
  982  |   await allure.step("Click Review details", async () => {
> 983  |     await page.getByRole("button", { name: "Review details" }).first().click();
       |                                                                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  984  |   });
  985  |   await allure.step("Verify Thank you message is displayed", async () => {
  986  |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  987  |   });
  988  | });
  989  | test("Config - SCROSS", async ({ page }) => {
  990  |   await allure.epic("Finance");
  991  |   await allure.feature("Calculating financing options");
  992  |   await allure.severity(Severity.CRITICAL);
  993  |   await allure.description("User is able to calculate financing - Swift");
  994  |   await allure.owner("QA Team");
  995  |   await allure.tag("smoke");
  996  |   await page.goto(
  997  |     "https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  998  |   );
  999  |   await acceptCookiesIfPresent(page);
  1000 |   
  1001 |   const configurator = page.locator('iframe[title="Configurator Form"]').contentFrame();
  1002 | 
  1003 |   await allure.step("Fill access code", async () => {
  1004 |     await configurator.getByRole("textbox").fill(process.env.CONFIGURATOR_CODE!);
  1005 |   });
  1006 |   await allure.step("Click Login", async () => {
  1007 |     await configurator.getByRole("button", { name: "Login" }).click();
  1008 |   });
  1009 |   const configureBtn = page
  1010 |   .locator('iframe[title="Configurator Form"]')
  1011 |   .contentFrame()
  1012 |   .getByRole("button", { name: "Configure" });
  1013 |   await allure.step("Click Configure", async () => {
  1014 |     await page.evaluate(() => window.scrollBy(0, 500));
  1015 |     await configureBtn.scrollIntoViewIfNeeded();
  1016 |     await expect(configureBtn).toBeVisible();
  1017 |     await expect(configureBtn).toBeEnabled();
  1018 |     await configureBtn.click();
  1019 |   });
  1020 |   await allure.step("Select colour", async () => {
  1021 |     await configurator.locator("#swatch_ZZZ").click();
  1022 |   });
  1023 |   await allure.step("Click Summary", async () => {
  1024 |     await configurator.getByRole("button", { name: "Summary" }).click();
  1025 |   });
  1026 |   await allure.step("Click Finance Calculator", async () => {
  1027 |     await configurator.getByRole("button", { name: "Finance Calculator" }).click();
  1028 |   });
  1029 |   await allure.step("Select customer type Personal", async () => {
  1030 |     await page.waitForTimeout(300);
  1031 |     await page.locator("label").filter({ hasText: "Business" }).click();
  1032 |   });
  1033 |   await allure.step("Set monthly payments slider", async () => {
  1034 |     await page.waitForTimeout(300);
  1035 |     await page.getByRole("slider", { name: "How many monthly payments?" }).fill("30");
  1036 |   });
  1037 |   await allure.step("Set annual mileage slider", async () => {
  1038 |     await page.waitForTimeout(300);
  1039 |     await page.getByRole("slider", { name: "What's your annual mileage?" }).fill("14000");
  1040 |   });
  1041 |   await allure.step("Fill Deposit amount", async () => {
  1042 |     await page.waitForTimeout(300);
  1043 |     await page.getByRole("textbox", { name: "Deposit (Required)" }).fill("4000");
  1044 |   });
  1045 |   await allure.step("Click Calculate financing", async () => {
  1046 |     await page.waitForTimeout(300);
  1047 |     await page.getByRole("button", { name: "Calculate financing" }).click();
  1048 |   });
  1049 |   await allure.step("Click Submit to dealer", async () => {
  1050 |     await page.waitForTimeout(1000);
  1051 |     await page.getByRole("button", { name: "Submit to dealer" }).scrollIntoViewIfNeeded();
  1052 |     await page.getByRole("button", { name: "Submit to dealer" }).click();
  1053 |   });
  1054 |   await allure.step("Enter postcode or location", async () => {
  1055 |     await page.getByRole("searchbox", { name: "Postcode or location" }).fill("mk4 4ae");
  1056 |   });
  1057 |   await allure.step("Click search", async () => {
  1058 |     await page.getByRole("button", { name: "Search postcode or location" }).click();
  1059 |   });
  1060 |   await allure.step("Click Your details", async () => {
  1061 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1062 |   });
  1063 | 
  1064 |   //Personal details
  1065 |   const personalDetailsForm = new BusinessDetailsForm(page);
  1066 |   await personalDetailsForm.fillBusinessDetails();
  1067 | 
  1068 |   await allure.step("Fill Phone number", async () => {
  1069 |     await page.getByRole("textbox", { name: "Phone (required)" }).fill("022234324");
  1070 |   });
  1071 |   await allure.step("Accept Email opt in", async () => {
  1072 |     await page.getByRole("checkbox", { name: "Email" }).check();
  1073 |   });
  1074 |   await allure.step("Click Review details", async () => {
  1075 |     await page.getByRole("button", { name: "Review details" }).first().click();
  1076 |   });
  1077 |   
  1078 |   await allure.step("Click Review details", async () => {
  1079 |     await page.getByRole("button", { name: "Review details" }).first().click();
  1080 |   });
  1081 |   await allure.step("Verify Thank you message is displayed", async () => {
  1082 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  1083 |   });
```