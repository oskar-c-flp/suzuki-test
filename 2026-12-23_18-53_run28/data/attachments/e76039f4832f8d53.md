# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Request a test drive - Vitara
- Location: tests\4W.spec.ts:340:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Your Details' }).nth(1)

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
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmQlMjB1cw
            - listitem [ref=e16]:
              - link "Book a Test Drive" [ref=e17] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwVGVzdCUyMERyaXZl
            - listitem [ref=e20]:
              - link "Book a Service" [ref=e21] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwU2VydmljZQ
            - listitem [ref=e24]:
              - link "Request a callback" [ref=e25] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-call-back/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwQ2FsbGJhY2s
                - generic [ref=e27]: Request a Callback
            - listitem [ref=e28]:
              - link "Request a brochure" [ref=e29] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwYnJvY2h1cmU
            - listitem [ref=e32]:
              - link "Finance Calculator" [ref=e33] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmFuY2UlMjBDYWxjdWxhdG9y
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
          - generic [ref=e59]:
            - generic [ref=e60]:
              - button "Back" [ref=e61] [cursor=pointer]
              - heading "Book a Test Drive" [level=1] [ref=e62]
              - paragraph [ref=e63]: Step 2 of 4
            - heading "Choose a dealer" [level=2] [ref=e64]
          - generic [ref=e65]:
            - generic [ref=e67]:
              - paragraph [ref=e71]: Let us help you find a Suzuki dealer convenient for you
              - generic [ref=e73]:
                - generic [ref=e74]:
                  - generic [ref=e75]:
                    - generic [ref=e76]: Postcode or location
                    - searchbox "Postcode or location" [ref=e77]: sw1w 0ny
                  - button "Search postcode or location" [active] [ref=e78] [cursor=pointer]
                - button "Use my location" [ref=e80] [cursor=pointer]
            - button "Your Details" [disabled] [ref=e85]
        - status [ref=e88]: There was an error with the request. Please try again later.
      - generic [ref=e92]:
        - paragraph
        - paragraph [ref=e93]:
          - strong [ref=e94]: "e Vitara 49kWh Motion Auto: £249 a month. 0% APR, 49-month PCP agreement. £4,350 customer deposit & £8,697 optional final payment. 8,000 miles per annum."
          - text: "HP finance also available. Credit subject to status, UK residents 18+, Suzuki Financial Services Ltd, No. 1 John Street, Callaghan Square, Cardiff, CF10 5PE. With Personal Contract Purchase (PCP) you have the option after you have paid all of the regular monthly repayments to: (1) Return the vehicle and not pay the Optional Final Repayment. In this example if the vehicle has exceeded 32,667 miles, a charge of 9.6p (including VAT at 20%) will apply per excess mile. If the vehicle is in good condition (fair wear and tear accepted) and has not exceeded 32,667 miles you will have nothing further to pay. (2) Pay the Optional Final Repayment to own the vehicle or (3) Part exchange the vehicle subject to settlement of your existing finance agreement; new finance agreements are subject to status. Excludes Channel Islands and Isle of Man Dealers. Valid from 1st January 2027 and 31st March 2027. Offers may be varied or withdrawn at any time."
        - paragraph [ref=e95]:
          - strong [ref=e96]: PCP end of contract options
          - text: "With Personal Contract Purchase (PCP) you have the option after you have paid all of the regular monthly repayments to: (1) Return the vehicle and not pay the Optional Final Repayment. In this example if the vehicle has exceeded 32,667 miles, a charge of 9.6p (including VAT at 20%) will apply per excess mile. If the vehicle is in good condition (fair wear and tear accepted) and has not exceeded 32,667 miles you will have nothing further to pay. (2) Pay the Optional Final Repayment to own the vehicle or (3) Part exchange the vehicle subject to settlement of your existing finance agreement; new finance agreements are subject to status."
        - paragraph [ref=e97]
        - paragraph [ref=e98]:
          - text: "*Offer applies to UK private retail customers purchasing and registering a new Suzuki from participating Dealers between 1st January 2027 until 31st March 2027. Excludes Channel Islands and Isle of Man Dealers. Offer cannot be used in conjunction with any other offer unless otherwise stated. Credit subject to status, UK residents 18+. This offer is subject to availability and Suzuki Financial Services Ltd reserves the right to withdraw or amend this offer without notice or prior warning. Suzuki Financial Services Ltd, part of Lloyds Banking Group, Suzuki Finance is a trading style of"
          - generic [ref=e99]: Suzuki Financial Services Ltd, No. 1 John Street, Callaghan Square, Cardiff, CF10 5PE
          - text: . All prices, specifications and offers correct at the time of being published. Offers may be varied or withdrawn at any time.
        - paragraph [ref=e100]
        - paragraph [ref=e101]:
          - strong [ref=e102]: "Last updated on: 1st January 2027"
      - button [ref=e104] [cursor=pointer]:
        - img "Back to Top" [ref=e105]
    - contentinfo [ref=e106]:
      - generic [ref=e107]:
        - paragraph [ref=e108]: Not finished? It's all here...
        - generic [ref=e109]:
          - button "Search for results" [ref=e110] [cursor=pointer]:
            - img "Search icon" [ref=e111]
          - searchbox "Search" [ref=e112]
        - generic [ref=e113]:
          - generic [ref=e114]: "Popular searches:"
          - list [ref=e115]:
            - listitem [ref=e116]:
              - link "Vitara" [ref=e117] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e119]:
              - link "Motability" [ref=e120] [cursor=pointer]:
                - /url: /search/?search=Motability&pageCount=1
            - listitem [ref=e122]:
              - link "Dealers" [ref=e123] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e125]:
              - link "Hybrid" [ref=e126] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e128]:
              - link "Contact" [ref=e129] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e131]:
              - link "Swift" [ref=e132] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
            - listitem [ref=e134]:
              - link "0% Car Finance" [ref=e135] [cursor=pointer]:
                - /url: /search/?search=0%25%20Car%20Finance&pageCount=1
            - listitem [ref=e137]:
              - link "Electric" [ref=e138] [cursor=pointer]:
                - /url: /search/?search=Electric&pageCount=1
      - generic [ref=e141]:
        - generic [ref=e142]:
          - generic [ref=e143]: Models
          - list [ref=e144]:
            - listitem [ref=e145]:
              - link "e Vitara" [ref=e146] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PWUlMjBWaXRhcmE
            - listitem [ref=e147]:
              - link "Swift" [ref=e148] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3aWZ0
            - listitem [ref=e149]:
              - link "S-Cross" [ref=e150] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVMtQ3Jvc3M
            - listitem [ref=e151]:
              - link "Vitara" [ref=e152] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVZpdGFyYQ
            - listitem [ref=e153]:
              - link "Across" [ref=e154] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/across/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFjcm9zcw
            - listitem [ref=e155]:
              - link "Ignis" [ref=e156] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/ignis/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUlnbmlz
            - listitem [ref=e157]:
              - link "Swace" [ref=e158] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swace/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3YWNl
            - listitem [ref=e159]:
              - link "Swift Sport" [ref=e160] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3aWZ0JTIwU3BvcnQ
            - listitem [ref=e161]:
              - link "Jimny" [ref=e162] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/jimny/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUppbW55
        - generic [ref=e163]:
          - generic [ref=e164]: About Suzuki
          - list [ref=e165]:
            - listitem [ref=e166]:
              - link "About Us" [ref=e167] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFib3V0JTIwVXM
            - listitem [ref=e168]:
              - link "Awards" [ref=e169] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/awards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUF3YXJkcw
            - listitem [ref=e170]:
              - link "Contact Us" [ref=e171] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbnRhY3QlMjBVcw
            - listitem [ref=e172]:
              - link "Careers" [ref=e173] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhcmVlcnM
            - listitem [ref=e174]:
              - link "Apprenticeships" [ref=e175] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFwcHJlbnRpY2VzaGlwcw
        - generic [ref=e176]:
          - generic [ref=e177]: Business
          - list [ref=e178]:
            - listitem [ref=e179]:
              - link "Company Car Driver" [ref=e180] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/company-car/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbXBhbnklMjBDYXIlMjBEcml2ZXI
            - listitem [ref=e181]:
              - link "Fleet Managers" [ref=e182] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/fleet-manager/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZsZWV0JTIwTWFuYWdlcnM
            - listitem [ref=e183]:
              - link "Driving Instructors" [ref=e184] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/driving-school-programme/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PURyaXZpbmclMjBJbnN0cnVjdG9ycw
            - listitem [ref=e185]:
              - link "Suzuki Dealer Franchise" [ref=e186] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/franchised-suzuki-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSUyMERlYWxlciUyMEZyYW5jaGlzZQ
        - generic [ref=e187]:
          - generic [ref=e188]: Owners
          - list [ref=e189]:
            - listitem [ref=e190]:
              - link "Book a Service" [ref=e191] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwU2VydmljZQ
            - listitem [ref=e192]:
              - link "Suzuki Servicing" [ref=e193] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/servicing/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSUyMFNlcnZpY2luZw
            - listitem [ref=e194]:
              - link "Handbooks" [ref=e195] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/using-your-car/owners-handbooks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUhhbmRib29rcw
        - generic [ref=e196]:
          - generic [ref=e197]: Suzuki Global
          - list [ref=e198]:
            - listitem [ref=e199]:
              - link "Bikes" [ref=e200] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJpa2Vz
            - listitem [ref=e201]:
              - link "ATV" [ref=e202] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFUVg
            - listitem [ref=e203]:
              - link "Marine" [ref=e204] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1hcmluZQ
        - generic [ref=e205]:
          - generic [ref=e206]: Useful Information
          - list [ref=e207]:
            - listitem [ref=e208]:
              - link "Privacy Policy" [ref=e209] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVByaXZhY3klMjBQb2xpY3k
            - listitem [ref=e210]:
              - link "Cookie Policy" [ref=e211] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvb2tpZSUyMFBvbGljeQ
            - listitem [ref=e212]:
              - link "Quality Policy" [ref=e213] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVF1YWxpdHklMjBQb2xpY3k
            - listitem [ref=e214]:
              - link "Legal" [ref=e215] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUxlZ2Fs
            - listitem [ref=e216]:
              - link "Section 172 Statement" [ref=e217] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNlY3Rpb24lMjAxNzIlMjBTdGF0ZW1lbnQ
            - listitem [ref=e218]:
              - link "Tax Strategy" [ref=e219] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVRheCUyMFN0cmF0ZWd5
            - listitem [ref=e220]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e221] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh1bWFuJTIwVHJhZmZpY2tpbmclMjBTdGF0ZW1lbnQ
                - text: Human Trafficking Statement
            - listitem [ref=e222]:
              - link "Certificate of Conformity" [ref=e223] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNlcnRpZmljYXRlJTIwb2YlMjBDb25mb3JtaXR5
            - listitem [ref=e224]:
              - link "Sitemap" [ref=e225] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNpdGVtYXA
            - listitem [ref=e226]:
              - link "Manage Cookies" [ref=e227] [cursor=pointer]:
                - /url: /request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - generic [ref=e228]:
          - generic [ref=e229]: Motability
          - list [ref=e230]:
            - listitem [ref=e231]:
              - link "What is Motability" [ref=e232] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/what-is-motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVdoYXQlMjBpcyUyME1vdGFiaWxpdHk
            - listitem [ref=e233]:
              - link "Motability Offers" [ref=e234] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1vdGFiaWxpdHklMjBPZmZlcnM
        - generic [ref=e235]:
          - generic [ref=e236]: Categories
          - list [ref=e237]:
            - listitem [ref=e238]:
              - link "Electric Cars" [ref=e239] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/electric-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUVsZWN0cmljJTIwQ2Fycw
            - listitem [ref=e240]:
              - link "SUV Cars" [ref=e241] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/suv-crossovers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNVViUyMENhcnM
            - listitem [ref=e242]:
              - link "Small Cars" [ref=e243] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/small-hatchbacks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNtYWxsJTIwQ2Fycw
            - listitem [ref=e244]:
              - link "Hybrid Cars" [ref=e245] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh5YnJpZCUyMENhcnM
            - listitem [ref=e246]:
              - link "City Cars" [ref=e247] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/city-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNpdHklMjBDYXJz
            - listitem [ref=e248]:
              - link "Automatic Cars" [ref=e249] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/automatic-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUF1dG9tYXRpYyUyMENhcnM
            - listitem [ref=e250]:
              - link "Family Cars" [ref=e251] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/family-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZhbWlseSUyMENhcnM
            - listitem [ref=e252]:
              - link "Plug-In Hybrid Cars" [ref=e253] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/plug-in-hybrid-electric-vehicles/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVBsdWctSW4lMjBIeWJyaWQlMjBDYXJz
            - listitem [ref=e254]:
              - link "AllGrip" [ref=e255] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/allgrip/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFsbEdyaXA
        - generic [ref=e256]:
          - generic [ref=e257]: Get your Suzuki
          - list [ref=e258]:
            - listitem [ref=e259]:
              - link "Request a Brochure" [ref=e260] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwQnJvY2h1cmU
            - listitem [ref=e261]:
              - link "Find us" [ref=e262] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmQlMjB1cw
            - listitem [ref=e263]:
              - link "Request A Test Drive" [ref=e264] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBBJTIwVGVzdCUyMERyaXZl
            - listitem [ref=e265]:
              - link "Car Configurator" [ref=e266] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhciUyMENvbmZpZ3VyYXRvcg
            - listitem [ref=e267]:
              - link "Finance Calculator" [ref=e268] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9Qm9vayUyMEElMjBUZXN0JTIwRHJpdmUlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmFuY2UlMjBDYWxjdWxhdG9y
        - generic [ref=e269]:
          - generic [ref=e270]: Suzuki on social media
          - generic [ref=e271]:
            - link "Visit our Facebook page (opens in new tab)" [ref=e272] [cursor=pointer]:
              - /url: http://facebook.com/suzukicarsuk/
            - link "Visit our X (formerly Twitter) page (opens in new tab)" [ref=e273] [cursor=pointer]:
              - /url: http://twitter.com/SuzukiCarsUK
            - link "Visit our Instagram page (opens in new tab)" [ref=e274] [cursor=pointer]:
              - /url: https://instagram.com/suzukicarsuk
            - link "Visit our YouTube page (opens in new tab)" [ref=e275] [cursor=pointer]:
              - /url: https://www.youtube.com/user/SuzukiCarsUK
      - list "Legal and policy links" [ref=e276]:
        - listitem [ref=e277]:
          - link "Quality Policy" [ref=e278] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e279]:
          - link "Human Trafficking Statement" [ref=e280] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e281]:
          - link "Manage Cookies" [ref=e282] [cursor=pointer]:
            - /url: /request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - listitem [ref=e283]:
          - link "Sitemap" [ref=e284] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e285] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e286]
  - alert [ref=e287]
  - generic: ...
