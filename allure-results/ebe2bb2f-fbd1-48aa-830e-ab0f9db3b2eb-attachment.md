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
  - waiting for locator('iframe[title="Configurator Form"]').contentFrame().locator('#swatch_ZZZ')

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
      - iframe [active] [ref=e76]:
        - generic [ref=f1e5]:
          - img "Camera icon" [ref=f1e15] [cursor=pointer]
          - generic [ref=f1e16]:
            - heading "SELECT PAINT COLOUR" [level=2] [ref=f1e17]
            - paragraph [ref=f1e18]: Choose from our extensive colour options.
            - generic [ref=f1e19]:
              - heading "Single Tone" [level=3] [ref=f1e20]
              - generic [ref=f1e21]:
                - generic "Arctic White Pearl" [ref=f1e22] [cursor=pointer]
                - generic "Land Breeze Green Pearl Metallic" [ref=f1e24] [cursor=pointer]
                - generic "Bluish Black Pearl" [ref=f1e26] [cursor=pointer]
                - generic "Splendid Silver Pearl Metallic" [ref=f1e28] [cursor=pointer]
                - generic "Grandeur Grey Pearl Metallic" [ref=f1e30] [cursor=pointer]
                - generic "Celestial Blue Pearl Metallic" [ref=f1e32] [cursor=pointer]
            - generic [ref=f1e34]:
              - heading "Dual Tone" [level=3] [ref=f1e35]
              - generic [ref=f1e36]:
                - generic "Arctic White Pearl / Bluish Black Pearl" [ref=f1e37] [cursor=pointer]
                - generic "Land Breeze Green Pearl Metallic / Bluish Black Pearl" [ref=f1e39] [cursor=pointer]
                - generic "Splendid Silver Pearl Metallic / Bluish Black Pearl" [ref=f1e41] [cursor=pointer]
                - generic "Grandeur Grey Pearl Metallic / Bluish Black Pearl" [ref=f1e43] [cursor=pointer]
                - generic "Opulent Red Pearl Metallic / Bluish Black Pearl" [ref=f1e45] [cursor=pointer]
            - paragraph [ref=f1e47]: Arctic White Pearl
            - paragraph [ref=f1e48]: + £0
            - generic [ref=f1e49]:
              - generic [ref=f1e50]: Subtotal
              - generic [ref=f1e51]: £24,999
            - generic [ref=f1e52]:
              - button "Back" [ref=f1e53] [cursor=pointer]
              - button "Summary" [ref=f1e55] [cursor=pointer]
              - button "Menu" [ref=f1e56] [cursor=pointer]
      - generic [ref=e80]:
        - paragraph [ref=e81]:
          - strong [ref=e82]: T&Cs e Vitara 0% APR Finance;
          - text: Credit subject to status, UK residents 18+, Suzuki Financial Services Ltd, No. 1 John Street, Callaghan Square, Cardiff, CF10 5PE. Excludes Channel Islands and Isle of Man Dealers. Valid from 1st January 2027 and 31st March 2027. Offers may be varied or withdrawn at any time.
        - paragraph [ref=e83]:
          - strong [ref=e84]: "**e Vitara 49kWh Motion Auto: £249 a month. 0% APR, 49-month PCP agreement. £4,350 customer deposit & £8,697 optional final payment. 8,000 miles per annum"
          - text: ". HP finance also available. Credit subject to status, UK residents 18+, Suzuki Financial Services Ltd, No. 1 John Street, Callaghan Square, Cardiff, CF10 5PE. With Personal Contract Purchase (PCP) you have the option after you have paid all of the regular monthly repayments to: (1) Return the vehicle and not pay the Optional Final Repayment. In this example if the vehicle has exceeded 32,667 miles, a charge of 9.6p (including VAT at 20%) will apply per excess mile. If the vehicle is in good condition (fair wear and tear accepted) and has not exceeded 32,667 miles you will have nothing further to pay. (2) Pay the Optional Final Repayment to own the vehicle or (3) Part exchange the vehicle subject to settlement of your existing finance agreement; new finance agreements are subject to status. Excludes Channel Islands and Isle of Man Dealers. Valid from 1st January 2027 and 31st March 2027. Offers may be varied or withdrawn at any time."
    - contentinfo [ref=e85]:
      - generic [ref=e86]:
        - paragraph [ref=e87]: Not finished? It's all here...
        - generic [ref=e88]:
          - button "Search for results" [ref=e89] [cursor=pointer]:
            - img "Search icon" [ref=e90]
          - searchbox "Search" [ref=e91]
        - generic [ref=e92]:
          - generic [ref=e93]: "Popular searches:"
          - list [ref=e94]:
            - listitem [ref=e95]:
              - link "Vitara" [ref=e96] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e98]:
              - link "Motability" [ref=e99] [cursor=pointer]:
                - /url: /search/?search=Motability&pageCount=1
            - listitem [ref=e101]:
              - link "Dealers" [ref=e102] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e104]:
              - link "Hybrid" [ref=e105] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e107]:
              - link "Contact" [ref=e108] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e110]:
              - link "Swift" [ref=e111] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
            - listitem [ref=e113]:
              - link "0% Car Finance" [ref=e114] [cursor=pointer]:
                - /url: /search/?search=0%25%20Car%20Finance&pageCount=1
            - listitem [ref=e116]:
              - link "Electric" [ref=e117] [cursor=pointer]:
                - /url: /search/?search=Electric&pageCount=1
      - generic [ref=e120]:
        - generic [ref=e121]:
          - generic [ref=e122]: Models
          - list [ref=e123]:
            - listitem [ref=e124]:
              - link "e Vitara" [ref=e125] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PWUlMjBWaXRhcmE
            - listitem [ref=e126]:
              - link "Swift" [ref=e127] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3aWZ0
            - listitem [ref=e128]:
              - link "S-Cross" [ref=e129] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVMtQ3Jvc3M
            - listitem [ref=e130]:
              - link "Vitara" [ref=e131] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVZpdGFyYQ
            - listitem [ref=e132]:
              - link "Across" [ref=e133] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/across/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFjcm9zcw
            - listitem [ref=e134]:
              - link "Ignis" [ref=e135] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/ignis/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUlnbmlz
            - listitem [ref=e136]:
              - link "Swace" [ref=e137] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swace/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3YWNl
            - listitem [ref=e138]:
              - link "Swift Sport" [ref=e139] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3aWZ0JTIwU3BvcnQ
            - listitem [ref=e140]:
              - link "Jimny" [ref=e141] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/jimny/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUppbW55
        - generic [ref=e142]:
          - generic [ref=e143]: About Suzuki
          - list [ref=e144]:
            - listitem [ref=e145]:
              - link "About Us" [ref=e146] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFib3V0JTIwVXM
            - listitem [ref=e147]:
              - link "Awards" [ref=e148] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/awards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUF3YXJkcw
            - listitem [ref=e149]:
              - link "Contact Us" [ref=e150] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbnRhY3QlMjBVcw
            - listitem [ref=e151]:
              - link "Careers" [ref=e152] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhcmVlcnM
            - listitem [ref=e153]:
              - link "Apprenticeships" [ref=e154] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFwcHJlbnRpY2VzaGlwcw
        - generic [ref=e155]:
          - generic [ref=e156]: Business
          - list [ref=e157]:
            - listitem [ref=e158]:
              - link "Company Car Driver" [ref=e159] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/company-car/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbXBhbnklMjBDYXIlMjBEcml2ZXI
            - listitem [ref=e160]:
              - link "Fleet Managers" [ref=e161] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/fleet-manager/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZsZWV0JTIwTWFuYWdlcnM
            - listitem [ref=e162]:
              - link "Driving Instructors" [ref=e163] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/driving-school-programme/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PURyaXZpbmclMjBJbnN0cnVjdG9ycw
            - listitem [ref=e164]:
              - link "Suzuki Dealer Franchise" [ref=e165] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/franchised-suzuki-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSUyMERlYWxlciUyMEZyYW5jaGlzZQ
        - generic [ref=e166]:
          - generic [ref=e167]: Owners
          - list [ref=e168]:
            - listitem [ref=e169]:
              - link "Book a Service" [ref=e170] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwU2VydmljZQ
            - listitem [ref=e171]:
              - link "Suzuki Servicing" [ref=e172] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/servicing/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSUyMFNlcnZpY2luZw
            - listitem [ref=e173]:
              - link "Handbooks" [ref=e174] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/using-your-car/owners-handbooks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUhhbmRib29rcw
        - generic [ref=e175]:
          - generic [ref=e176]: Suzuki Global
          - list [ref=e177]:
            - listitem [ref=e178]:
              - link "Bikes" [ref=e179] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJpa2Vz
            - listitem [ref=e180]:
              - link "ATV" [ref=e181] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFUVg
            - listitem [ref=e182]:
              - link "Marine" [ref=e183] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1hcmluZQ
        - generic [ref=e184]:
          - generic [ref=e185]: Useful Information
          - list [ref=e186]:
            - listitem [ref=e187]:
              - link "Privacy Policy" [ref=e188] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVByaXZhY3klMjBQb2xpY3k
            - listitem [ref=e189]:
              - link "Cookie Policy" [ref=e190] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvb2tpZSUyMFBvbGljeQ
            - listitem [ref=e191]:
              - link "Quality Policy" [ref=e192] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVF1YWxpdHklMjBQb2xpY3k
            - listitem [ref=e193]:
              - link "Legal" [ref=e194] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUxlZ2Fs
            - listitem [ref=e195]:
              - link "Section 172 Statement" [ref=e196] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNlY3Rpb24lMjAxNzIlMjBTdGF0ZW1lbnQ
            - listitem [ref=e197]:
              - link "Tax Strategy" [ref=e198] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVRheCUyMFN0cmF0ZWd5
            - listitem [ref=e199]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e200] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh1bWFuJTIwVHJhZmZpY2tpbmclMjBTdGF0ZW1lbnQ
                - text: Human Trafficking Statement
            - listitem [ref=e201]:
              - link "Certificate of Conformity" [ref=e202] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNlcnRpZmljYXRlJTIwb2YlMjBDb25mb3JtaXR5
            - listitem [ref=e203]:
              - link "Sitemap" [ref=e204] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNpdGVtYXA
            - listitem [ref=e205]:
              - link "Manage Cookies" [ref=e206] [cursor=pointer]:
                - /url: /new-cars/e-vitara/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - generic [ref=e207]:
          - generic [ref=e208]: Motability
          - list [ref=e209]:
            - listitem [ref=e210]:
              - link "What is Motability" [ref=e211] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/what-is-motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVdoYXQlMjBpcyUyME1vdGFiaWxpdHk
            - listitem [ref=e212]:
              - link "Motability Offers" [ref=e213] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1vdGFiaWxpdHklMjBPZmZlcnM
        - generic [ref=e214]:
          - generic [ref=e215]: Categories
          - list [ref=e216]:
            - listitem [ref=e217]:
              - link "Electric Cars" [ref=e218] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/electric-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUVsZWN0cmljJTIwQ2Fycw
            - listitem [ref=e219]:
              - link "SUV Cars" [ref=e220] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/suv-crossovers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNVViUyMENhcnM
            - listitem [ref=e221]:
              - link "Small Cars" [ref=e222] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/small-hatchbacks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNtYWxsJTIwQ2Fycw
            - listitem [ref=e223]:
              - link "Hybrid Cars" [ref=e224] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh5YnJpZCUyMENhcnM
            - listitem [ref=e225]:
              - link "City Cars" [ref=e226] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/city-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNpdHklMjBDYXJz
            - listitem [ref=e227]:
              - link "Automatic Cars" [ref=e228] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/automatic-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUF1dG9tYXRpYyUyMENhcnM
            - listitem [ref=e229]:
              - link "Family Cars" [ref=e230] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/family-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZhbWlseSUyMENhcnM
            - listitem [ref=e231]:
              - link "Plug-In Hybrid Cars" [ref=e232] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/plug-in-hybrid-electric-vehicles/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVBsdWctSW4lMjBIeWJyaWQlMjBDYXJz
            - listitem [ref=e233]:
              - link "AllGrip" [ref=e234] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/allgrip/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFsbEdyaXA
        - generic [ref=e235]:
          - generic [ref=e236]: Get your Suzuki
          - list [ref=e237]:
            - listitem [ref=e238]:
              - link "Request a Brochure" [ref=e239] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwQnJvY2h1cmU
            - listitem [ref=e240]:
              - link "Find us" [ref=e241] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmQlMjB1cw
            - listitem [ref=e242]:
              - link "Request A Test Drive" [ref=e243] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBBJTIwVGVzdCUyMERyaXZl
            - listitem [ref=e244]:
              - link "Car Configurator" [ref=e245] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhciUyMENvbmZpZ3VyYXRvcg
            - listitem [ref=e246]:
              - link "Finance Calculator" [ref=e247] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmFuY2UlMjBDYWxjdWxhdG9y
        - generic [ref=e248]:
          - generic [ref=e249]: Suzuki on social media
          - generic [ref=e250]:
            - link "Visit our Facebook page (opens in new tab)" [ref=e251] [cursor=pointer]:
              - /url: http://facebook.com/suzukicarsuk/
            - link "Visit our X (formerly Twitter) page (opens in new tab)" [ref=e252] [cursor=pointer]:
              - /url: http://twitter.com/SuzukiCarsUK
            - link "Visit our Instagram page (opens in new tab)" [ref=e253] [cursor=pointer]:
              - /url: https://instagram.com/suzukicarsuk
            - link "Visit our YouTube page (opens in new tab)" [ref=e254] [cursor=pointer]:
              - /url: https://www.youtube.com/user/SuzukiCarsUK
      - list "Legal and policy links" [ref=e255]:
        - listitem [ref=e256]:
          - link "Quality Policy" [ref=e257] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e258]:
          - link "Human Trafficking Statement" [ref=e259] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e260]:
          - link "Manage Cookies" [ref=e261] [cursor=pointer]:
            - /url: /new-cars/e-vitara/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - listitem [ref=e262]:
          - link "Sitemap" [ref=e263] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e264] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e265]
  - alert [ref=e266]
  - generic: ...
