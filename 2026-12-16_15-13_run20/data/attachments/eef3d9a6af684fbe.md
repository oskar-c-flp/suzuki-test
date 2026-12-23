# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Config - eVitara
- Location: tests/4W.spec.ts:1047:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('iframe[title="Configurator Form"]').contentFrame().getByRole('button', { name: 'Configure' })
    - locator resolved to <button class="cta-button" id="configureBtnModel">Configure</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
      - waiting 100ms
    41 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - element is outside of the viewport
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
        - generic [ref=f1e4]:
          - generic [ref=f1e5]:
            - generic [ref=f1e7]:
              - generic [ref=f1e8]: CONFIGURE
              - heading "CHOOSE YOUR e VITARA" [level=1] [ref=f1e9]
            - generic [ref=f1e11]:
              - generic [ref=f1e12] [cursor=pointer]:
                - img "e VITARA MOTION AUTOMATIC" [ref=f1e13]
                - generic [ref=f1e14]:
                  - heading "e VITARA MOTION AUTOMATIC" [level=2] [ref=f1e15]
                  - paragraph [ref=f1e16]: 49kWh, Electric, Automatic, 2WD
                  - paragraph [ref=f1e17]: From £24,999
              - generic [ref=f1e18] [cursor=pointer]:
                - img "e VITARA MOTION AUTOMATIC" [ref=f1e19]
                - generic [ref=f1e20]:
                  - heading "e VITARA MOTION AUTOMATIC" [level=2] [ref=f1e21]
                  - paragraph [ref=f1e22]: 61kWh, Electric, Automatic, 2WD
                  - paragraph [ref=f1e23]: From £27,999
              - generic [ref=f1e24] [cursor=pointer]:
                - img "e VITARA MOTION ALLGRIP&#8209;e AUTOMATIC" [ref=f1e25]
                - generic [ref=f1e26]:
                  - heading "e VITARA MOTION ALLGRIP‑e AUTOMATIC" [level=2] [ref=f1e27]
                  - paragraph [ref=f1e28]: 61kWh, Electric, Automatic, 4WD
                  - paragraph [ref=f1e29]: From £29,999
              - generic [ref=f1e30] [cursor=pointer]:
                - img "e VITARA ULTRA AUTOMATIC" [ref=f1e31]
                - generic [ref=f1e32]:
                  - heading "e VITARA ULTRA AUTOMATIC" [level=2] [ref=f1e33]
                  - paragraph [ref=f1e34]: 61kWh, Electric, Automatic, 2WD
                  - paragraph [ref=f1e35]: From £30,799
              - generic [ref=f1e36] [cursor=pointer]:
                - img "e VITARA ULTRA ALLGRIP&#8209;e AUTOMATIC" [ref=f1e37]
                - generic [ref=f1e38]:
                  - heading "e VITARA ULTRA ALLGRIP‑e AUTOMATIC" [level=2] [ref=f1e39]
                  - paragraph [ref=f1e40]: 61kWh, Electric, Automatic, 4WD
                  - paragraph [ref=f1e41]: From £32,799
          - generic [ref=f1e42]:
            - button "Configure" [ref=f1e43] [cursor=pointer]
            - button "Menu" [ref=f1e44] [cursor=pointer]
      - paragraph [ref=e81]:
        - strong [ref=e82]: T&Cs e Vitara 0% APR Finance;
        - text: Credit subject to status, UK residents 18+, Suzuki Financial Services Ltd, No. 1 John Street, Callaghan Square, Cardiff, CF10 5PE. Excludes Channel Islands and Isle of Man Dealers. Valid from 1st January 2027 and 31st March 2027. Offers may be varied or withdrawn at any time.
        - strong [ref=e83]: "e Vitara 49kWh Motion Auto: £249 a month. 0% APR, 49-month PCP agreement. £4,350 customer deposit & £8,697 optional final payment. 8,000 miles per annum."
        - text: "HP finance also available. Credit subject to status, UK residents 18+, Suzuki Financial Services Ltd, No. 1 John Street, Callaghan Square, Cardiff, CF10 5PE. With Personal Contract Purchase (PCP) you have the option after you have paid all of the regular monthly repayments to: (1) Return the vehicle and not pay the Optional Final Repayment. In this example if the vehicle has exceeded 32,667 miles, a charge of 9.6p (including VAT at 20%) will apply per excess mile. If the vehicle is in good condition (fair wear and tear accepted) and has not exceeded 32,667 miles you will have nothing further to pay. (2) Pay the Optional Final Repayment to own the vehicle or (3) Part exchange the vehicle subject to settlement of your existing finance agreement; new finance agreements are subject to status. Excludes Channel Islands and Isle of Man Dealers. Valid from 1st January 2027 and 31st March 2027. Offers may be varied or withdrawn at any time."
    - contentinfo [ref=e84]:
      - generic [ref=e85]:
        - paragraph [ref=e86]: Not finished? It's all here...
        - generic [ref=e87]:
          - button "Search for results" [ref=e88] [cursor=pointer]:
            - img "Search icon" [ref=e89]
          - searchbox "Search" [ref=e90]
        - generic [ref=e91]:
          - generic [ref=e92]: "Popular searches:"
          - list [ref=e93]:
            - listitem [ref=e94]:
              - link "Vitara" [ref=e95] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e97]:
              - link "Motability" [ref=e98] [cursor=pointer]:
                - /url: /search/?search=Motability&pageCount=1
            - listitem [ref=e100]:
              - link "Dealers" [ref=e101] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e103]:
              - link "Hybrid" [ref=e104] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e106]:
              - link "Contact" [ref=e107] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e109]:
              - link "Swift" [ref=e110] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
            - listitem [ref=e112]:
              - link "0% Car Finance" [ref=e113] [cursor=pointer]:
                - /url: /search/?search=0%25%20Car%20Finance&pageCount=1
            - listitem [ref=e115]:
              - link "Electric" [ref=e116] [cursor=pointer]:
                - /url: /search/?search=Electric&pageCount=1
      - generic [ref=e119]:
        - generic [ref=e120]:
          - generic [ref=e121]: Models
          - list [ref=e122]:
            - listitem [ref=e123]:
              - link "e Vitara" [ref=e124] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PWUlMjBWaXRhcmE
            - listitem [ref=e125]:
              - link "Swift" [ref=e126] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3aWZ0
            - listitem [ref=e127]:
              - link "S-Cross" [ref=e128] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVMtQ3Jvc3M
            - listitem [ref=e129]:
              - link "Vitara" [ref=e130] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVZpdGFyYQ
            - listitem [ref=e131]:
              - link "Across" [ref=e132] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/across/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFjcm9zcw
            - listitem [ref=e133]:
              - link "Ignis" [ref=e134] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/ignis/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUlnbmlz
            - listitem [ref=e135]:
              - link "Swace" [ref=e136] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swace/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3YWNl
            - listitem [ref=e137]:
              - link "Swift Sport" [ref=e138] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN3aWZ0JTIwU3BvcnQ
            - listitem [ref=e139]:
              - link "Jimny" [ref=e140] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/jimny/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUppbW55
        - generic [ref=e141]:
          - generic [ref=e142]: About Suzuki
          - list [ref=e143]:
            - listitem [ref=e144]:
              - link "About Us" [ref=e145] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFib3V0JTIwVXM
            - listitem [ref=e146]:
              - link "Awards" [ref=e147] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/awards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUF3YXJkcw
            - listitem [ref=e148]:
              - link "Contact Us" [ref=e149] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbnRhY3QlMjBVcw
            - listitem [ref=e150]:
              - link "Careers" [ref=e151] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhcmVlcnM
            - listitem [ref=e152]:
              - link "Apprenticeships" [ref=e153] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFwcHJlbnRpY2VzaGlwcw
        - generic [ref=e154]:
          - generic [ref=e155]: Business
          - list [ref=e156]:
            - listitem [ref=e157]:
              - link "Company Car Driver" [ref=e158] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/company-car/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbXBhbnklMjBDYXIlMjBEcml2ZXI
            - listitem [ref=e159]:
              - link "Fleet Managers" [ref=e160] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/fleet-manager/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZsZWV0JTIwTWFuYWdlcnM
            - listitem [ref=e161]:
              - link "Driving Instructors" [ref=e162] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/driving-school-programme/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PURyaXZpbmclMjBJbnN0cnVjdG9ycw
            - listitem [ref=e163]:
              - link "Suzuki Dealer Franchise" [ref=e164] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/franchised-suzuki-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSUyMERlYWxlciUyMEZyYW5jaGlzZQ
        - generic [ref=e165]:
          - generic [ref=e166]: Owners
          - list [ref=e167]:
            - listitem [ref=e168]:
              - link "Book a Service" [ref=e169] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2slMjBhJTIwU2VydmljZQ
            - listitem [ref=e170]:
              - link "Suzuki Servicing" [ref=e171] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/servicing/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSUyMFNlcnZpY2luZw
            - listitem [ref=e172]:
              - link "Handbooks" [ref=e173] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/using-your-car/owners-handbooks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUhhbmRib29rcw
        - generic [ref=e174]:
          - generic [ref=e175]: Suzuki Global
          - list [ref=e176]:
            - listitem [ref=e177]:
              - link "Bikes" [ref=e178] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJpa2Vz
            - listitem [ref=e179]:
              - link "ATV" [ref=e180] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFUVg
            - listitem [ref=e181]:
              - link "Marine" [ref=e182] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1hcmluZQ
        - generic [ref=e183]:
          - generic [ref=e184]: Useful Information
          - list [ref=e185]:
            - listitem [ref=e186]:
              - link "Privacy Policy" [ref=e187] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVByaXZhY3klMjBQb2xpY3k
            - listitem [ref=e188]:
              - link "Cookie Policy" [ref=e189] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvb2tpZSUyMFBvbGljeQ
            - listitem [ref=e190]:
              - link "Quality Policy" [ref=e191] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVF1YWxpdHklMjBQb2xpY3k
            - listitem [ref=e192]:
              - link "Legal" [ref=e193] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUxlZ2Fs
            - listitem [ref=e194]:
              - link "Section 172 Statement" [ref=e195] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNlY3Rpb24lMjAxNzIlMjBTdGF0ZW1lbnQ
            - listitem [ref=e196]:
              - link "Tax Strategy" [ref=e197] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVRheCUyMFN0cmF0ZWd5
            - listitem [ref=e198]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e199] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh1bWFuJTIwVHJhZmZpY2tpbmclMjBTdGF0ZW1lbnQ
                - text: Human Trafficking Statement
            - listitem [ref=e200]:
              - link "Certificate of Conformity" [ref=e201] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNlcnRpZmljYXRlJTIwb2YlMjBDb25mb3JtaXR5
            - listitem [ref=e202]:
              - link "Sitemap" [ref=e203] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNpdGVtYXA
            - listitem [ref=e204]:
              - link "Manage Cookies" [ref=e205] [cursor=pointer]:
                - /url: /new-cars/e-vitara/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - generic [ref=e206]:
          - generic [ref=e207]: Motability
          - list [ref=e208]:
            - listitem [ref=e209]:
              - link "What is Motability" [ref=e210] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/what-is-motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVdoYXQlMjBpcyUyME1vdGFiaWxpdHk
            - listitem [ref=e211]:
              - link "Motability Offers" [ref=e212] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1vdGFiaWxpdHklMjBPZmZlcnM
        - generic [ref=e213]:
          - generic [ref=e214]: Categories
          - list [ref=e215]:
            - listitem [ref=e216]:
              - link "Electric Cars" [ref=e217] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/electric-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUVsZWN0cmljJTIwQ2Fycw
            - listitem [ref=e218]:
              - link "SUV Cars" [ref=e219] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/suv-crossovers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNVViUyMENhcnM
            - listitem [ref=e220]:
              - link "Small Cars" [ref=e221] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/small-hatchbacks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNtYWxsJTIwQ2Fycw
            - listitem [ref=e222]:
              - link "Hybrid Cars" [ref=e223] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh5YnJpZCUyMENhcnM
            - listitem [ref=e224]:
              - link "City Cars" [ref=e225] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/city-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNpdHklMjBDYXJz
            - listitem [ref=e226]:
              - link "Automatic Cars" [ref=e227] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/automatic-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUF1dG9tYXRpYyUyMENhcnM
            - listitem [ref=e228]:
              - link "Family Cars" [ref=e229] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/family-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZhbWlseSUyMENhcnM
            - listitem [ref=e230]:
              - link "Plug-In Hybrid Cars" [ref=e231] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/plug-in-hybrid-electric-vehicles/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVBsdWctSW4lMjBIeWJyaWQlMjBDYXJz
            - listitem [ref=e232]:
              - link "AllGrip" [ref=e233] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/allgrip/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFsbEdyaXA
        - generic [ref=e234]:
          - generic [ref=e235]: Get your Suzuki
          - list [ref=e236]:
            - listitem [ref=e237]:
              - link "Request a Brochure" [ref=e238] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBhJTIwQnJvY2h1cmU
            - listitem [ref=e239]:
              - link "Find us" [ref=e240] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmQlMjB1cw
            - listitem [ref=e241]:
              - link "Request A Test Drive" [ref=e242] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBBJTIwVGVzdCUyMERyaXZl
            - listitem [ref=e243]:
              - link "Car Configurator" [ref=e244] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhciUyMENvbmZpZ3VyYXRvcg
            - listitem [ref=e245]:
              - link "Finance Calculator" [ref=e246] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVpbGQlMjB5b3VyJTIwZSUyMFZpdGFyYSUyMHdpdGglMjBvdXIlMjBDYXIlMjBDb25maWd1cmF0b3IlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmFuY2UlMjBDYWxjdWxhdG9y
        - generic [ref=e247]:
          - generic [ref=e248]: Suzuki on social media
          - generic [ref=e249]:
            - link "Visit our Facebook page (opens in new tab)" [ref=e250] [cursor=pointer]:
              - /url: http://facebook.com/suzukicarsuk/
            - link "Visit our X (formerly Twitter) page (opens in new tab)" [ref=e251] [cursor=pointer]:
              - /url: http://twitter.com/SuzukiCarsUK
            - link "Visit our Instagram page (opens in new tab)" [ref=e252] [cursor=pointer]:
              - /url: https://instagram.com/suzukicarsuk
            - link "Visit our YouTube page (opens in new tab)" [ref=e253] [cursor=pointer]:
              - /url: https://www.youtube.com/user/SuzukiCarsUK
      - list "Legal and policy links" [ref=e254]:
        - listitem [ref=e255]:
          - link "Quality Policy" [ref=e256] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e257]:
          - link "Human Trafficking Statement" [ref=e258] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e259]:
          - link "Manage Cookies" [ref=e260] [cursor=pointer]:
            - /url: /new-cars/e-vitara/configure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - listitem [ref=e261]:
          - link "Sitemap" [ref=e262] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e263] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e264]
  - generic:
    - text: ...
    - dialog [ref=e266]:
      - generic [ref=e267]:
        - generic [ref=e269]:
          - heading "Cookie Notice" [level=3] [ref=e271]
          - paragraph [ref=e272]:
            - text: By clicking ‘Accept All Cookies’, you agree to the storing of cookies on your device to enhance site navigation, analyse site usage, personalise advertisements, and assist in our marketing efforts.
            - link "Open Cookie Policy" [ref=e273] [cursor=pointer]:
              - /url: https://cars.suzuki.co.uk/privacy/cookie-policy/?
        - button "Ok" [ref=e277] [cursor=pointer]
  - alert [ref=e278]
