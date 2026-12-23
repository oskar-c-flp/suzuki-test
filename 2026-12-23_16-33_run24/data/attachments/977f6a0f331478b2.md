# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Config - VITARA
- Location: tests\4W.spec.ts:797:5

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
            - generic [ref=e63]: Your new Vitara Motion Mild Hybrid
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
                - iframe [ref=e104]:
                  - generic [ref=f15e2]:
                    - generic [ref=f15e3]:
                      - checkbox "I'm not a robot" [ref=f15e7]
                      - generic [ref=f15e9]: I'm not a robot
                    - generic [ref=f15e12]: reCAPTCHA
                - paragraph [ref=e105]: Recaptcha is required
            - button "Send enquiry" [disabled] [ref=e108]
        - status [ref=e111]: 6 locations found. Brayley Milton Keynes selected.
      - button "Send enquiry" [disabled] [ref=e113]
      - button [ref=e117] [cursor=pointer]:
        - img "Back to Top" [ref=e118]
    - contentinfo [ref=e119]:
      - generic [ref=e120]:
        - paragraph [ref=e121]: Not finished? It's all here...
        - generic [ref=e122]:
          - button "Search for results" [ref=e123] [cursor=pointer]:
            - img "Search icon" [ref=e124]
          - searchbox "Search" [ref=e125]
        - generic [ref=e126]:
          - generic [ref=e127]: "Popular searches:"
          - list [ref=e128]:
            - listitem [ref=e129]:
              - link "Vitara" [ref=e130] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e132]:
              - link "Motability" [ref=e133] [cursor=pointer]:
                - /url: /search/?search=Motability&pageCount=1
            - listitem [ref=e135]:
              - link "Dealers" [ref=e136] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e138]:
              - link "Hybrid" [ref=e139] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e141]:
              - link "Contact" [ref=e142] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e144]:
              - link "Swift" [ref=e145] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
            - listitem [ref=e147]:
              - link "0% Car Finance" [ref=e148] [cursor=pointer]:
                - /url: /search/?search=0%25%20Car%20Finance&pageCount=1
            - listitem [ref=e150]:
              - link "Electric" [ref=e151] [cursor=pointer]:
                - /url: /search/?search=Electric&pageCount=1
      - generic [ref=e154]:
        - generic [ref=e155]:
          - generic [ref=e156]: Models
          - list [ref=e157]:
            - listitem [ref=e158]:
              - link "e Vitara" [ref=e159] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1lJTIwVml0YXJh
            - listitem [ref=e160]:
              - link "Swift" [ref=e161] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Td2lmdA
            - listitem [ref=e162]:
              - link "S-Cross" [ref=e163] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TLUNyb3Nz
            - listitem [ref=e164]:
              - link "Vitara" [ref=e165] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1WaXRhcmE
            - listitem [ref=e166]:
              - link "Across" [ref=e167] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/across/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BY3Jvc3M
            - listitem [ref=e168]:
              - link "Ignis" [ref=e169] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/ignis/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1JZ25pcw
            - listitem [ref=e170]:
              - link "Swace" [ref=e171] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swace/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Td2FjZQ
            - listitem [ref=e172]:
              - link "Swift Sport" [ref=e173] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Td2lmdCUyMFNwb3J0
            - listitem [ref=e174]:
              - link "Jimny" [ref=e175] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/jimny/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1KaW1ueQ
        - generic [ref=e176]:
          - generic [ref=e177]: About Suzuki
          - list [ref=e178]:
            - listitem [ref=e179]:
              - link "About Us" [ref=e180] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BYm91dCUyMFVz
            - listitem [ref=e181]:
              - link "Awards" [ref=e182] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/awards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Bd2FyZHM
            - listitem [ref=e183]:
              - link "Contact Us" [ref=e184] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Db250YWN0JTIwVXM
            - listitem [ref=e185]:
              - link "Careers" [ref=e186] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DYXJlZXJz
            - listitem [ref=e187]:
              - link "Apprenticeships" [ref=e188] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BcHByZW50aWNlc2hpcHM
        - generic [ref=e189]:
          - generic [ref=e190]: Business
          - list [ref=e191]:
            - listitem [ref=e192]:
              - link "Company Car Driver" [ref=e193] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/company-car/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Db21wYW55JTIwQ2FyJTIwRHJpdmVy
            - listitem [ref=e194]:
              - link "Fleet Managers" [ref=e195] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/fleet-manager/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GbGVldCUyME1hbmFnZXJz
            - listitem [ref=e196]:
              - link "Driving Instructors" [ref=e197] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/driving-school-programme/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Ecml2aW5nJTIwSW5zdHJ1Y3RvcnM
            - listitem [ref=e198]:
              - link "Suzuki Dealer Franchise" [ref=e199] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/franchised-suzuki-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TdXp1a2klMjBEZWFsZXIlMjBGcmFuY2hpc2U
        - generic [ref=e200]:
          - generic [ref=e201]: Owners
          - list [ref=e202]:
            - listitem [ref=e203]:
              - link "Book a Service" [ref=e204] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Cb29rJTIwYSUyMFNlcnZpY2U
            - listitem [ref=e205]:
              - link "Suzuki Servicing" [ref=e206] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/servicing/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TdXp1a2klMjBTZXJ2aWNpbmc
            - listitem [ref=e207]:
              - link "Handbooks" [ref=e208] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/using-your-car/owners-handbooks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1IYW5kYm9va3M
        - generic [ref=e209]:
          - generic [ref=e210]: Suzuki Global
          - list [ref=e211]:
            - listitem [ref=e212]:
              - link "Bikes" [ref=e213] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1CaWtlcw
            - listitem [ref=e214]:
              - link "ATV" [ref=e215] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BVFY
            - listitem [ref=e216]:
              - link "Marine" [ref=e217] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1NYXJpbmU
        - generic [ref=e218]:
          - generic [ref=e219]: Useful Information
          - list [ref=e220]:
            - listitem [ref=e221]:
              - link "Privacy Policy" [ref=e222] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Qcml2YWN5JTIwUG9saWN5
            - listitem [ref=e223]:
              - link "Cookie Policy" [ref=e224] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Db29raWUlMjBQb2xpY3k
            - listitem [ref=e225]:
              - link "Quality Policy" [ref=e226] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1RdWFsaXR5JTIwUG9saWN5
            - listitem [ref=e227]:
              - link "Legal" [ref=e228] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1MZWdhbA
            - listitem [ref=e229]:
              - link "Section 172 Statement" [ref=e230] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TZWN0aW9uJTIwMTcyJTIwU3RhdGVtZW50
            - listitem [ref=e231]:
              - link "Tax Strategy" [ref=e232] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1UYXglMjBTdHJhdGVneQ
            - listitem [ref=e233]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e234] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1IdW1hbiUyMFRyYWZmaWNraW5nJTIwU3RhdGVtZW50
                - text: Human Trafficking Statement
            - listitem [ref=e235]:
              - link "Certificate of Conformity" [ref=e236] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DZXJ0aWZpY2F0ZSUyMG9mJTIwQ29uZm9ybWl0eQ
            - listitem [ref=e237]:
              - link "Sitemap" [ref=e238] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TaXRlbWFw
            - listitem [ref=e239]:
              - link "Manage Cookies" [ref=e240] [cursor=pointer]:
                - /url: /send-to-dealer/?itemID=SIVI14MT15EPTM%20%203&gtm=eyJlbmdpbmVEaXNwbGFjZW1lbnQiOjEzNzMsImNPMkVtaXNzaW9ucyI6IjExOSIsIm1wZ1ZhbHVlIjoiNDcuOCIsImRyaXZldHJhaW5UaXRsZSI6IjItd2hlZWwgRHJpdmUiLCJwcmljZSI6MjI4MzQsImRvb3JzVGl0bGUiOiI1IERvb3JzIiwiZnVlbFR5cGUiOiJQZXRyb2wiLCJmdWVsVGl0bGUiOiIxLjQifQ==&name=Vitara%20Motion%20Mild%20Hybrid&vmff=Vml0YXJhIE1vdGlvbiBNaWxk&mileage=14000&initialRental=1&price=22834&customerType=Personal&grIm=aHR0cHM6Ly9pbWFnZXMtbGl2ZS5zdXp1a2kuemx0aHVuZGVyLm5ldC93aGl0ZV92b2lkX3N1enVraS9zdXp1a2kvdml0YXJhLzIwMjUvNTE4ZTg5YTQ5NjNmODhiZS9mODM0MGM1ODQwNzNmYjE2ODhmNDRiNWRkNmJjYzkyZjFjNzIxNzEwXzk2OXg2NjcucG5n&exteriorColour=Solar%20Yellow%20%2F%20Cosmic%20Black&capCode=SIVI14MT15EPTM%20%203&transmission=6-Speed%20Manual&capcode=U0lWSTE0TVQxNUVQVE0gIDM=&capid=&isRedirectFromFinance=true&categ=none&model=Vitara&monthlyPayment=411.88&noOfPayments=30&finalOptionalPayment=9997&cashPrice=22834.00&cashDeposit=4000&totalCredit=18834&totalPayable=25941.52&duration=30&apr=8.9&financeType=PCP&fixedRateInterest=8.53&excessMileageRate=4.8&purchaseFee=10&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwQ29uZmlndXJhdG9yJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TZW5kJTIwdG8lMjBkZWFsZXI#
        - generic [ref=e241]:
          - generic [ref=e242]: Motability
          - list [ref=e243]:
            - listitem [ref=e244]:
              - link "What is Motability" [ref=e245] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/what-is-motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1XaGF0JTIwaXMlMjBNb3RhYmlsaXR5
            - listitem [ref=e246]:
              - link "Motability Offers" [ref=e247] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1Nb3RhYmlsaXR5JTIwT2ZmZXJz
        - generic [ref=e248]:
          - generic [ref=e249]: Categories
          - list [ref=e250]:
            - listitem [ref=e251]:
              - link "Electric Cars" [ref=e252] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/electric-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1FbGVjdHJpYyUyMENhcnM
            - listitem [ref=e253]:
              - link "SUV Cars" [ref=e254] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/suv-crossovers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TVVYlMjBDYXJz
            - listitem [ref=e255]:
              - link "Small Cars" [ref=e256] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/small-hatchbacks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TbWFsbCUyMENhcnM
            - listitem [ref=e257]:
              - link "Hybrid Cars" [ref=e258] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1IeWJyaWQlMjBDYXJz
            - listitem [ref=e259]:
              - link "City Cars" [ref=e260] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/city-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DaXR5JTIwQ2Fycw
            - listitem [ref=e261]:
              - link "Automatic Cars" [ref=e262] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/automatic-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BdXRvbWF0aWMlMjBDYXJz
            - listitem [ref=e263]:
              - link "Family Cars" [ref=e264] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/family-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GYW1pbHklMjBDYXJz
            - listitem [ref=e265]:
              - link "Plug-In Hybrid Cars" [ref=e266] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/plug-in-hybrid-electric-vehicles/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1QbHVnLUluJTIwSHlicmlkJTIwQ2Fycw
            - listitem [ref=e267]:
              - link "AllGrip" [ref=e268] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/allgrip/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1BbGxHcmlw
        - generic [ref=e269]:
          - generic [ref=e270]: Get your Suzuki
          - list [ref=e271]:
            - listitem [ref=e272]:
              - link "Request a Brochure" [ref=e273] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwYSUyMEJyb2NodXJl
            - listitem [ref=e274]:
              - link "Find us" [ref=e275] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GaW5kJTIwdXM
            - listitem [ref=e276]:
              - link "Request A Test Drive" [ref=e277] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1SZXF1ZXN0JTIwQSUyMFRlc3QlMjBEcml2ZQ
            - listitem [ref=e278]:
              - link "Car Configurator" [ref=e279] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1DYXIlMjBDb25maWd1cmF0b3I
            - listitem [ref=e280]:
              - link "Finance Calculator" [ref=e281] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U2VuZCUyMHRvJTIwRGVhbGVyJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1GaW5hbmNlJTIwQ2FsY3VsYXRvcg
        - generic [ref=e282]:
          - generic [ref=e283]: Suzuki on social media
          - generic [ref=e284]:
            - link "Visit our Facebook page (opens in new tab)" [ref=e285] [cursor=pointer]:
              - /url: http://facebook.com/suzukicarsuk/
            - link "Visit our X (formerly Twitter) page (opens in new tab)" [ref=e286] [cursor=pointer]:
              - /url: http://twitter.com/SuzukiCarsUK
            - link "Visit our Instagram page (opens in new tab)" [ref=e287] [cursor=pointer]:
              - /url: https://instagram.com/suzukicarsuk
            - link "Visit our YouTube page (opens in new tab)" [ref=e288] [cursor=pointer]:
              - /url: https://www.youtube.com/user/SuzukiCarsUK
      - list "Legal and policy links" [ref=e289]:
        - listitem [ref=e290]:
          - link "Quality Policy" [ref=e291] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e292]:
          - link "Human Trafficking Statement" [ref=e293] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e294]:
          - link "Manage Cookies" [ref=e295] [cursor=pointer]:
            - /url: /send-to-dealer/?itemID=SIVI14MT15EPTM%20%203&gtm=eyJlbmdpbmVEaXNwbGFjZW1lbnQiOjEzNzMsImNPMkVtaXNzaW9ucyI6IjExOSIsIm1wZ1ZhbHVlIjoiNDcuOCIsImRyaXZldHJhaW5UaXRsZSI6IjItd2hlZWwgRHJpdmUiLCJwcmljZSI6MjI4MzQsImRvb3JzVGl0bGUiOiI1IERvb3JzIiwiZnVlbFR5cGUiOiJQZXRyb2wiLCJmdWVsVGl0bGUiOiIxLjQifQ==&name=Vitara%20Motion%20Mild%20Hybrid&vmff=Vml0YXJhIE1vdGlvbiBNaWxk&mileage=14000&initialRental=1&price=22834&customerType=Personal&grIm=aHR0cHM6Ly9pbWFnZXMtbGl2ZS5zdXp1a2kuemx0aHVuZGVyLm5ldC93aGl0ZV92b2lkX3N1enVraS9zdXp1a2kvdml0YXJhLzIwMjUvNTE4ZTg5YTQ5NjNmODhiZS9mODM0MGM1ODQwNzNmYjE2ODhmNDRiNWRkNmJjYzkyZjFjNzIxNzEwXzk2OXg2NjcucG5n&exteriorColour=Solar%20Yellow%20%2F%20Cosmic%20Black&capCode=SIVI14MT15EPTM%20%203&transmission=6-Speed%20Manual&capcode=U0lWSTE0TVQxNUVQVE0gIDM=&capid=&isRedirectFromFinance=true&categ=none&model=Vitara&monthlyPayment=411.88&noOfPayments=30&finalOptionalPayment=9997&cashPrice=22834.00&cashDeposit=4000&totalCredit=18834&totalPayable=25941.52&duration=30&apr=8.9&financeType=PCP&fixedRateInterest=8.53&excessMileageRate=4.8&purchaseFee=10&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwQ29uZmlndXJhdG9yJTIwJTdDJTIwU3V6dWtpJTIwQ2FycyUyMFVLJm5hdmlnYXRpb25fZWxlbWVudD1TZW5kJTIwdG8lMjBkZWFsZXI#
        - listitem [ref=e296]:
          - link "Sitemap" [ref=e297] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e298] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e299]
  - alert [ref=e300]: Send to Dealer | Suzuki Cars UK
  - generic: ...
