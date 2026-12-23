# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Finance - Vitara
- Location: tests/4W.spec.ts:578:5

# Error details

```
Error: locator.click: Error: strict mode violation: locator('label').filter({ hasText: 'Personal' }) resolved to 2 elements:
    1) <label for="personal" class="styles_label_customer___LY8T">…</label> aka locator('label').filter({ hasText: /^Personal$/ })
    2) <label class="ot-switch" for="ot-group-id-SSPD_BG">…</label> aka locator('label').filter({ hasText: 'Share Or Sale of Personal Data' })

Call log:
  - waiting for locator('label').filter({ hasText: 'Personal' })


Call Log:
- Test timeout of 30000ms exceeded
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmQlMjB1cw
            - listitem [ref=e16]:
              - link "Book a Test Drive" [ref=e17] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwVGVzdCUyMERyaXZl
            - listitem [ref=e20]:
              - link "Book a Service" [ref=e21] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwU2VydmljZQ
            - listitem [ref=e24]:
              - link "Request a callback" [ref=e25] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-call-back/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwQ2FsbGJhY2s
                - generic [ref=e27]: Request a Callback
            - listitem [ref=e28]:
              - link "Request a brochure" [ref=e29] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwYnJvY2h1cmU
            - listitem [ref=e32]:
              - link "Finance Calculator" [ref=e33] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmFuY2UlMjBDYWxjdWxhdG9y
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
          - generic [ref=e58]: VITARA
          - list [ref=e59]:
            - listitem [ref=e60]:
              - link "Overview" [ref=e61] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU92ZXJ2aWV3
            - listitem [ref=e62]:
              - link "Colours & Styling" [ref=e63] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/colours-and-styling/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbG91cnMlMjAlMjYlMjBTdHlsaW5n
            - listitem [ref=e64]:
              - link "Configure" [ref=e65] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbmZpZ3VyZQ
            - listitem [ref=e66]:
              - link "Specs" [ref=e67] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/specs-performance/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNwZWNz
            - listitem [ref=e68]:
              - link "Finance & Offers" [ref=e69] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmFuY2UlMjAlMjYlMjBPZmZlcnM
          - generic [ref=e70]:
            - link "Test Drive" [ref=e71] [cursor=pointer]:
              - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?v=VklUQVJB
            - button "Toggle dropdown menu" [ref=e73] [cursor=pointer]
      - generic [ref=e75]:
        - generic [ref=e76]:
          - paragraph [ref=e77]: FINANCE
          - heading "VITARA CAR FINANCE CALCULATOR" [level=1] [ref=e78]
          - paragraph [ref=e80]: Use the filters below to select your model, grade and pricing options to fully customise your finance offering
        - form "Finance calculator" [ref=e81]:
          - generic [ref=e82]:
            - generic [ref=e83]:
              - radiogroup "Are you a Personal, Mobility or Business Customer? (Required) More information about customer types" [ref=e84]:
                - generic [ref=e87]:
                  - generic [ref=e88]:
                    - text: Are you a Personal, Mobility or Business Customer?*
                    - generic [ref=e89]: (Required)
                  - button "More information about customer types" [ref=e90] [cursor=pointer]
                - generic [ref=e92]:
                  - generic [ref=e93]:
                    - radio "Personal" [ref=e94]
                    - generic [ref=e95] [cursor=pointer]: Personal
                  - generic [ref=e97]:
                    - radio "Motability" [ref=e98]
                    - generic [ref=e99] [cursor=pointer]: Motability
                  - generic [ref=e101]:
                    - radio "Business" [ref=e102]
                    - generic [ref=e103] [cursor=pointer]: Business
                - status
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - text: Model
                      - generic: "*"
                      - generic: (Required)
                - combobox [disabled]: VITARA
            - generic [ref=e105]:
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - text: Grade type
                      - generic: "*"
                      - generic: (Required)
                - combobox [disabled]: MOTION MILD HYBRID Motion Mild Hybrid Manual
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - text: Finance type
                      - generic: "*"
                      - generic: (Required)
                  - button [disabled]
                - combobox [disabled]: Personal Contract Purchase
            - paragraph [ref=e108]: Personal Contract Purchase (PCP) is a finance plan that allows you to spread the cost of the car by making monthly payments over an agreed term, with a large proportion of the amount you repay deferred into an optional final repayment.
            - generic [ref=e109]:
              - group [disabled] [ref=e110]:
                - generic [ref=e111]:
                  - generic [ref=e112]: A larger deposit could reduce your monthly payments.
                  - button [disabled] [ref=e113] [cursor=pointer]
                - slider [disabled] [ref=e115]: "25"
                - generic [ref=e116]: Minimum value is 25. Maximum value is 49.
                - generic [ref=e117]: "25"
                - generic [ref=e118]: "25"
                - generic [ref=e119]: "49"
                - generic [ref=e120]: Value must be set
              - group [disabled] [ref=e121]:
                - generic [ref=e122]:
                  - generic [ref=e123]: What’s your annual mileage?
                  - button [disabled] [ref=e124] [cursor=pointer]
                - slider [disabled] [ref=e126]: "6000"
                - generic [ref=e127]: Minimum value is 6000. Maximum value is 24000.
                - generic [ref=e128]: 6,000
                - generic [ref=e129]: 6,000
                - generic [ref=e130]: 24,000
                - generic [ref=e131]: Value must be set
              - generic [ref=e132]:
                - group [disabled] [ref=e134]:
                  - generic [ref=e137]:
                    - generic [ref=e138]: Quote using your preferred deposit or monthly payment?
                    - button [disabled] [ref=e139] [cursor=pointer]
                  - generic [ref=e141]:
                    - generic [ref=e142] [cursor=pointer]:
                      - radio [disabled] [ref=e143]
                      - generic [ref=e144]: Monthly Payment
                    - generic [ref=e145] [cursor=pointer]:
                      - radio [checked] [disabled] [ref=e146]
                      - generic [ref=e147]: Deposit
                - generic [ref=e149]:
                  - generic [ref=e150]:
                    - generic [ref=e151]: Deposit
                    - button [disabled] [ref=e153] [cursor=pointer]
                  - generic [ref=e155]:
                    - generic [ref=e156]: £
                    - textbox [disabled] [ref=e157]:
                      - /placeholder: "0.00"
                      - text: "0"
            - paragraph [ref=e158]: Adjust the deposit or monthly payment to explore finance options that suit your needs.
            - generic [ref=e160]:
              - button [disabled] [ref=e161]:
                - generic [ref=e162]: Calculate financing
              - link [disabled]:
                - /url: /new-cars/vitara/finance-calculator/?model=Vitara&grade=Motion%20Mild%20Hybrid#
                - text: COMPARE PCP, HP & PCH
        - generic [ref=e165]:
          - button [disabled] [ref=e166] [cursor=pointer]:
            - generic [ref=e167]: Print
          - button [disabled] [ref=e169]:
            - generic [ref=e170]: Submit to dealer
      - generic [ref=e176]:
        - generic [ref=e178]:
          - img "SUZUKI CAR INSURANCE" [ref=e179]
          - generic [ref=e181]:
            - heading "SUZUKI CAR INSURANCE" [level=4] [ref=e182]
            - paragraph [ref=e183]: Get a quote for flexible monthly insurance designed for your Suzuki.
            - link "Get A Quote" [ref=e185] [cursor=pointer]:
              - /url: https://cars.suzuki.co.uk/insurance/?utm_source=suzuki&utm_medium=website&utm_campaign=finance_to_insurance&utm_content=vitara
        - generic [ref=e193]:
          - heading "READY TO CONFIGURE" [level=4] [ref=e194]
          - paragraph [ref=e195]: Build your perfect Suzuki and tailor it to your lifestyle.
          - link "Configure Now" [ref=e197] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/configure/
        - generic [ref=e204]:
          - heading "BOOK A TEST DRIVE" [level=4] [ref=e205]
          - paragraph [ref=e206]: Experience your Suzuki on the road and find the right fit for you.
          - link "Book A Test Drive" [ref=e208] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/
      - paragraph [ref=e218]:
        - strong [ref=e219]: Terms of credit
        - text: Credit is available to UK residents aged 18 years or over, subject to status, from Suzuki Finance, a trading style of
        - generic [ref=e220]: Suzuki Financial Services Ltd, No. 1 John Street, Callaghan Square, Cardiff, CF10 5PE
        - text: ". With Personal Contract Purchase (PCP) you have the option after you have paid all of the regular monthly repayments to: (1) Return the vehicle and not pay the Optional Final Payment. If the vehicle has exceeded the maximum permitted mileage, a charge will apply per excess mile. If the vehicle is in good condition (fair wear and tear accepted) and has not exceeded the maximum permitted mileage you will have nothing further to pay. (2) Pay the Optional Final Repayment to own the vehicle or (3) Part exchange the vehicle subject to settlement of your existing finance agreement; new finance agreements are subject to status."
        - generic [ref=e221]: Valid from 1st January 2027 and 31st March 2027
        - text: .
        - strong [ref=e222]: Terms of hire
        - text: Personal and Business Contract hire is subject to status and approval, available to UK residents aged 18 and over. Contract Hire is provided by Suzuki Contract Hire, a trading style of Lex Autolease Limited, PO Box 3982, Chester, CH1 9XD. If the vehicle exceeds the contract mileage, an excess mileage charge will apply. You will not own the vehicle and it should be returned to us in a condition that meets BVRLA ‘fair wear and tear’ guidelines, otherwise charges may apply. Lex Autolease Limited. Registered in England & Wales No. 1090741.
        - strong [ref=e223]: "Registered office: 25 Gresham Street, London, EC2V 7HN"
        - text: .
    - contentinfo [ref=e224]:
      - generic [ref=e225]:
        - paragraph [ref=e226]: Not finished? It's all here...
        - generic [ref=e227]:
          - button "Search for results" [ref=e228] [cursor=pointer]:
            - img "Search icon" [ref=e229]
          - searchbox "Search" [ref=e230]
        - generic [ref=e231]:
          - generic [ref=e232]: "Popular searches:"
          - list [ref=e233]:
            - listitem [ref=e234]:
              - link "Vitara" [ref=e235] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e237]:
              - link "Motability" [ref=e238] [cursor=pointer]:
                - /url: /search/?search=Motability&pageCount=1
            - listitem [ref=e240]:
              - link "Dealers" [ref=e241] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e243]:
              - link "Hybrid" [ref=e244] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e246]:
              - link "Contact" [ref=e247] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e249]:
              - link "Swift" [ref=e250] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
            - listitem [ref=e252]:
              - link "0% Car Finance" [ref=e253] [cursor=pointer]:
                - /url: /search/?search=0%25%20Car%20Finance&pageCount=1
            - listitem [ref=e255]:
              - link "Electric" [ref=e256] [cursor=pointer]:
                - /url: /search/?search=Electric&pageCount=1
      - generic [ref=e259]:
        - generic [ref=e260]:
          - generic [ref=e261]: Models
          - list [ref=e262]:
            - listitem [ref=e263]:
              - link "e Vitara" [ref=e264] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PWUlMjBWaXRhcmE
            - listitem [ref=e265]:
              - link "Swift" [ref=e266] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3aWZ0
            - listitem [ref=e267]:
              - link "S-Cross" [ref=e268] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVMtQ3Jvc3M
            - listitem [ref=e269]:
              - link "Vitara" [ref=e270] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVZpdGFyYQ
            - listitem [ref=e271]:
              - link "Across" [ref=e272] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/across/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFjcm9zcw
            - listitem [ref=e273]:
              - link "Ignis" [ref=e274] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/ignis/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUlnbmlz
            - listitem [ref=e275]:
              - link "Swace" [ref=e276] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swace/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3YWNl
            - listitem [ref=e277]:
              - link "Swift Sport" [ref=e278] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3aWZ0JTIwU3BvcnQ
            - listitem [ref=e279]:
              - link "Jimny" [ref=e280] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/jimny/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUppbW55
        - generic [ref=e281]:
          - generic [ref=e282]: About Suzuki
          - list [ref=e283]:
            - listitem [ref=e284]:
              - link "About Us" [ref=e285] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFib3V0JTIwVXM
            - listitem [ref=e286]:
              - link "Awards" [ref=e287] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/awards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUF3YXJkcw
            - listitem [ref=e288]:
              - link "Contact Us" [ref=e289] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbnRhY3QlMjBVcw
            - listitem [ref=e290]:
              - link "Careers" [ref=e291] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhcmVlcnM
            - listitem [ref=e292]:
              - link "Apprenticeships" [ref=e293] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFwcHJlbnRpY2VzaGlwcw
        - generic [ref=e294]:
          - generic [ref=e295]: Business
          - list [ref=e296]:
            - listitem [ref=e297]:
              - link "Company Car Driver" [ref=e298] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/company-car/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbXBhbnklMjBDYXIlMjBEcml2ZXI
            - listitem [ref=e299]:
              - link "Fleet Managers" [ref=e300] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/fleet-manager/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZsZWV0JTIwTWFuYWdlcnM
            - listitem [ref=e301]:
              - link "Driving Instructors" [ref=e302] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/driving-school-programme/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PURyaXZpbmclMjBJbnN0cnVjdG9ycw
            - listitem [ref=e303]:
              - link "Suzuki Dealer Franchise" [ref=e304] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/franchised-suzuki-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSUyMERlYWxlciUyMEZyYW5jaGlzZQ
        - generic [ref=e305]:
          - generic [ref=e306]: Owners
          - list [ref=e307]:
            - listitem [ref=e308]:
              - link "Book a Service" [ref=e309] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwU2VydmljZQ
            - listitem [ref=e310]:
              - link "Suzuki Servicing" [ref=e311] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/servicing/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSUyMFNlcnZpY2luZw
            - listitem [ref=e312]:
              - link "Handbooks" [ref=e313] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/using-your-car/owners-handbooks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUhhbmRib29rcw
        - generic [ref=e314]:
          - generic [ref=e315]: Suzuki Global
          - list [ref=e316]:
            - listitem [ref=e317]:
              - link "Bikes" [ref=e318] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJpa2Vz
            - listitem [ref=e319]:
              - link "ATV" [ref=e320] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFUVg
            - listitem [ref=e321]:
              - link "Marine" [ref=e322] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1hcmluZQ
        - generic [ref=e323]:
          - generic [ref=e324]: Useful Information
          - list [ref=e325]:
            - listitem [ref=e326]:
              - link "Privacy Policy" [ref=e327] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVByaXZhY3klMjBQb2xpY3k
            - listitem [ref=e328]:
              - link "Cookie Policy" [ref=e329] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvb2tpZSUyMFBvbGljeQ
            - listitem [ref=e330]:
              - link "Quality Policy" [ref=e331] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVF1YWxpdHklMjBQb2xpY3k
            - listitem [ref=e332]:
              - link "Legal" [ref=e333] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUxlZ2Fs
            - listitem [ref=e334]:
              - link "Section 172 Statement" [ref=e335] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNlY3Rpb24lMjAxNzIlMjBTdGF0ZW1lbnQ
            - listitem [ref=e336]:
              - link "Tax Strategy" [ref=e337] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVRheCUyMFN0cmF0ZWd5
            - listitem [ref=e338]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e339] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh1bWFuJTIwVHJhZmZpY2tpbmclMjBTdGF0ZW1lbnQ
                - text: Human Trafficking Statement
            - listitem [ref=e340]:
              - link "Certificate of Conformity" [ref=e341] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNlcnRpZmljYXRlJTIwb2YlMjBDb25mb3JtaXR5
            - listitem [ref=e342]:
              - link "Sitemap" [ref=e343] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNpdGVtYXA
            - listitem [ref=e344]:
              - link "Manage Cookies" [ref=e345] [cursor=pointer]:
                - /url: /new-cars/vitara/finance-calculator/?model=Vitara&grade=Motion%20Mild%20Hybrid#
        - generic [ref=e346]:
          - generic [ref=e347]: Motability
          - list [ref=e348]:
            - listitem [ref=e349]:
              - link "What is Motability" [ref=e350] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/what-is-motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVdoYXQlMjBpcyUyME1vdGFiaWxpdHk
            - listitem [ref=e351]:
              - link "Motability Offers" [ref=e352] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1vdGFiaWxpdHklMjBPZmZlcnM
        - generic [ref=e353]:
          - generic [ref=e354]: Categories
          - list [ref=e355]:
            - listitem [ref=e356]:
              - link "Electric Cars" [ref=e357] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/electric-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUVsZWN0cmljJTIwQ2Fycw
            - listitem [ref=e358]:
              - link "SUV Cars" [ref=e359] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/suv-crossovers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNVViUyMENhcnM
            - listitem [ref=e360]:
              - link "Small Cars" [ref=e361] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/small-hatchbacks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNtYWxsJTIwQ2Fycw
            - listitem [ref=e362]:
              - link "Hybrid Cars" [ref=e363] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh5YnJpZCUyMENhcnM
            - listitem [ref=e364]:
              - link "City Cars" [ref=e365] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/city-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNpdHklMjBDYXJz
            - listitem [ref=e366]:
              - link "Automatic Cars" [ref=e367] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/automatic-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUF1dG9tYXRpYyUyMENhcnM
            - listitem [ref=e368]:
              - link "Family Cars" [ref=e369] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/family-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZhbWlseSUyMENhcnM
            - listitem [ref=e370]:
              - link "Plug-In Hybrid Cars" [ref=e371] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/plug-in-hybrid-electric-vehicles/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVBsdWctSW4lMjBIeWJyaWQlMjBDYXJz
            - listitem [ref=e372]:
              - link "AllGrip" [ref=e373] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/allgrip/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFsbEdyaXA
        - generic [ref=e374]:
          - generic [ref=e375]: Get your Suzuki
          - list [ref=e376]:
            - listitem [ref=e377]:
              - link "Request a Brochure" [ref=e378] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwQnJvY2h1cmU
            - listitem [ref=e379]:
              - link "Find us" [ref=e380] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmQlMjB1cw
            - listitem [ref=e381]:
              - link "Request A Test Drive" [ref=e382] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBBJTIwVGVzdCUyMERyaXZl
            - listitem [ref=e383]:
              - link "Car Configurator" [ref=e384] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhciUyMENvbmZpZ3VyYXRvcg
            - listitem [ref=e385]:
              - link "Finance Calculator" [ref=e386] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpJTIwVml0YXJhJTIwQ2FyJTIwRmluYW5jZSUyMENhbGN1bGF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmFuY2UlMjBDYWxjdWxhdG9y
        - generic [ref=e387]:
          - generic [ref=e388]: Suzuki on social media
          - generic [ref=e389]:
            - link "Visit our Facebook page (opens in new tab)" [ref=e390] [cursor=pointer]:
              - /url: http://facebook.com/suzukicarsuk/
            - link "Visit our X (formerly Twitter) page (opens in new tab)" [ref=e391] [cursor=pointer]:
              - /url: http://twitter.com/SuzukiCarsUK
            - link "Visit our Instagram page (opens in new tab)" [ref=e392] [cursor=pointer]:
              - /url: https://instagram.com/suzukicarsuk
            - link "Visit our YouTube page (opens in new tab)" [ref=e393] [cursor=pointer]:
              - /url: https://www.youtube.com/user/SuzukiCarsUK
      - list "Legal and policy links" [ref=e394]:
        - listitem [ref=e395]:
          - link "Quality Policy" [ref=e396] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e397]:
          - link "Human Trafficking Statement" [ref=e398] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e399]:
          - link "Manage Cookies" [ref=e400] [cursor=pointer]:
            - /url: /new-cars/vitara/finance-calculator/?model=Vitara&grade=Motion%20Mild%20Hybrid#
        - listitem [ref=e401]:
          - link "Sitemap" [ref=e402] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e403] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e404]
  - alert [ref=e405]: Suzuki Vitara Car Finance Calculator | Suzuki Cars UK
```