```

# Test source

```ts
  975  |   });
  976  |   await allure.step("Click Login", async () => {
  977  |     await configurator.getByRole("button", { name: "Login" }).click();
  978  |   });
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
  1071 |   await allure.step("Click Configure", async () => {
  1072 |     await configureBtn.scrollIntoViewIfNeeded();
  1073 |     await expect(configureBtn).toBeVisible();
  1074 |     await expect(configureBtn).toBeEnabled();
> 1075 |     await configureBtn.click();
       |                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  1076 |   });
  1077 |   await allure.step("Select colour", async () => {
  1078 |     await configurator.locator("#swatch_ZZZ").click();
  1079 |   });
  1080 |   await allure.step("Click Summary", async () => {
  1081 |     await configurator.getByRole("button", { name: "Summary" }).click();
  1082 |   });
  1083 |   await allure.step("Click Finance Calculator", async () => {
  1084 |     await configurator.getByRole("button", { name: "Finance Calculator" }).click();
  1085 |   });
  1086 |   await allure.step("Select customer type Personal", async () => {
  1087 |     await page.locator("label").filter({ hasText: "Business" }).click();
  1088 |   });
  1089 |   await allure.step("Set monthly payments slider", async () => {
  1090 |     await page.getByRole("slider", { name: "How many monthly payments?" }).fill("30");
  1091 |   });
  1092 |   await allure.step("Set annual mileage slider", async () => {
  1093 |     await page.getByRole("slider", { name: "What's your annual mileage?" }).fill("14000");
  1094 |   });
  1095 |   await allure.step("Fill Deposit amount", async () => {
  1096 |     await page.getByRole("textbox", { name: "Deposit (Required)" }).fill("4000");
  1097 |   });
  1098 |   await allure.step("Click Calculate financing", async () => {
  1099 |     await page.getByRole("button", { name: "Calculate financing" }).click();
  1100 |   });
  1101 |   await allure.step("Click Submit to dealer", async () => {
  1102 |     await page.getByRole("button", { name: "Submit to dealer" }).click();
  1103 |   });
  1104 |   await allure.step("Enter postcode or location", async () => {
  1105 |     await page.getByRole("searchbox", { name: "Postcode or location" }).fill("mk4 4ae");
  1106 |   });
  1107 |   await allure.step("Click search", async () => {
  1108 |     await page.getByRole("button", { name: "Search postcode or location" }).click();
  1109 |   });
  1110 |   await allure.step("Click Your details", async () => {
  1111 |     await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1112 |   });
  1113 | 
  1114 |   //Personal details
  1115 |   const personalDetailsForm = new BusinessDetailsForm(page);
  1116 |   await personalDetailsForm.fillBusinessDetails();
  1117 | 
  1118 |   await allure.step("Fill Phone number", async () => {
  1119 |     await page.getByRole("textbox", { name: "Phone (required)" }).fill("022234324");
  1120 |   });
  1121 |   await allure.step("Accept Email opt in", async () => {
  1122 |     await page.getByRole("checkbox", { name: "Email" }).check();
  1123 |   });
  1124 |   await allure.step("Click Review details", async () => {
  1125 |     await page.getByRole("button", { name: "Review details" }).click();
  1126 |   });
  1127 |   
  1128 |   await allure.step("Click Review details", async () => {
  1129 |     await page.getByRole("button", { name: "Review details" }).first().click();
  1130 |   });
  1131 |   await allure.step("Verify Thank you message is displayed", async () => {
  1132 |     await expect(page.getByRole("heading", { name: "Thank you!" })).toBeVisible();
  1133 |   });
  1134 | });
  1135 | test("Business Enquiry - 24 cars", async ({ page }) => {
  1136 |   await allure.epic("Business Enquiry");
  1137 |   await allure.feature("Sending business enquiry for 24 cars");
  1138 |   await allure.severity(Severity.CRITICAL);
  1139 |   await allure.description("User is able to send a business enquiry for 24 cars");
  1140 |   await allure.owner("QA Team");
  1141 |   await allure.tag("smoke");
  1142 |   await page.goto(
  1143 |     "https://staging-cars.test-suzuki.co.uk/business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  1144 |   );
  1145 |   await acceptCookiesIfPresent(page);
  1146 | 
  1147 |   await allure.step("Select dealer option", async () => {
  1148 |   await page.getByRole("radio", { name: "Up to 24 cars Your nearest" }).check();
  1149 | });
  1150 | await allure.step("Click Choose a Dealer", async () => {
  1151 |   await page.getByRole("button", { name: "Choose a Dealer" }).click();
  1152 | });
  1153 | await allure.step("Enter postcode or location", async () => {
  1154 |   await page.getByRole("searchbox", { name: "Postcode or location" }).fill("MK4 4AE");
  1155 | });
  1156 | await allure.step("Click search", async () => {
  1157 |   await page.getByRole("button", { name: "Search postcode or location" }).click();
  1158 | });
  1159 | await allure.step("Click Your details", async () => {
  1160 |   await page.getByRole("button", { name: "Your details" }).nth(1).click();
  1161 | });
  1162 | 
  1163 | //Business details
  1164 | const businessDetailsForm = new BusinessDetailsForm(page);
  1165 | await businessDetailsForm.fillBusinessDetails();
  1166 | 
  1167 | await allure.step("Accept Email opt in", async () => {
  1168 |   await page.getByRole("checkbox", { name: "Email" }).check();
  1169 | });
  1170 | await allure.step("Click Review your enquiry", async () => {
  1171 |   await page.getByRole("button", { name: "Review your enquiry" }).click();
  1172 | });
  1173 | await allure.step("Click Send enquiry", async () => {
  1174 |   await page.getByRole("button", { name: "Send enquiry" }).click();
  1175 | });
```