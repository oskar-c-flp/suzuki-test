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
Error: locator.scrollIntoViewIfNeeded: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Submit to dealer' })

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
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmQlMjB1cw
            - listitem [ref=e16]:
              - link "Book a Test Drive" [ref=e17] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwVGVzdCUyMERyaXZl
            - listitem [ref=e20]:
              - link "Book a Service" [ref=e21] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwU2VydmljZQ
            - listitem [ref=e24]:
              - link "Request a callback" [ref=e25] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-call-back/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwQ2FsbGJhY2s
                - generic [ref=e27]: Request a Callback
            - listitem [ref=e28]:
              - link "Request a brochure" [ref=e29] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwYnJvY2h1cmU
            - listitem [ref=e32]:
              - link "Finance Calculator" [ref=e33] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmFuY2UlMjBDYWxjdWxhdG9y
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
      - navigation "Secondary site navigation" [ref=e56]:
        - generic [ref=e57]:
          - generic [ref=e58]: e VITARA
          - list [ref=e59]:
            - listitem [ref=e60]:
              - link "Overview" [ref=e61] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PSUyME92ZXJ2aWV3
            - listitem [ref=e62]:
              - link "Range & Charging" [ref=e63] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/range-and-charging/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJhbmdlJTIwJTI2JTIwQ2hhcmdpbmc
            - listitem [ref=e64]:
              - link "Colours & Styling" [ref=e65] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/colours-and-styling/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbG91cnMlMjAlMjYlMjBTdHlsaW5n
            - listitem [ref=e66]:
              - link "Configure" [ref=e67] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbmZpZ3VyZQ
            - listitem [ref=e68]:
              - link "Specs" [ref=e69] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/specs-performance/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNwZWNz
            - listitem [ref=e70]:
              - link "Finance & Offers" [ref=e71] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmFuY2UlMjAlMjYlMjBPZmZlcnM
          - generic [ref=e72]:
            - link "Test drive" [ref=e73] [cursor=pointer]:
              - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?v=ZSBWSVRBUkE=
            - button "Toggle dropdown menu" [ref=e75] [cursor=pointer]
      - generic [ref=e77]:
        - generic [ref=e78]:
          - paragraph [ref=e79]: CONFIGURE
          - heading "CALCULATE MONTHLY COST" [level=1] [ref=e80]
          - paragraph [ref=e82]: Calculate finance based on your configuration
        - generic [ref=e83]:
          - button "Back to configure" [ref=e84] [cursor=pointer]
          - generic [ref=e87]:
            - generic [ref=e88]:
              - img "e VITARA MOTION AUTOMATIC - 49kWh, Electric, Automatic, 2WD" [ref=e89]
              - generic [ref=e90]:
                - generic [ref=e91]: MOTION
                - generic [ref=e92]: 49kWh, Electric, Automatic, 2WD
                - generic [ref=e93]: "Configuration code:"
            - generic [ref=e94]:
              - generic [ref=e95]:
                - generic [ref=e96]: Base price
                - generic [ref=e97]: £24,999
              - generic [ref=e98]:
                - generic [ref=e99]: Added extras price
                - generic [ref=e100]: £650
              - generic [ref=e101]:
                - generic [ref=e102]: Total price
                - generic [ref=e103]: £25,649
        - form "Finance calculator" [ref=e104]:
          - generic [ref=e105]:
            - generic [ref=e106]:
              - radiogroup "Are you a Personal, Motability or Business Customer? (Required) More information about customer types" [ref=e107]:
                - generic [ref=e110]:
                  - generic [ref=e111]:
                    - text: Are you a Personal, Motability or Business Customer?*
                    - generic [ref=e112]: (Required)
                  - button "More information about customer types" [ref=e113] [cursor=pointer]
                - generic [ref=e115]:
                  - generic [ref=e116]:
                    - radio "Personal" [ref=e117]
                    - generic [ref=e118] [cursor=pointer]: Personal
                  - generic [ref=e120]:
                    - radio "Motability" [ref=e121]
                    - generic [ref=e122] [cursor=pointer]: Motability
                  - generic [ref=e124]:
                    - radio "Business" [checked] [ref=e125]
                    - generic [ref=e126] [cursor=pointer]: Business
                - status
              - generic [ref=e128]:
                - generic [ref=e129]:
                  - generic [ref=e131]:
                    - text: Finance type
                    - generic [ref=e132]: "*"
                    - generic [ref=e133]: (Required)
                  - button "Finance type more info" [ref=e134]
                - combobox "Finance type (Required) Personal Contract Purchase" [ref=e136] [cursor=pointer]: Personal Contract Purchase
            - paragraph [ref=e140]: Personal Contract Purchase (PCP) is a finance plan that allows you to spread the cost of the car by making monthly payments over an agreed term, with a large proportion of the amount you repay deferred into an optional final repayment.
            - generic [ref=e141]:
              - group [ref=e142]:
                - generic [ref=e143]:
                  - generic [ref=e144]: How many monthly payments?
                  - button "More information" [ref=e145] [cursor=pointer]
                - slider "How many monthly payments?" [ref=e147]: "30"
                - generic [ref=e148]: How many monthly payments? value is currently 30. Minimum value is 25. Maximum value is 49.
                - generic [ref=e149]: Minimum value is 25. Maximum value is 49.
                - generic [ref=e150]: "25"
                - generic [ref=e151]: "30"
                - generic [ref=e152]: "49"
                - generic [ref=e153]: Value must be set
              - group [ref=e154]:
                - generic [ref=e155]:
                  - generic [ref=e156]: What's your annual mileage?
                  - button "More information" [ref=e157] [cursor=pointer]
                - slider "What's your annual mileage?" [ref=e159]: "14000"
                - generic [ref=e160]: What's your annual mileage? value is currently 14000. Minimum value is 6000. Maximum value is 24000.
                - generic [ref=e161]: Minimum value is 6000. Maximum value is 24000.
                - generic [ref=e162]: 6,000
                - generic [ref=e163]: 14,000
                - generic [ref=e164]: 24,000
                - generic [ref=e165]: Value must be set
              - generic [ref=e166]:
                - group "Quote using your preferred deposit or monthly payment? (required) Quote preference information" [ref=e168]:
                  - generic [ref=e171]:
                    - generic [ref=e172]:
                      - text: Quote using your preferred deposit or monthly payment?*
                      - generic [ref=e173]: (required)
                    - button "Quote preference information" [ref=e174] [cursor=pointer]
                  - generic [ref=e176]:
                    - generic [ref=e177] [cursor=pointer]:
                      - radio "Monthly Payment" [ref=e178]
                      - generic [ref=e179]: Monthly Payment
                    - generic [ref=e180] [cursor=pointer]:
                      - radio "Deposit" [checked] [ref=e181]
                      - generic [ref=e182]: Deposit
                - generic [ref=e184]:
                  - generic [ref=e185]:
                    - generic [ref=e187]:
                      - text: Deposit*
                      - generic [ref=e188]: (Required)
                    - button "Deposit amount information" [ref=e189] [cursor=pointer]
                  - generic [ref=e191]:
                    - generic [ref=e192]: £
                    - textbox "Deposit (Required)" [ref=e193]:
                      - /placeholder: "0.00"
                      - text: 4,000
                  - generic [ref=e194]: "Deposit value entered: 4,000"
            - paragraph [ref=e195]: Adjust the deposit or monthly payment to explore finance options that suit your needs.
            - generic [ref=e197]:
              - button "Calculate financing" [active] [ref=e198] [cursor=pointer]
              - link "Compare PCP, HP & PCH" [ref=e200] [cursor=pointer]:
                - /url: https://staging-cdn.test-suzuki.co.uk/stage-suzuki-gb/xzddv03q/suzuki-finance-product-guide-cars.pdf
            - alert [ref=e204]: We apologize, but we were unable to process your request at this time due to a server error. Please try again in a few moments.
        - generic [ref=e208]:
          - button [disabled] [ref=e209] [cursor=pointer]:
            - generic [ref=e210]: Print
          - button [disabled] [ref=e212]:
            - generic [ref=e213]: Submit to dealer
        - generic [ref=e216]:
          - paragraph [ref=e217]:
            - strong [ref=e218]: Suzuki Car Insurance
          - paragraph [ref=e219]: Find out how much car insurance would be on your new Suzuki. Click below for a quote for a flexible, comprehensive monthly subscription car insurance policy.
          - paragraph [ref=e220]:
            - link "Get a quote" [ref=e221] [cursor=pointer]:
              - /url: https://car-insurance.suzuki.co.uk/
          - paragraph [ref=e222]
          - paragraph [ref=e223]:
            - strong [ref=e224]: Terms of credit
            - text: "Credit is available to UK residents aged 18 years or over, subject to status, from Suzuki Finance, a trading style of Suzuki Financial Services Ltd, St. William House, Tresillian Terrace, Cardiff, CF10 5BH. With Personal Contract Purchase (PCP) you have the option after you have paid all of the regular monthly repayments to: (1) Return the vehicle and not pay the Optional Final Payment. If the vehicle has exceeded the maximum permitted mileage, a charge will apply per excess mile. If the vehicle is in good condition (fair wear and tear accepted) and has not exceeded the maximum permitted mileage you will have nothing further to pay. (2) Pay the Optional Final Repayment to own the vehicle or (3) Part exchange the vehicle subject to settlement of your existing finance agreement; new finance agreements are subject to status.Valid from 1st April 2026 until 30th June 2026."
            - strong [ref=e225]: Terms of hire
            - text: Personal and Business Contract hire is subject to status and approval, available to UK residents aged 18 and over. Contract Hire is provided by Suzuki Contract Hire, a trading style of Lex Autolease Limited, Heathside Park, Heathside Park Road, Stockport, SK3 0RB. If the vehicle exceeds the contract mileage, an excess mileage charge will apply. You will not own the vehicle and it should be returned to us in a condition that meets BVRLA ‘fair wear and tear’ guidelines, otherwise charges may apply. Lex Autolease Limited.
            - strong [ref=e226]: "Registered office: PO Box 3982, Chester, CH1 9XD"
            - strong [ref=e227]: .
      - generic [ref=e231]:
        - paragraph [ref=e232]:
          - strong [ref=e233]: T&Cs e Vitara 0% APR Finance;
          - text: Credit subject to status, UK residents 18+, Suzuki Financial Services Ltd, No. 1 John Street, Callaghan Square, Cardiff, CF10 5PE. Excludes Channel Islands and Isle of Man Dealers. Valid from 1st January 2027 and 31st March 2027. Offers may be varied or withdrawn at any time.
        - paragraph [ref=e234]:
          - strong [ref=e235]: "**e Vitara 49kWh Motion Auto: £249 a month. 0% APR, 49-month PCP agreement. £4,350 customer deposit & £8,697 optional final payment. 8,000 miles per annum"
          - text: ". HP finance also available. Credit subject to status, UK residents 18+, Suzuki Financial Services Ltd, No. 1 John Street, Callaghan Square, Cardiff, CF10 5PE. With Personal Contract Purchase (PCP) you have the option after you have paid all of the regular monthly repayments to: (1) Return the vehicle and not pay the Optional Final Repayment. In this example if the vehicle has exceeded 32,667 miles, a charge of 9.6p (including VAT at 20%) will apply per excess mile. If the vehicle is in good condition (fair wear and tear accepted) and has not exceeded 32,667 miles you will have nothing further to pay. (2) Pay the Optional Final Repayment to own the vehicle or (3) Part exchange the vehicle subject to settlement of your existing finance agreement; new finance agreements are subject to status. Excludes Channel Islands and Isle of Man Dealers. Valid from 1st January 2027 and 31st March 2027. Offers may be varied or withdrawn at any time."
      - button [ref=e237] [cursor=pointer]:
        - img "Back to Top" [ref=e238]
    - contentinfo [ref=e239]:
      - generic [ref=e240]:
        - paragraph [ref=e241]: Not finished? It's all here...
        - generic [ref=e242]:
          - button "Search for results" [ref=e243] [cursor=pointer]:
            - img "Search icon" [ref=e244]
          - searchbox "Search" [ref=e245]
        - generic [ref=e246]:
          - generic [ref=e247]: "Popular searches:"
          - list [ref=e248]:
            - listitem [ref=e249]:
              - link "Vitara" [ref=e250] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e252]:
              - link "Motability" [ref=e253] [cursor=pointer]:
                - /url: /search/?search=Motability&pageCount=1
            - listitem [ref=e255]:
              - link "Dealers" [ref=e256] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e258]:
              - link "Hybrid" [ref=e259] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e261]:
              - link "Contact" [ref=e262] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e264]:
              - link "Swift" [ref=e265] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
            - listitem [ref=e267]:
              - link "0% Car Finance" [ref=e268] [cursor=pointer]:
                - /url: /search/?search=0%25%20Car%20Finance&pageCount=1
            - listitem [ref=e270]:
              - link "Electric" [ref=e271] [cursor=pointer]:
                - /url: /search/?search=Electric&pageCount=1
      - generic [ref=e274]:
        - generic [ref=e275]:
          - generic [ref=e276]: Models
          - list [ref=e277]:
            - listitem [ref=e278]:
              - link "e Vitara" [ref=e279] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PWUlMjBWaXRhcmE
            - listitem [ref=e280]:
              - link "Swift" [ref=e281] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3aWZ0
            - listitem [ref=e282]:
              - link "S-Cross" [ref=e283] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVMtQ3Jvc3M
            - listitem [ref=e284]:
              - link "Vitara" [ref=e285] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVZpdGFyYQ
            - listitem [ref=e286]:
              - link "Across" [ref=e287] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/across/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFjcm9zcw
            - listitem [ref=e288]:
              - link "Ignis" [ref=e289] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/ignis/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUlnbmlz
            - listitem [ref=e290]:
              - link "Swace" [ref=e291] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swace/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3YWNl
            - listitem [ref=e292]:
              - link "Swift Sport" [ref=e293] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3aWZ0JTIwU3BvcnQ
            - listitem [ref=e294]:
              - link "Jimny" [ref=e295] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/jimny/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUppbW55
        - generic [ref=e296]:
          - generic [ref=e297]: About Suzuki
          - list [ref=e298]:
            - listitem [ref=e299]:
              - link "About Us" [ref=e300] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFib3V0JTIwVXM
            - listitem [ref=e301]:
              - link "Awards" [ref=e302] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/awards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUF3YXJkcw
            - listitem [ref=e303]:
              - link "Contact Us" [ref=e304] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbnRhY3QlMjBVcw
            - listitem [ref=e305]:
              - link "Careers" [ref=e306] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhcmVlcnM
            - listitem [ref=e307]:
              - link "Apprenticeships" [ref=e308] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFwcHJlbnRpY2VzaGlwcw
        - generic [ref=e309]:
          - generic [ref=e310]: Business
          - list [ref=e311]:
            - listitem [ref=e312]:
              - link "Company Car Driver" [ref=e313] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/company-car/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbXBhbnklMjBDYXIlMjBEcml2ZXI
            - listitem [ref=e314]:
              - link "Fleet Managers" [ref=e315] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/fleet-manager/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZsZWV0JTIwTWFuYWdlcnM
            - listitem [ref=e316]:
              - link "Driving Instructors" [ref=e317] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/driving-school-programme/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PURyaXZpbmclMjBJbnN0cnVjdG9ycw
            - listitem [ref=e318]:
              - link "Suzuki Dealer Franchise" [ref=e319] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/franchised-suzuki-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSUyMERlYWxlciUyMEZyYW5jaGlzZQ
        - generic [ref=e320]:
          - generic [ref=e321]: Owners
          - list [ref=e322]:
            - listitem [ref=e323]:
              - link "Book a Service" [ref=e324] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwU2VydmljZQ
            - listitem [ref=e325]:
              - link "Suzuki Servicing" [ref=e326] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/servicing/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSUyMFNlcnZpY2luZw
            - listitem [ref=e327]:
              - link "Handbooks" [ref=e328] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/using-your-car/owners-handbooks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUhhbmRib29rcw
        - generic [ref=e329]:
          - generic [ref=e330]: Suzuki Global
          - list [ref=e331]:
            - listitem [ref=e332]:
              - link "Bikes" [ref=e333] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJpa2Vz
            - listitem [ref=e334]:
              - link "ATV" [ref=e335] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFUVg
            - listitem [ref=e336]:
              - link "Marine" [ref=e337] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1hcmluZQ
        - generic [ref=e338]:
          - generic [ref=e339]: Useful Information
          - list [ref=e340]:
            - listitem [ref=e341]:
              - link "Privacy Policy" [ref=e342] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVByaXZhY3klMjBQb2xpY3k
            - listitem [ref=e343]:
              - link "Cookie Policy" [ref=e344] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvb2tpZSUyMFBvbGljeQ
            - listitem [ref=e345]:
              - link "Quality Policy" [ref=e346] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVF1YWxpdHklMjBQb2xpY3k
            - listitem [ref=e347]:
              - link "Legal" [ref=e348] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUxlZ2Fs
            - listitem [ref=e349]:
              - link "Section 172 Statement" [ref=e350] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNlY3Rpb24lMjAxNzIlMjBTdGF0ZW1lbnQ
            - listitem [ref=e351]:
              - link "Tax Strategy" [ref=e352] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVRheCUyMFN0cmF0ZWd5
            - listitem [ref=e353]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e354] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh1bWFuJTIwVHJhZmZpY2tpbmclMjBTdGF0ZW1lbnQ
                - text: Human Trafficking Statement
            - listitem [ref=e355]:
              - link "Certificate of Conformity" [ref=e356] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNlcnRpZmljYXRlJTIwb2YlMjBDb25mb3JtaXR5
            - listitem [ref=e357]:
              - link "Sitemap" [ref=e358] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNpdGVtYXA
            - listitem [ref=e359]:
              - link "Manage Cookies" [ref=e360] [cursor=pointer]:
                - /url: /new-cars/e-vitara/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - generic [ref=e361]:
          - generic [ref=e362]: Motability
          - list [ref=e363]:
            - listitem [ref=e364]:
              - link "What is Motability" [ref=e365] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/what-is-motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVdoYXQlMjBpcyUyME1vdGFiaWxpdHk
            - listitem [ref=e366]:
              - link "Motability Offers" [ref=e367] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1vdGFiaWxpdHklMjBPZmZlcnM
        - generic [ref=e368]:
          - generic [ref=e369]: Categories
          - list [ref=e370]:
            - listitem [ref=e371]:
              - link "Electric Cars" [ref=e372] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/electric-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUVsZWN0cmljJTIwQ2Fycw
            - listitem [ref=e373]:
              - link "SUV Cars" [ref=e374] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/suv-crossovers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNVViUyMENhcnM
            - listitem [ref=e375]:
              - link "Small Cars" [ref=e376] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/small-hatchbacks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNtYWxsJTIwQ2Fycw
            - listitem [ref=e377]:
              - link "Hybrid Cars" [ref=e378] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh5YnJpZCUyMENhcnM
            - listitem [ref=e379]:
              - link "City Cars" [ref=e380] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/city-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNpdHklMjBDYXJz
            - listitem [ref=e381]:
              - link "Automatic Cars" [ref=e382] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/automatic-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUF1dG9tYXRpYyUyMENhcnM
            - listitem [ref=e383]:
              - link "Family Cars" [ref=e384] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/family-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZhbWlseSUyMENhcnM
            - listitem [ref=e385]:
              - link "Plug-In Hybrid Cars" [ref=e386] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/plug-in-hybrid-electric-vehicles/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVBsdWctSW4lMjBIeWJyaWQlMjBDYXJz
            - listitem [ref=e387]:
              - link "AllGrip" [ref=e388] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/allgrip/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFsbEdyaXA
        - generic [ref=e389]:
          - generic [ref=e390]: Get your Suzuki
          - list [ref=e391]:
            - listitem [ref=e392]:
              - link "Request a Brochure" [ref=e393] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwQnJvY2h1cmU
            - listitem [ref=e394]:
              - link "Find us" [ref=e395] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmQlMjB1cw
            - listitem [ref=e396]:
              - link "Request A Test Drive" [ref=e397] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBBJTIwVGVzdCUyMERyaXZl
            - listitem [ref=e398]:
              - link "Car Configurator" [ref=e399] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhciUyMENvbmZpZ3VyYXRvcg
            - listitem [ref=e400]:
              - link "Finance Calculator" [ref=e401] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmFuY2UlMjBDYWxjdWxhdG9y
        - generic [ref=e402]:
          - generic [ref=e403]: Suzuki on social media
          - generic [ref=e404]:
            - link "Visit our Facebook page (opens in new tab)" [ref=e405] [cursor=pointer]:
              - /url: http://facebook.com/suzukicarsuk/
            - link "Visit our X (formerly Twitter) page (opens in new tab)" [ref=e406] [cursor=pointer]:
              - /url: http://twitter.com/SuzukiCarsUK
            - link "Visit our Instagram page (opens in new tab)" [ref=e407] [cursor=pointer]:
              - /url: https://instagram.com/suzukicarsuk
            - link "Visit our YouTube page (opens in new tab)" [ref=e408] [cursor=pointer]:
              - /url: https://www.youtube.com/user/SuzukiCarsUK
      - list "Legal and policy links" [ref=e409]:
        - listitem [ref=e410]:
          - link "Quality Policy" [ref=e411] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e412]:
          - link "Human Trafficking Statement" [ref=e413] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e414]:
          - link "Manage Cookies" [ref=e415] [cursor=pointer]:
            - /url: /new-cars/e-vitara/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - listitem [ref=e416]:
          - link "Sitemap" [ref=e417] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e418] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e419]
  - alert [ref=e420]
  - generic: ...