```

# Test source

```ts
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
  797 | test("Config - VITARA", async ({ page }) => {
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
  820 |   .getByRole("button", { name: "Configure" });
  821 |   await page.evaluate(() => window.scrollBy(0, 500));
  822 |   await allure.step("Click Configure", async () => {
  823 |     await configureBtn.scrollIntoViewIfNeeded();
  824 |     await expect(configureBtn).toBeVisible();
  825 |     await expect(configureBtn).toBeEnabled();
  826 |     await configureBtn.click();
  827 |   });
  828 |   await allure.step("Select colour", async () => {
  829 |     await configurator.locator('#swatch_DBH').click();
  830 |   });
  831 |   await allure.step("Click Summary", async () => {
  832 |     await configurator.getByRole("button", { name: "Summary" }).click();
  833 |   });
  834 |   await allure.step("Click Finance Calculator", async () => {
  835 |     await configurator.getByRole("button", { name: "Finance Calculator" }).click();
  836 |   });
  837 |   await allure.step("Select customer type Personal", async () => {
  838 |     await page.waitForTimeout(300);
  839 |     await page.locator("label").filter({ hasText: "Personal" }).click();
  840 |   });
  841 |   await allure.step("Set monthly payments slider", async () => {
  842 |     await page.waitForTimeout(300);
  843 |     await page.getByRole("slider", { name: "How many monthly payments?" }).fill("30");
  844 |   });
  845 |   await allure.step("Set annual mileage slider", async () => {
  846 |     await page.waitForTimeout(300);
  847 |     await page.getByRole("slider", { name: "What's your annual mileage?" }).fill("14000");
  848 |   });
  849 |   await allure.step("Fill Deposit amount", async () => {
  850 |     await page.waitForTimeout(300);
  851 |     await page.getByRole("textbox", { name: "Deposit (Required)" }).fill("4000");
  852 |   });
  853 |   await allure.step("Click Calculate financing", async () => {
  854 |     await page.waitForTimeout(300);
  855 |     await page.getByRole("button", { name: "Calculate financing" }).click();
  856 |   });
  857 |   await allure.step("Click Submit to dealer", async () => {
  858 |     await page.waitForTimeout(1000);
  859 |     await page.getByRole("button", { name: "Submit to dealer" }).scrollIntoViewIfNeeded();
  860 |     await page.getByRole("button", { name: "Submit to dealer" }).click();
  861 |   });
  862 |   await allure.step("Enter postcode or location", async () => {
  863 |     await page.getByRole("searchbox", { name: "Postcode or location" }).fill("mk4 4ae");
  864 |   });
  865 |   await allure.step("Click search", async () => {
  866 |     await page.getByRole("button", { name: "Search postcode or location" }).click();
  867 |   });
  868 |   await allure.step("Click Your details", async () => {
  869 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  870 |   });
  871 | 
  872 |   //Personal details
  873 |   const personalDetailsForm = new PersonalDetailsForm(page);
  874 |   await personalDetailsForm.fillPersonalDetails();
  875 | 
  876 |   await allure.step("Fill Phone number", async () => {
  877 |     await page.getByRole("textbox", { name: "Phone (required)" }).fill("022234324");
  878 |   });
  879 |   await allure.step("Accept Email opt in", async () => {
  880 |     await page.getByRole("checkbox", { name: "Email" }).check();
  881 |   });
  882 |   await allure.step("Click Review details", async () => {
  883 |     await page.getByRole("button", { name: "Review details" }).first().click();
  884 |   });
  885 |   
  886 |   await allure.step("Click Review details", async () => {
> 887 |     await page.getByRole("button", { name: "Review details" }).first().click();
      |                                                                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  888 |   });
  889 |   await allure.step("Verify Thank you message is displayed", async () => {
  890 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  891 |   });
  892 | });
  893 | test("Config - SWIFT", async ({ page }) => {
  894 |   await allure.epic("Finance");
  895 |   await allure.feature("Calculating financing options");
  896 |   await allure.severity(Severity.CRITICAL);
  897 |   await allure.description("User is able to calculate financing - Swift");
  898 |   await allure.owner("QA Team");
  899 |   await allure.tag("smoke");
  900 |   await page.goto(
  901 |     "https://staging-cars.test-suzuki.co.uk/new-cars/swift/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  902 |   );
  903 |   await acceptCookiesIfPresent(page);
  904 |   
  905 |   const configurator = page.locator('iframe[title="Configurator Form"]').contentFrame();
  906 | 
  907 |   await allure.step("Fill access code", async () => {
  908 |     await configurator.getByRole("textbox").fill(process.env.CONFIGURATOR_CODE!);
  909 |   });
  910 |   await allure.step("Click Login", async () => {
  911 |     await configurator.getByRole("button", { name: "Login" }).click();
  912 |   });
  913 |   const configureBtn = page
  914 |   .locator('iframe[title="Configurator Form"]')
  915 |   .contentFrame()
  916 |   .getByRole("button", { name: "Configure" });
  917 |   await page.evaluate(() => window.scrollBy(0, 500));
  918 |   await allure.step("Click Configure", async () => {
  919 |     await configureBtn.scrollIntoViewIfNeeded();
  920 |     await expect(configureBtn).toBeVisible();
  921 |     await expect(configureBtn).toBeEnabled();
  922 |     await configureBtn.click();
  923 |   });
  924 |   await allure.step("Select colour", async () => {
  925 |     await configurator.locator("#swatch_D7Z").click();
  926 |   });
  927 |   await allure.step("Click Summary", async () => {
  928 |     await configurator.getByRole("button", { name: "Summary" }).click();
  929 |   });
  930 |   await allure.step("Click Finance Calculator", async () => {
  931 |     await configurator.getByRole("button", { name: "Finance Calculator" }).click();
  932 |   });
  933 |   await allure.step("Select customer type Personal", async () => {
  934 |     await page.waitForTimeout(300);
  935 |     await page.locator("label").filter({ hasText: "Business" }).click();
  936 |   });
  937 |   await allure.step("Set monthly payments slider", async () => {
  938 |     await page.waitForTimeout(300);
  939 |     await page.getByRole("slider", { name: "How many monthly payments?" }).fill("30");
  940 |   });
  941 |   await allure.step("Set annual mileage slider", async () => {
  942 |     await page.waitForTimeout(300);
  943 |     await page.getByRole("slider", { name: "What's your annual mileage?" }).fill("14000");
  944 |   });
  945 |   await allure.step("Fill Deposit amount", async () => {
  946 |     await page.waitForTimeout(300);
  947 |     await page.getByRole("textbox", { name: "Deposit (Required)" }).fill("4000");
  948 |   });
  949 |   await allure.step("Click Calculate financing", async () => {
  950 |     await page.waitForTimeout(300);
  951 |     await page.getByRole("button", { name: "Calculate financing" }).click();
  952 |   });
  953 |   await allure.step("Click Submit to dealer", async () => {
  954 |     await page.waitForTimeout(1000);
  955 |     await page.getByRole("button", { name: "Submit to dealer" }).scrollIntoViewIfNeeded();
  956 |     await page.getByRole("button", { name: "Submit to dealer" }).click();
  957 |   });
  958 |   await allure.step("Enter postcode or location", async () => {
  959 |     await page.getByRole("searchbox", { name: "Postcode or location" }).fill("mk4 4ae");
  960 |   });
  961 |   await allure.step("Click search", async () => {
  962 |     await page.getByRole("button", { name: "Search postcode or location" }).click();
  963 |   });
  964 |   await allure.step("Click Your details", async () => {
  965 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  966 |   });
  967 | 
  968 |   //Personal details
  969 |   const personalDetailsForm = new BusinessDetailsForm(page);
  970 |   await personalDetailsForm.fillBusinessDetails();
  971 | 
  972 |   await allure.step("Fill Phone number", async () => {
  973 |     await page.getByRole("textbox", { name: "Phone (required)" }).fill("022234324");
  974 |   });
  975 |   await allure.step("Accept Email opt in", async () => {
  976 |     await page.getByRole("checkbox", { name: "Email" }).check();
  977 |   });
  978 |   await allure.step("Click Review details", async () => {
  979 |     await page.getByRole("button", { name: "Review details" }).first().click();
  980 |   });
  981 |   
  982 |   await allure.step("Click Review details", async () => {
  983 |     await page.getByRole("button", { name: "Review details" }).first().click();
  984 |   });
  985 |   await allure.step("Verify Thank you message is displayed", async () => {
  986 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  987 |   });
```