# Test source

```ts
  503 |   await motabilityDetailsForm.fillMotabilityDetails();
  504 | 
  505 |   await allure.step("Accept Email opt in", async () => {
  506 |     await page.getByRole("checkbox", { name: "Email" }).check();
  507 |   });
  508 |   await allure.step("Click Review details", async () => {
  509 |     await page.getByRole("button", { name: "Review details" }).click();
  510 |   });
  511 |   await allure.step(
  512 |     "Verify Review your details heading is displayed",
  513 |     async () => {
  514 |       await expect(
  515 |         page.getByRole("heading", { name: "Review your details" }),
  516 |       ).toBeVisible();
  517 |     },
  518 |   );
  519 | });
  520 | 
  521 | test("Find a dealer - Request a test drive", async ({ page }) => {
  522 |   await allure.epic("Test Drive");
  523 |   await allure.feature("Requesting test drive");
  524 |   await allure.severity(Severity.CRITICAL);
  525 |   await allure.description(
  526 |     "User is able to find a dealer and request a test drive",
  527 |   );
  528 |   await allure.owner("QA Team");
  529 |   await allure.tag("smoke");
  530 |   await page.goto(
  531 |     "https://staging-cars.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  532 |   );
  533 |   await acceptCookiesIfPresent(page);
  534 | 
  535 |   await allure.step("Enter postcode", async () => {
  536 |     await page
  537 |       .getByRole("searchbox", { name: "Postcode or location" })
  538 |       .fill("mk4 4ae");
  539 |   });
  540 |   await allure.step("Click Search", async () => {
  541 |     await page.getByRole("button", { name: "Search for dealers" }).click();
  542 |   });
  543 |   await allure.step("Click Request A Test Drive", async () => {
  544 |     await page
  545 |       .locator("#main-content")
  546 |       .getByRole("link", { name: "Request A Test Drive" })
  547 |       .click();
  548 |   });
  549 |   await allure.step("Select Business type", async () => {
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
  571 |     await page.getByRole("button", { name: "Review booking" }).click();
  572 |   });
  573 |   await allure.step("Click Review booking again", async () => {
  574 |     await page.getByRole("button", { name: "Review booking" }).click();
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
> 603 | }).toPass();
      |    ^ Error: locator.click: Error: strict mode violation: locator('label').filter({ hasText: 'Personal' }) resolved to 2 elements:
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
  653 | test("Finance - e Vitara", async ({ page }) => {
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
  665 |   await allure.step("Click Explore Vitara offers", async () => {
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
```