```

# Test source

```ts
  1004 |   await allure.step("Set annual mileage slider", async () => {
  1005 |     await page.getByRole("slider", { name: "What's your annual mileage?" }).fill("14000");
  1006 |   });
  1007 |   await allure.step("Fill Deposit amount", async () => {
  1008 |     await page.getByRole("textbox", { name: "Deposit (Required)" }).fill("4000");
  1009 |   });
  1010 |   await allure.step("Click Calculate financing", async () => {
  1011 |     await page.getByRole("button", { name: "Calculate financing" }).click();
  1012 |   });
  1013 |   await allure.step("Click Submit to dealer", async () => {
  1014 |     await page.getByRole("button", { name: "Submit to dealer" }).click();
  1015 |   });
  1016 |   await allure.step("Enter postcode or location", async () => {
  1017 |     await page.getByRole("searchbox", { name: "Postcode or location" }).fill("mk4 4ae");
  1018 |   });
  1019 |   await allure.step("Click search", async () => {
  1020 |     await page.getByRole("button", { name: "Search postcode or location" }).click();
  1021 |   });
  1022 |   await allure.step("Click Your details", async () => {
  1023 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1024 |   });
  1025 | 
  1026 |   //Personal details
  1027 |   const personalDetailsForm = new BusinessDetailsForm(page);
  1028 |   await personalDetailsForm.fillBusinessDetails();
  1029 | 
  1030 |   await allure.step("Fill Phone number", async () => {
  1031 |     await page.getByRole("textbox", { name: "Phone (required)" }).fill("022234324");
  1032 |   });
  1033 |   await allure.step("Accept Email opt in", async () => {
  1034 |     await page.getByRole("checkbox", { name: "Email" }).check();
  1035 |   });
  1036 |   await allure.step("Click Review details", async () => {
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
  1088 |     await page.locator("label").filter({ hasText: "Business" }).click();
  1089 |   });
  1090 |   await allure.step("Set monthly payments slider", async () => {
  1091 |     await page.getByRole("slider", { name: "How many monthly payments?" }).fill("30");
  1092 |   });
  1093 |   await allure.step("Set annual mileage slider", async () => {
  1094 |     await page.getByRole("slider", { name: "What's your annual mileage?" }).fill("14000");
  1095 |   });
  1096 |   await allure.step("Fill Deposit amount", async () => {
  1097 |     await page.getByRole("textbox", { name: "Deposit (Required)" }).fill("4000");
  1098 |   });
  1099 |   await allure.step("Click Calculate financing", async () => {
  1100 |     await page.getByRole("button", { name: "Calculate financing" }).click();
  1101 |   });
  1102 |   await allure.step("Click Submit to dealer", async () => {
  1103 |     await page.waitForTimeout(1000);
> 1104 |     await page.getByRole("button", { name: "Submit to dealer" }).scrollIntoViewIfNeeded();
       |                                                                  ^ Error: locator.scrollIntoViewIfNeeded: Test timeout of 30000ms exceeded.
  1105 |     await page.getByRole("button", { name: "Submit to dealer" }).click();
  1106 |   });
  1107 |   await allure.step("Enter postcode or location", async () => {
  1108 |     await page.getByRole("searchbox", { name: "Postcode or location" }).fill("mk4 4ae");
  1109 |   });
  1110 |   await allure.step("Click search", async () => {
  1111 |     await page.getByRole("button", { name: "Search postcode or location" }).click();
  1112 |   });
  1113 |   await allure.step("Click Your details", async () => {
  1114 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1115 |   });
  1116 | 
  1117 |   //Personal details
  1118 |   const personalDetailsForm = new BusinessDetailsForm(page);
  1119 |   await personalDetailsForm.fillBusinessDetails();
  1120 | 
  1121 |   await allure.step("Fill Phone number", async () => {
  1122 |     await page.getByRole("textbox", { name: "Phone (required)" }).fill("022234324");
  1123 |   });
  1124 |   await allure.step("Accept Email opt in", async () => {
  1125 |     await page.getByRole("checkbox", { name: "Email" }).check();
  1126 |   });
  1127 |   await allure.step("Click Review details", async () => {
  1128 |     await page.getByRole("button", { name: "Review details" }).click();
  1129 |   });
  1130 |   
  1131 |   await allure.step("Click Review details", async () => {
  1132 |     await page.getByRole("button", { name: "Review details" }).first().click();
  1133 |   });
  1134 |   await allure.step("Verify Thank you message is displayed", async () => {
  1135 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  1136 |   });
  1137 | });
  1138 | test("Business Enquiry - 24 cars", async ({ page }) => {
  1139 |   await allure.epic("Business Enquiry");
  1140 |   await allure.feature("Sending business enquiry for 24 cars");
  1141 |   await allure.severity(Severity.CRITICAL);
  1142 |   await allure.description("User is able to send a business enquiry for 24 cars");
  1143 |   await allure.owner("QA Team");
  1144 |   await allure.tag("smoke");
  1145 |   await page.goto(
  1146 |     "https://staging-cars.test-suzuki.co.uk/business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  1147 |   );
  1148 |   await acceptCookiesIfPresent(page);
  1149 | 
  1150 |   await allure.step("Select dealer option", async () => {
  1151 |   await page.getByRole("radio", { name: "Up to 24 cars Your nearest" }).check();
  1152 | });
  1153 | await allure.step("Click Choose a Dealer", async () => {
  1154 |   await page.getByRole("button", { name: "Choose a Dealer" }).click();
  1155 | });
  1156 | await allure.step("Enter postcode or location", async () => {
  1157 |   await page.getByRole("searchbox", { name: "Postcode or location" }).fill("MK4 4AE");
  1158 | });
  1159 | await allure.step("Click search", async () => {
  1160 |   await page.getByRole("button", { name: "Search postcode or location" }).click();
  1161 | });
  1162 | await allure.step("Click Your details", async () => {
  1163 |   await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1164 | });
  1165 | 
  1166 | //Business details
  1167 | const businessDetailsForm = new BusinessDetailsForm(page);
  1168 | await businessDetailsForm.fillBusinessDetails();
  1169 | 
  1170 | await allure.step("Accept Email opt in", async () => {
  1171 |   await page.getByRole("checkbox", { name: "Email" }).check();
  1172 | });
  1173 | await allure.step("Click Review your enquiry", async () => {
  1174 |   await page.getByRole("button", { name: "Review your enquiry" }).click();
  1175 | });
  1176 | await allure.step("Click Send enquiry", async () => {
  1177 |   await page.getByRole("button", { name: "Send enquiry" }).click();
  1178 | });
  1179 | await allure.step("Verify Thank you message is displayed", async () => {
  1180 |   await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  1181 | });
  1182 | });
  1183 | 
  1184 | test("Business Enquiry - 25+ cars", async ({ page }) => {
  1185 |   await allure.epic("Business Enquiry");
  1186 |   await allure.feature("Sending business enquiry for 25+ cars");
  1187 |   await allure.severity(Severity.CRITICAL);
  1188 |   await allure.description("User is able to send a business enquiry for 25+ cars");
  1189 |   await allure.owner("QA Team");
  1190 |   await allure.tag("smoke");
  1191 |   await page.goto(
  1192 |     "https://staging-cars.test-suzuki.co.uk/business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  1193 |   );
  1194 |   await acceptCookiesIfPresent(page);
  1195 | 
  1196 |   await allure.step("Select dealer option", async () => {
  1197 |   await page.getByRole('radio', { name: '25+ cars The Suzuki buiness' }).check();
  1198 | });
  1199 | await allure.step("Click Choose a Dealer", async () => {
  1200 |   await page.getByRole("button", { name: "Choose a Dealer" }).click();
  1201 | });
  1202 | // await allure.step("Enter postcode or location", async () => {
  1203 | //   await page.getByRole("searchbox", { name: "Postcode or location" }).fill("MK4 4AE");
  1204 | // });
```