```

# Test source

```ts
  278 | });
  279 | 
  280 | test("Request a test drive - e Vitara", async ({ page }) => {
  281 |   await allure.epic("Test Drive");
  282 |   await allure.feature("Requesting test drive");
  283 |   await allure.severity(Severity.CRITICAL);
  284 |   await allure.description(
  285 |     "User is able to succesfully request a test drive - e Vitara",
  286 |   );
  287 |   await allure.owner("QA Team");
  288 |   await allure.tag("smoke");
  289 |   await page.goto(
  290 |     "https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  291 |   );
  292 |   await acceptCookiesIfPresent(page);
  293 | 
  294 |   await allure.step("Select customer type Motability", async () => {
  295 |     await page.getByRole("radio", { name: "Customer type Motability" }).check();
  296 |   });
  297 |   await allure.step("Select model - e Vitara", async () => {
  298 |     await page.locator(".styles_toggle__e0m3u > img").first().click();
  299 |   });
  300 |   await allure.step("Click Choose a Dealer", async () => {
  301 |     await page.getByRole("button", { name: "Choose a Dealer" }).click();
  302 |   });
  303 |   await allure.step("Enter postcode or location", async () => {
  304 |     await page
  305 |       .getByRole("searchbox", { name: "Postcode or location" })
  306 |       .fill("sw1w 0ny");
  307 |   });
  308 |   await allure.step("Click search", async () => {
  309 |     await page
  310 |       .getByRole("button", { name: "Search postcode or location" })
  311 |       .click();
  312 |   });
  313 |   await allure.step("Click Your Details", async () => {
  314 |     await page.getByRole("button", { name: "Your Details" }).nth(1).click();
  315 |   });
  316 |   
  317 |   //Motability details
  318 |   const motabilityDetailsForm = new MotabilityDetailsForm(page);
  319 |   await motabilityDetailsForm.fillMotabilityDetails();
  320 | 
  321 |   await allure.step("Email opt in", async () => {
  322 |     await page.getByRole("checkbox", { name: "Email" }).check();
  323 |   });
  324 |   await allure.step("Click Review booking", async () => {
  325 |     await page.getByRole("button", { name: "Review booking" }).first().click();
  326 |   });
  327 |   await allure.step("Click Confirm booking", async () => {
  328 |     await page.getByRole("button", { name: "Confirm booking" }).nth(1).click();
  329 |   });
  330 |   await allure.step(
  331 |     "Verify Booking confirmed heading is displayed",
  332 |     async () => {
  333 |       await expect(
  334 |         page.getByRole("heading", { name: "Booking confirmed" }),
  335 |       ).toBeVisible();
  336 |     },
  337 |   );
  338 | });
  339 | 
  340 | test("Request a test drive - Vitara", async ({ page }) => {
  341 |   await allure.epic("Test Drive");
  342 |   await allure.feature("Requesting test drive");
  343 |   await allure.severity(Severity.CRITICAL);
  344 |   await allure.description(
  345 |     "User is able to succesfully request a test drive - Vitara",
  346 |   );
  347 |   await allure.owner("QA Team");
  348 |   await allure.tag("smoke");
  349 |   await page.goto(
  350 |     "https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  351 |   );
  352 |   await acceptCookiesIfPresent(page);
  353 | 
  354 |   await allure.step("Select customer type Motability", async () => {
  355 |     await page.getByRole("radio", { name: "Customer type Motability" }).check();
  356 |   });
  357 |   await allure.step("Select model - Vitara", async () => {
  358 |     await page
  359 |       .locator(
  360 |         "label:nth-child(5) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
  361 |       )
  362 |       .click();
  363 |   });
  364 |   await allure.step("Click Choose a Dealer", async () => {
  365 |     await page.getByRole("button", { name: "Choose a Dealer" }).first().click();
  366 |   });
  367 |   await allure.step("Enter postcode or location", async () => {
  368 |     await page
  369 |       .getByRole("searchbox", { name: "Postcode or location" })
  370 |       .fill("sw1w 0ny");
  371 |   });
  372 |   await allure.step("Click search", async () => {
  373 |     await page
  374 |       .getByRole("button", { name: "Search postcode or location" })
  375 |       .click();
  376 |   });
  377 |   await allure.step("Click Your Details", async () => {
> 378 |     await page.getByRole("button", { name: "Your Details" }).nth(1).click();
      |                                                                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  379 |   });
  380 | 
  381 |   //Motability details
  382 |   const motabilityDetailsForm = new MotabilityDetailsForm(page);
  383 |   await motabilityDetailsForm.fillMotabilityDetails();
  384 | 
  385 |   await allure.step("Click Review booking", async () => {
  386 |     await page.getByRole("button", { name: "Review booking" }).first().click();
  387 |   });
  388 |   await allure.step("Click Confirm booking", async () => {
  389 |     await page.getByRole("button", { name: "Confirm booking" }).nth(1).click();
  390 |   });
  391 |   await allure.step(
  392 |     "Verify Booking confirmed heading is displayed",
  393 |     async () => {
  394 |       await expect(
  395 |         page.getByRole("heading", { name: "Booking confirmed" }),
  396 |       ).toBeVisible();
  397 |     },
  398 |   );
  399 | });
  400 | test("Request a test drive - 3 products", async ({ page }) => {
  401 |   await allure.epic("Test Drive");
  402 |   await allure.feature("Requesting test drive");
  403 |   await allure.severity(Severity.CRITICAL);
  404 |   await allure.description(
  405 |     "User is able to succesfully request a test drive - 3 products",
  406 |   );
  407 |   await allure.owner("QA Team");
  408 |   await allure.tag("smoke");
  409 |   await page.goto(
  410 |     "https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  411 |   );
  412 |   await acceptCookiesIfPresent(page);
  413 | 
  414 |   await allure.step("Select customer type Motability", async () => {
  415 |     await page.getByRole("radio", { name: "Customer type Motability" }).check();
  416 |   });
  417 |   await allure.step("Select 3 models", async () => {
  418 |     await page
  419 |       .locator(
  420 |         "label:nth-child(5) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
  421 |       )
  422 |       .click();
  423 |     await page.locator(".styles_toggle__e0m3u > img").first().click();
  424 |     await page
  425 |       .locator(
  426 |         "label:nth-child(3) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
  427 |       )
  428 |       .click();
  429 |   });
  430 |   await allure.step("Click Choose a Dealer", async () => {
  431 |     await page.getByRole("button", { name: "Choose a Dealer" }).click();
  432 |   });
  433 |   await allure.step("Enter postcode or location", async () => {
  434 |     await page
  435 |       .getByRole("searchbox", { name: "Postcode or location" })
  436 |       .fill("sw1w 0ny");
  437 |   });
  438 |   await allure.step("Click search", async () => {
  439 |     await page
  440 |       .getByRole("button", { name: "Search postcode or location" })
  441 |       .click();
  442 |   });
  443 |   await allure.step("Click Your Details", async () => {
  444 |     await page.getByRole("button", { name: "Your Details" }).nth(1).click();
  445 |   });
  446 | 
  447 |     //Motability details
  448 |   const motabilityDetailsForm = new MotabilityDetailsForm(page);
  449 |   await motabilityDetailsForm.fillMotabilityDetails();
  450 | 
  451 |   await allure.step("Email opt in", async () => {
  452 |     await page.getByRole("checkbox", { name: "Email" }).check();
  453 |   });
  454 |   await allure.step("Click Review booking", async () => {
  455 |     await page.getByRole("button", { name: "Review booking" }).first().click();
  456 |   });
  457 |   await allure.step("Click Confirm booking", async () => {
  458 |     await page.getByRole("button", { name: "Confirm booking" }).nth(1).click();
  459 |   });
  460 |   await allure.step(
  461 |     "Verify Booking confirmed heading is displayed",
  462 |     async () => {
  463 |       await expect(
  464 |         page.getByRole("heading", { name: "Booking confirmed" }),
  465 |       ).toBeVisible();
  466 |     },
  467 |   );
  468 | });
  469 | 
  470 | test("Find a dealer - Request a callback", async ({ page }) => {
  471 |   await allure.epic("Dealer");
  472 |   await allure.feature("Request a callback");
  473 |   await allure.severity(Severity.CRITICAL);
  474 |   await allure.description(
  475 |     "User is able to find a dealer and request a callback",
  476 |   );
  477 |   await allure.owner("QA Team");
  478 |   await allure.tag("smoke");
```