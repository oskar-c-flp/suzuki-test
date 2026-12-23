# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Config - eVitara
- Location: tests\4W.spec.ts:1047:5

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
  33 × retrying click action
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
            - generic [ref=e63]: Your new e Vitara Motion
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
                  - generic [ref=f15e2]:
                    - generic [ref=f15e3]:
                      - checkbox "I'm not a robot" [ref=f15e7]
                      - generic [ref=f15e9]: I'm not a robot
                    - generic [ref=f15e12]: reCAPTCHA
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
                - /url: /send-to-dealer/?itemID=SIEV00MOT5EE%20A&gtm=eyJtcGdWYWx1ZSI6IjIzOCIsImRyaXZldHJhaW5UaXRsZSI6IjIgV2hlZWwtRHJpdmUiLCJnYU1vZGVsWWVhciI6IjIwMjYiLCJwcmljZSI6MjU2NDksImRvb3JzVGl0bGUiOiI1IERvb3JzIiwiZnVlbFR5cGUiOiJFbGVjdHJpYyIsImZ1ZWxUaXRsZSI6IjQ5a1doIn0=&name=e%20Vitara%20Motion&vmff=ZSBWSVRBUkEgNDlrV2ggTU9USU9O&mileage=14000&initialRental=1&price=25649&customerType=Business&grIm=aHR0cHM6Ly9pbWFnZXMtbGl2ZS5zdXp1a2kuemx0aHVuZGVyLm5ldC93aGl0ZV92b2lkX3N1enVraS9zdXp1a2kvZXZpdGFyYS8yMDI1LzUxOGU4OWE0OTYzZjg4YmUvODhlNTY4ZWNmNTE0YTA0ZWU2MDRiYzQ1NDgwYWZmNGQ0YTQ3ZTM3N185Njl4NjY3LnBuZw%3D%3D&exteriorColour=Land%20Breeze%20Green%20Pearl%20Metallic&capCode=SIEV00MOT5EE%20A&transmission=Automatic&capcode=U0lFVjAwTU9UNUVFIEE=&capid=&isRedirectFromFinance=true&categ=none&model=e%20Vitara&firstPayment=429.04&monthlyPayment=429.07&noOfPayments=30&finalOptionalPayment=9206&cashPrice=25649.00&cashDeposit=4000&totalCredit=21649&totalPayable=25649&duration=30&apr=0&financeType=PCP&fixedRateInterest=0&excessMileageRate=9.6&purchaseFee=0&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNlbmQlMjB0byUyMGRlYWxlcg#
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
            - /url: /send-to-dealer/?itemID=SIEV00MOT5EE%20A&gtm=eyJtcGdWYWx1ZSI6IjIzOCIsImRyaXZldHJhaW5UaXRsZSI6IjIgV2hlZWwtRHJpdmUiLCJnYU1vZGVsWWVhciI6IjIwMjYiLCJwcmljZSI6MjU2NDksImRvb3JzVGl0bGUiOiI1IERvb3JzIiwiZnVlbFR5cGUiOiJFbGVjdHJpYyIsImZ1ZWxUaXRsZSI6IjQ5a1doIn0=&name=e%20Vitara%20Motion&vmff=ZSBWSVRBUkEgNDlrV2ggTU9USU9O&mileage=14000&initialRental=1&price=25649&customerType=Business&grIm=aHR0cHM6Ly9pbWFnZXMtbGl2ZS5zdXp1a2kuemx0aHVuZGVyLm5ldC93aGl0ZV92b2lkX3N1enVraS9zdXp1a2kvZXZpdGFyYS8yMDI1LzUxOGU4OWE0OTYzZjg4YmUvODhlNTY4ZWNmNTE0YTA0ZWU2MDRiYzQ1NDgwYWZmNGQ0YTQ3ZTM3N185Njl4NjY3LnBuZw%3D%3D&exteriorColour=Land%20Breeze%20Green%20Pearl%20Metallic&capCode=SIEV00MOT5EE%20A&transmission=Automatic&capcode=U0lFVjAwTU9UNUVFIEE=&capid=&isRedirectFromFinance=true&categ=none&model=e%20Vitara&firstPayment=429.04&monthlyPayment=429.07&noOfPayments=30&finalOptionalPayment=9206&cashPrice=25649.00&cashDeposit=4000&totalCredit=21649&totalPayable=25649&duration=30&apr=0&financeType=PCP&fixedRateInterest=0&excessMileageRate=9.6&purchaseFee=0&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNlbmQlMjB0byUyMGRlYWxlcg#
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
  1037 |     await page.getByRole("button", { name: "Review details" }).click();
  1038 |   });
  1039 |   
  1040 |   await allure.step("Click Review details", async () => {
  1041 |     await page.getByRole("button", { name: "Review details" }).first().click();
  1042 |   });
  1043 |   await allure.step("Verify Thank you message is displayed", async () => {
  1044 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  1045 |   });
  1046 | });
  1047 | test("Config - eVitara", async ({ page }) => {
  1048 |   await allure.epic("Finance");
  1049 |   await allure.feature("Calculating financing options");
  1050 |   await allure.severity(Severity.CRITICAL);
  1051 |   await allure.description("User is able to calculate financing - Swift");
  1052 |   await allure.owner("QA Team");
  1053 |   await allure.tag("smoke");
  1054 |   await page.goto(
  1055 |     "https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  1056 |   );
  1057 |   await acceptCookiesIfPresent(page);
  1058 |   
  1059 |   const configurator = page.locator('iframe[title="Configurator Form"]').contentFrame();
  1060 | 
  1061 |   await allure.step("Fill access code", async () => {
  1062 |     await configurator.getByRole("textbox").fill(process.env.CONFIGURATOR_CODE!);
  1063 |   });
  1064 |   await allure.step("Click Login", async () => {
  1065 |     await configurator.getByRole("button", { name: "Login" }).click();
  1066 |   });
  1067 |   const configureBtn = page
  1068 |   .locator('iframe[title="Configurator Form"]')
  1069 |   .contentFrame()
  1070 |   .getByRole("button", { name: "Configure" });
  1071 |   await page.evaluate(() => window.scrollBy(0, 500));
  1072 |   await allure.step("Click Configure", async () => {
  1073 |     await configureBtn.scrollIntoViewIfNeeded();
  1074 |     await expect(configureBtn).toBeVisible();
  1075 |     await expect(configureBtn).toBeEnabled();
  1076 |     await configureBtn.click();
  1077 |   });
  1078 |   await allure.step("Select colour", async () => {
  1079 |     await configurator.locator("#swatch_WA1").click();
  1080 |   });
  1081 |   await allure.step("Click Summary", async () => {
  1082 |     await configurator.getByRole("button", { name: "Summary" }).click();
  1083 |   });
  1084 |   await allure.step("Click Finance Calculator", async () => {
  1085 |     await configurator.getByRole("button", { name: "Finance Calculator" }).click();
  1086 |   });
  1087 |   await allure.step("Select customer type Personal", async () => {
  1088 |     await page.waitForTimeout(300);
  1089 |     await page.locator("label").filter({ hasText: "Business" }).click();
  1090 |   });
  1091 |   await allure.step("Set monthly payments slider", async () => {
  1092 |     await page.waitForTimeout(300);
  1093 |     await page.getByRole("slider", { name: "How many monthly payments?" }).fill("30");
  1094 |   });
  1095 |   await allure.step("Set annual mileage slider", async () => {
  1096 |     await page.waitForTimeout(300);
  1097 |     await page.getByRole("slider", { name: "What's your annual mileage?" }).fill("14000");
  1098 |   });
  1099 |   await allure.step("Fill Deposit amount", async () => {
  1100 |     await page.waitForTimeout(300);
  1101 |     await page.getByRole("textbox", { name: "Deposit (Required)" }).fill("4000");
  1102 |   });
  1103 |   await allure.step("Click Calculate financing", async () => {
  1104 |     await page.waitForTimeout(300);
  1105 |     await page.getByRole("button", { name: "Calculate financing" }).click();
  1106 |   });
  1107 |   await allure.step("Click Submit to dealer", async () => {
  1108 |     await page.waitForTimeout(1000);
  1109 |     await page.getByRole("button", { name: "Submit to dealer" }).scrollIntoViewIfNeeded();
  1110 |     await page.getByRole("button", { name: "Submit to dealer" }).click();
  1111 |   });
  1112 |   await allure.step("Enter postcode or location", async () => {
  1113 |     await page.getByRole("searchbox", { name: "Postcode or location" }).fill("mk4 4ae");
  1114 |   });
  1115 |   await allure.step("Click search", async () => {
  1116 |     await page.getByRole("button", { name: "Search postcode or location" }).click();
  1117 |   });
  1118 |   await allure.step("Click Your details", async () => {
  1119 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1120 |   });
  1121 | 
  1122 |   //Personal details
  1123 |   const personalDetailsForm = new BusinessDetailsForm(page);
  1124 |   await personalDetailsForm.fillBusinessDetails();
  1125 | 
  1126 |   await allure.step("Fill Phone number", async () => {
  1127 |     await page.getByRole("textbox", { name: "Phone (required)" }).fill("022234324");
  1128 |   });
  1129 |   await allure.step("Accept Email opt in", async () => {
  1130 |     await page.getByRole("checkbox", { name: "Email" }).check();
  1131 |   });
  1132 |   await allure.step("Click Review details", async () => {
  1133 |     await page.getByRole("button", { name: "Review details" }).first().click();
  1134 |   });
  1135 |   
  1136 |   await allure.step("Click Review details", async () => {
> 1137 |     await page.getByRole("button", { name: "Review details" }).first().click();
       |                                                                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  1138 |   });
  1139 |   await allure.step("Verify Thank you message is displayed", async () => {
  1140 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  1141 |   });
  1142 | });
  1143 | test("Business Enquiry - 24 cars", async ({ page }) => {
  1144 |   await allure.epic("Business Enquiry");
  1145 |   await allure.feature("Sending business enquiry for 24 cars");
  1146 |   await allure.severity(Severity.CRITICAL);
  1147 |   await allure.description("User is able to send a business enquiry for 24 cars");
  1148 |   await allure.owner("QA Team");
  1149 |   await allure.tag("smoke");
  1150 |   await page.goto(
  1151 |     "https://staging-cars.test-suzuki.co.uk/business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  1152 |   );
  1153 |   await acceptCookiesIfPresent(page);
  1154 | 
  1155 |   await allure.step("Select dealer option", async () => {
  1156 |   await page.getByRole("radio", { name: "Up to 24 cars Your nearest" }).check();
  1157 | });
  1158 | await allure.step("Click Choose a Dealer", async () => {
  1159 |   await page.getByRole("button", { name: "Choose a Dealer" }).click();
  1160 | });
  1161 | await allure.step("Enter postcode or location", async () => {
  1162 |   await page.getByRole("searchbox", { name: "Postcode or location" }).fill("MK4 4AE");
  1163 | });
  1164 | await allure.step("Click search", async () => {
  1165 |   await page.getByRole("button", { name: "Search postcode or location" }).click();
  1166 | });
  1167 | await allure.step("Click Your details", async () => {
  1168 |   await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1169 | });
  1170 | 
  1171 | //Business details
  1172 | const businessDetailsForm = new BusinessDetailsForm(page);
  1173 | await businessDetailsForm.fillBusinessDetails();
  1174 | 
  1175 | await allure.step("Accept Email opt in", async () => {
  1176 |   await page.getByRole("checkbox", { name: "Email" }).check();
  1177 | });
  1178 | await allure.step("Click Review your enquiry", async () => {
  1179 |   await page.getByRole("button", { name: "Review your enquiry" }).click();
  1180 | });
  1181 | await allure.step("Click Send enquiry", async () => {
  1182 |   await page.getByRole("button", { name: "Send enquiry" }).click();
  1183 | });
  1184 | await allure.step("Verify Thank you message is displayed", async () => {
  1185 |   await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  1186 | });
  1187 | });
  1188 | 
  1189 | test("Business Enquiry - 25+ cars", async ({ page }) => {
  1190 |   await allure.epic("Business Enquiry");
  1191 |   await allure.feature("Sending business enquiry for 25+ cars");
  1192 |   await allure.severity(Severity.CRITICAL);
  1193 |   await allure.description("User is able to send a business enquiry for 25+ cars");
  1194 |   await allure.owner("QA Team");
  1195 |   await allure.tag("smoke");
  1196 |   await page.goto(
  1197 |     "https://staging-cars.test-suzuki.co.uk/business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  1198 |   );
  1199 |   await acceptCookiesIfPresent(page);
  1200 | 
  1201 |   await allure.step("Select dealer option", async () => {
  1202 |   await page.getByRole('radio', { name: '25+ cars The Suzuki buiness' }).check();
  1203 | });
  1204 | await allure.step("Click Choose a Dealer", async () => {
  1205 |   await page.getByRole("button", { name: "Choose a Dealer" }).click();
  1206 | });
  1207 | // await allure.step("Enter postcode or location", async () => {
  1208 | //   await page.getByRole("searchbox", { name: "Postcode or location" }).fill("MK4 4AE");
  1209 | // });
  1210 | // await allure.step("Click search", async () => {
  1211 | //   await page.getByRole("button", { name: "Search postcode or location" }).click();
  1212 | // });
  1213 | // await allure.step("Click Your details", async () => {
  1214 | //   await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1215 | // });
  1216 | 
  1217 | //Business details
  1218 | const businessDetailsForm = new BusinessDetailsForm(page);
  1219 | await businessDetailsForm.fillBusinessDetails();
  1220 | 
  1221 | await allure.step("Accept Email opt in", async () => {
  1222 |   await page.getByRole("checkbox", { name: "Email" }).check();
  1223 | });
  1224 | await allure.step("Click Review your enquiry", async () => {
  1225 |   await page.getByRole("button", { name: "Review your enquiry" }).click();
  1226 | });
  1227 | await allure.step("Click Send enquiry", async () => {
  1228 |   await page.getByRole("button", { name: "Send enquiry" }).click();
  1229 | });
  1230 | await allure.step("Verify Thank you message is displayed", async () => {
  1231 |   await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  1232 | });
  1233 | });
```