```

# Test source

```ts
  979  |   const configureBtn = page
  980  |   .locator('iframe[title="Configurator Form"]')
  981  |   .contentFrame()
  982  |   .getByRole("button", { name: "Configure" });
  983  |   await allure.step("Click Configure", async () => {
  984  |     await configureBtn.scrollIntoViewIfNeeded();
  985  |     await expect(configureBtn).toBeVisible();
  986  |     await expect(configureBtn).toBeEnabled();
  987  |     await configureBtn.click();
  988  |   });
  989  |   await allure.step("Select colour", async () => {
  990  |     await configurator.locator("#swatch_ZZZ").click();
  991  |   });
  992  |   await allure.step("Click Summary", async () => {
  993  |     await configurator.getByRole("button", { name: "Summary" }).click();
  994  |   });
  995  |   await allure.step("Click Finance Calculator", async () => {
  996  |     await configurator.getByRole("button", { name: "Finance Calculator" }).click();
  997  |   });
  998  |   await allure.step("Select customer type Personal", async () => {
  999  |     await page.locator("label").filter({ hasText: "Business" }).click();
  1000 |   });
  1001 |   await allure.step("Set monthly payments slider", async () => {
  1002 |     await page.getByRole("slider", { name: "How many monthly payments?" }).fill("30");
  1003 |   });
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
> 1079 |     await configurator.locator("#swatch_ZZZ").click();
       |                                               ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
  1103 |     await page.getByRole("button", { name: "Submit to dealer" }).click();
  1104 |   });
  1105 |   await allure.step("Enter postcode or location", async () => {
  1106 |     await page.getByRole("searchbox", { name: "Postcode or location" }).fill("mk4 4ae");
  1107 |   });
  1108 |   await allure.step("Click search", async () => {
  1109 |     await page.getByRole("button", { name: "Search postcode or location" }).click();
  1110 |   });
  1111 |   await allure.step("Click Your details", async () => {
  1112 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1113 |   });
  1114 | 
  1115 |   //Personal details
  1116 |   const personalDetailsForm = new BusinessDetailsForm(page);
  1117 |   await personalDetailsForm.fillBusinessDetails();
  1118 | 
  1119 |   await allure.step("Fill Phone number", async () => {
  1120 |     await page.getByRole("textbox", { name: "Phone (required)" }).fill("022234324");
  1121 |   });
  1122 |   await allure.step("Accept Email opt in", async () => {
  1123 |     await page.getByRole("checkbox", { name: "Email" }).check();
  1124 |   });
  1125 |   await allure.step("Click Review details", async () => {
  1126 |     await page.getByRole("button", { name: "Review details" }).click();
  1127 |   });
  1128 |   
  1129 |   await allure.step("Click Review details", async () => {
  1130 |     await page.getByRole("button", { name: "Review details" }).first().click();
  1131 |   });
  1132 |   await allure.step("Verify Thank you message is displayed", async () => {
  1133 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  1134 |   });
  1135 | });
  1136 | test("Business Enquiry - 24 cars", async ({ page }) => {
  1137 |   await allure.epic("Business Enquiry");
  1138 |   await allure.feature("Sending business enquiry for 24 cars");
  1139 |   await allure.severity(Severity.CRITICAL);
  1140 |   await allure.description("User is able to send a business enquiry for 24 cars");
  1141 |   await allure.owner("QA Team");
  1142 |   await allure.tag("smoke");
  1143 |   await page.goto(
  1144 |     "https://staging-cars.test-suzuki.co.uk/business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  1145 |   );
  1146 |   await acceptCookiesIfPresent(page);
  1147 | 
  1148 |   await allure.step("Select dealer option", async () => {
  1149 |   await page.getByRole("radio", { name: "Up to 24 cars Your nearest" }).check();
  1150 | });
  1151 | await allure.step("Click Choose a Dealer", async () => {
  1152 |   await page.getByRole("button", { name: "Choose a Dealer" }).click();
  1153 | });
  1154 | await allure.step("Enter postcode or location", async () => {
  1155 |   await page.getByRole("searchbox", { name: "Postcode or location" }).fill("MK4 4AE");
  1156 | });
  1157 | await allure.step("Click search", async () => {
  1158 |   await page.getByRole("button", { name: "Search postcode or location" }).click();
  1159 | });
  1160 | await allure.step("Click Your details", async () => {
  1161 |   await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1162 | });
  1163 | 
  1164 | //Business details
  1165 | const businessDetailsForm = new BusinessDetailsForm(page);
  1166 | await businessDetailsForm.fillBusinessDetails();
  1167 | 
  1168 | await allure.step("Accept Email opt in", async () => {
  1169 |   await page.getByRole("checkbox", { name: "Email" }).check();
  1170 | });
  1171 | await allure.step("Click Review your enquiry", async () => {
  1172 |   await page.getByRole("button", { name: "Review your enquiry" }).click();
  1173 | });
  1174 | await allure.step("Click Send enquiry", async () => {
  1175 |   await page.getByRole("button", { name: "Send enquiry" }).click();
  1176 | });
  1177 | await allure.step("Verify Thank you message is displayed", async () => {
  1178 |   await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  1179 | });
```