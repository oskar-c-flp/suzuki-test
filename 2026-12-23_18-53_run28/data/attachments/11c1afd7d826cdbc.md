# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Business Enquiry - 25+ cars
- Location: tests/4W.spec.ts:1228:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Business Postcode (required)' })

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
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmluZCUyMHVz
            - listitem [ref=e16]:
              - link "Book a Test Drive" [ref=e17] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Qm9vayUyMGElMjBUZXN0JTIwRHJpdmU
            - listitem [ref=e20]:
              - link "Book a Service" [ref=e21] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Qm9vayUyMGElMjBTZXJ2aWNl
            - listitem [ref=e24]:
              - link "Request a callback" [ref=e25] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-call-back/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UmVxdWVzdCUyMGElMjBDYWxsYmFjaw
                - generic [ref=e27]: Request a Callback
            - listitem [ref=e28]:
              - link "Request a brochure" [ref=e29] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UmVxdWVzdCUyMGElMjBicm9jaHVyZQ
            - listitem [ref=e32]:
              - link "Finance Calculator" [ref=e33] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmluYW5jZSUyMENhbGN1bGF0b3I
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
              - heading "Business Enquiry" [level=1] [ref=e62]
              - paragraph [ref=e63]: Step 3 of 4
            - heading "Your details" [level=1] [ref=e64]
          - generic [ref=e65]:
            - generic [ref=e67]:
              - generic [ref=e68]:
                - heading "Your details:" [level=3] [ref=e69]
                - paragraph [ref=e71]: Tell us about you and your business so we can help you
              - generic [ref=e74]:
                - generic [ref=e75]:
                  - generic [ref=e77]:
                    - generic [ref=e78]:
                      - generic [ref=e79]: List collapsed.
                      - generic:
                        - generic:
                          - text: Title
                          - generic: required
                          - generic: (required)
                      - combobox "Title required" [ref=e81] [cursor=pointer]:
                        - generic [ref=e82]: Mr
                    - paragraph
                  - generic [ref=e83]:
                    - generic [ref=e84]:
                      - generic [ref=e85]:
                        - text: First name
                        - generic [ref=e86]: (required)
                        - text: (required)
                      - textbox "First name (required)" [ref=e87]:
                        - /placeholder: ""
                        - text: Test
                    - paragraph
                  - generic [ref=e88]:
                    - generic [ref=e89]:
                      - generic [ref=e90]:
                        - text: Last name
                        - generic [ref=e91]: (required)
                        - text: (required)
                      - textbox "Last name (required)" [ref=e92]:
                        - /placeholder: ""
                        - text: Data
                    - paragraph
                  - generic [ref=e93]:
                    - generic [ref=e94]:
                      - generic [ref=e95]:
                        - text: Job title
                        - generic [ref=e96]: (required)
                        - text: (required)
                      - textbox "Job title (required)" [ref=e97]:
                        - /placeholder: ""
                        - text: Test
                    - paragraph
                  - generic [ref=e98]:
                    - generic [ref=e99]:
                      - generic [ref=e100]:
                        - text: Business email
                        - generic [ref=e101]: (required)
                        - text: (required)
                      - textbox "Business email (required)" [ref=e102]:
                        - /placeholder: ""
                        - text: hello@suzuki.co.uk
                    - paragraph
                  - generic [ref=e103]:
                    - generic [ref=e104]:
                      - generic [ref=e105]:
                        - text: Business phone
                        - generic [ref=e106]: (required)
                        - text: (required)
                      - textbox "Business phone (required)" [ref=e107]:
                        - /placeholder: ""
                        - text: "022634646"
                    - paragraph
                - generic [ref=e108]:
                  - heading "Business Details:" [level=3] [ref=e109]
                  - generic [ref=e110]:
                    - generic [ref=e111]:
                      - generic [ref=e112]:
                        - text: Business name
                        - generic [ref=e113]: (required)
                        - text: (required)
                      - textbox "Business name (required)" [active] [ref=e114]:
                        - /placeholder: ""
                        - text: Test
                    - paragraph
                  - generic [ref=e116]:
                    - generic [ref=e117]:
                      - generic [ref=e118]: Business postcode *
                      - textbox "Business postcode *" [ref=e119]
                    - img "search" [ref=e121] [cursor=pointer]
                  - generic [ref=e122]:
                    - generic [ref=e123]:
                      - generic [ref=e124]:
                        - text: Building number / name
                        - generic [ref=e125]: (required)
                        - text: (required)
                      - textbox "Building number / name (required)" [ref=e126]:
                        - /placeholder: ""
                    - paragraph
                  - generic [ref=e127]:
                    - generic [ref=e128]:
                      - generic [ref=e129]:
                        - text: Street name
                        - generic [ref=e130]: (required)
                        - text: (required)
                      - textbox "Street name (required)" [ref=e131]:
                        - /placeholder: ""
                    - paragraph
                  - generic [ref=e132]:
                    - generic [ref=e133]:
                      - generic [ref=e134]:
                        - text: Town
                        - generic [ref=e135]: (required)
                        - text: (required)
                      - textbox "Town (required)" [ref=e136]:
                        - /placeholder: ""
                    - paragraph
                  - generic [ref=e137]:
                    - generic [ref=e138]:
                      - generic [ref=e139]:
                        - text: County
                        - generic [ref=e140]: (required)
                        - text: (required)
                      - textbox "County (required)" [ref=e141]:
                        - /placeholder: ""
                    - paragraph
                - generic [ref=e143]:
                  - text: Suzuki GB PLC and our
                  - link "authorised dealer network (opens in new tab)" [ref=e145] [cursor=pointer]:
                    - /url: /find-a-dealer/
                    - text: authorised dealer network
                    - generic [ref=e146]: (opens in new tab)
                  - text: value your privacy and are committed to protecting your data. If you'd like to receive updates on news, offers, and services, simply OPT IN by checking the boxes below.
                - generic [ref=e147]:
                  - generic [ref=e148]:
                    - generic [ref=e149]: Phone
                    - checkbox "Phone" [ref=e151] [cursor=pointer]
                  - generic [ref=e152]:
                    - generic [ref=e153]: Email
                    - checkbox "Email" [ref=e155] [cursor=pointer]
                  - generic [ref=e156]:
                    - generic [ref=e157]: SMS
                    - checkbox "SMS" [ref=e159] [cursor=pointer]
                - generic [ref=e161]:
                  - text: To find out more, please see
                  - link "SGB’s Privacy Policy (opens in new tab)" [ref=e163] [cursor=pointer]:
                    - /url: /privacy/
                    - text: SGB’s Privacy Policy
                    - generic [ref=e164]: (opens in new tab)
                  - text: . You can withdraw your consent to receiving communications at any time by emailing
                  - link "customerservices@suzuki.co.uk" [ref=e165] [cursor=pointer]:
                    - /url: mailto:customerservices@suzuki.co.uk
                  - text: .
            - button "Review your enquiry" [disabled] [ref=e168]
        - status [ref=e171]
      - button "Review your enquiry" [disabled] [ref=e173]
      - button [ref=e177] [cursor=pointer]:
        - img "Back to Top" [ref=e178]
    - contentinfo [ref=e179]:
      - generic [ref=e180]:
        - paragraph [ref=e181]: Not finished? It's all here...
        - generic [ref=e182]:
          - button "Search for results" [ref=e183] [cursor=pointer]:
            - img "Search icon" [ref=e184]
          - searchbox "Search" [ref=e185]
        - generic [ref=e186]:
          - generic [ref=e187]: "Popular searches:"
          - list [ref=e188]:
            - listitem [ref=e189]:
              - link "Vitara" [ref=e190] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e192]:
              - link "Motability" [ref=e193] [cursor=pointer]:
                - /url: /search/?search=Motability&pageCount=1
            - listitem [ref=e195]:
              - link "Dealers" [ref=e196] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e198]:
              - link "Hybrid" [ref=e199] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e201]:
              - link "Contact" [ref=e202] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e204]:
              - link "Swift" [ref=e205] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
            - listitem [ref=e207]:
              - link "0% Car Finance" [ref=e208] [cursor=pointer]:
                - /url: /search/?search=0%25%20Car%20Finance&pageCount=1
            - listitem [ref=e210]:
              - link "Electric" [ref=e211] [cursor=pointer]:
                - /url: /search/?search=Electric&pageCount=1
      - generic [ref=e214]:
        - generic [ref=e215]:
          - generic [ref=e216]: Models
          - list [ref=e217]:
            - listitem [ref=e218]:
              - link "e Vitara" [ref=e219] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9ZSUyMFZpdGFyYQ
            - listitem [ref=e220]:
              - link "Swift" [ref=e221] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U3dpZnQ
            - listitem [ref=e222]:
              - link "S-Cross" [ref=e223] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Uy1Dcm9zcw
            - listitem [ref=e224]:
              - link "Vitara" [ref=e225] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Vml0YXJh
            - listitem [ref=e226]:
              - link "Across" [ref=e227] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/across/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QWNyb3Nz
            - listitem [ref=e228]:
              - link "Ignis" [ref=e229] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/ignis/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9SWduaXM
            - listitem [ref=e230]:
              - link "Swace" [ref=e231] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swace/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U3dhY2U
            - listitem [ref=e232]:
              - link "Swift Sport" [ref=e233] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U3dpZnQlMjBTcG9ydA
            - listitem [ref=e234]:
              - link "Jimny" [ref=e235] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/jimny/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Smltbnk
        - generic [ref=e236]:
          - generic [ref=e237]: About Suzuki
          - list [ref=e238]:
            - listitem [ref=e239]:
              - link "About Us" [ref=e240] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QWJvdXQlMjBVcw
            - listitem [ref=e241]:
              - link "Awards" [ref=e242] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/awards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QXdhcmRz
            - listitem [ref=e243]:
              - link "Contact Us" [ref=e244] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q29udGFjdCUyMFVz
            - listitem [ref=e245]:
              - link "Careers" [ref=e246] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q2FyZWVycw
            - listitem [ref=e247]:
              - link "Apprenticeships" [ref=e248] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QXBwcmVudGljZXNoaXBz
        - generic [ref=e249]:
          - generic [ref=e250]: Business
          - list [ref=e251]:
            - listitem [ref=e252]:
              - link "Company Car Driver" [ref=e253] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/company-car/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q29tcGFueSUyMENhciUyMERyaXZlcg
            - listitem [ref=e254]:
              - link "Fleet Managers" [ref=e255] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/fleet-manager/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmxlZXQlMjBNYW5hZ2Vycw
            - listitem [ref=e256]:
              - link "Driving Instructors" [ref=e257] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/driving-school-programme/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RHJpdmluZyUyMEluc3RydWN0b3Jz
            - listitem [ref=e258]:
              - link "Suzuki Dealer Franchise" [ref=e259] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/franchised-suzuki-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U3V6dWtpJTIwRGVhbGVyJTIwRnJhbmNoaXNl
        - generic [ref=e260]:
          - generic [ref=e261]: Owners
          - list [ref=e262]:
            - listitem [ref=e263]:
              - link "Book a Service" [ref=e264] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Qm9vayUyMGElMjBTZXJ2aWNl
            - listitem [ref=e265]:
              - link "Suzuki Servicing" [ref=e266] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/servicing/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U3V6dWtpJTIwU2VydmljaW5n
            - listitem [ref=e267]:
              - link "Handbooks" [ref=e268] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/using-your-car/owners-handbooks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9SGFuZGJvb2tz
        - generic [ref=e269]:
          - generic [ref=e270]: Suzuki Global
          - list [ref=e271]:
            - listitem [ref=e272]:
              - link "Bikes" [ref=e273] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QmlrZXM
            - listitem [ref=e274]:
              - link "ATV" [ref=e275] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QVRW
            - listitem [ref=e276]:
              - link "Marine" [ref=e277] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9TWFyaW5l
        - generic [ref=e278]:
          - generic [ref=e279]: Useful Information
          - list [ref=e280]:
            - listitem [ref=e281]:
              - link "Privacy Policy" [ref=e282] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UHJpdmFjeSUyMFBvbGljeQ
            - listitem [ref=e283]:
              - link "Cookie Policy" [ref=e284] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q29va2llJTIwUG9saWN5
            - listitem [ref=e285]:
              - link "Quality Policy" [ref=e286] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UXVhbGl0eSUyMFBvbGljeQ
            - listitem [ref=e287]:
              - link "Legal" [ref=e288] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9TGVnYWw
            - listitem [ref=e289]:
              - link "Section 172 Statement" [ref=e290] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U2VjdGlvbiUyMDE3MiUyMFN0YXRlbWVudA
            - listitem [ref=e291]:
              - link "Tax Strategy" [ref=e292] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9VGF4JTIwU3RyYXRlZ3k
            - listitem [ref=e293]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e294] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9SHVtYW4lMjBUcmFmZmlja2luZyUyMFN0YXRlbWVudA
                - text: Human Trafficking Statement
            - listitem [ref=e295]:
              - link "Certificate of Conformity" [ref=e296] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q2VydGlmaWNhdGUlMjBvZiUyMENvbmZvcm1pdHk
            - listitem [ref=e297]:
              - link "Sitemap" [ref=e298] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U2l0ZW1hcA
            - listitem [ref=e299]:
              - link "Manage Cookies" [ref=e300] [cursor=pointer]:
                - /url: /business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - generic [ref=e301]:
          - generic [ref=e302]: Motability
          - list [ref=e303]:
            - listitem [ref=e304]:
              - link "What is Motability" [ref=e305] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/what-is-motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9V2hhdCUyMGlzJTIwTW90YWJpbGl0eQ
            - listitem [ref=e306]:
              - link "Motability Offers" [ref=e307] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9TW90YWJpbGl0eSUyME9mZmVycw
        - generic [ref=e308]:
          - generic [ref=e309]: Categories
          - list [ref=e310]:
            - listitem [ref=e311]:
              - link "Electric Cars" [ref=e312] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/electric-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RWxlY3RyaWMlMjBDYXJz
            - listitem [ref=e313]:
              - link "SUV Cars" [ref=e314] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/suv-crossovers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U1VWJTIwQ2Fycw
            - listitem [ref=e315]:
              - link "Small Cars" [ref=e316] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/small-hatchbacks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U21hbGwlMjBDYXJz
            - listitem [ref=e317]:
              - link "Hybrid Cars" [ref=e318] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9SHlicmlkJTIwQ2Fycw
            - listitem [ref=e319]:
              - link "City Cars" [ref=e320] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/city-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q2l0eSUyMENhcnM
            - listitem [ref=e321]:
              - link "Automatic Cars" [ref=e322] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/automatic-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QXV0b21hdGljJTIwQ2Fycw
            - listitem [ref=e323]:
              - link "Family Cars" [ref=e324] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/family-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmFtaWx5JTIwQ2Fycw
            - listitem [ref=e325]:
              - link "Plug-In Hybrid Cars" [ref=e326] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/plug-in-hybrid-electric-vehicles/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UGx1Zy1JbiUyMEh5YnJpZCUyMENhcnM
            - listitem [ref=e327]:
              - link "AllGrip" [ref=e328] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/allgrip/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QWxsR3JpcA
        - generic [ref=e329]:
          - generic [ref=e330]: Get your Suzuki
          - list [ref=e331]:
            - listitem [ref=e332]:
              - link "Request a Brochure" [ref=e333] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UmVxdWVzdCUyMGElMjBCcm9jaHVyZQ
            - listitem [ref=e334]:
              - link "Find us" [ref=e335] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmluZCUyMHVz
            - listitem [ref=e336]:
              - link "Request A Test Drive" [ref=e337] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UmVxdWVzdCUyMEElMjBUZXN0JTIwRHJpdmU
            - listitem [ref=e338]:
              - link "Car Configurator" [ref=e339] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q2FyJTIwQ29uZmlndXJhdG9y
            - listitem [ref=e340]:
              - link "Finance Calculator" [ref=e341] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9QnVzaW5lc3MlMjBFbnF1aXJ5JTIwRm9ybSUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmluYW5jZSUyMENhbGN1bGF0b3I
        - generic [ref=e342]:
          - generic [ref=e343]: Suzuki on social media
          - generic [ref=e344]:
            - link "Visit our Facebook page (opens in new tab)" [ref=e345] [cursor=pointer]:
              - /url: http://facebook.com/suzukicarsuk/
            - link "Visit our X (formerly Twitter) page (opens in new tab)" [ref=e346] [cursor=pointer]:
              - /url: http://twitter.com/SuzukiCarsUK
            - link "Visit our Instagram page (opens in new tab)" [ref=e347] [cursor=pointer]:
              - /url: https://instagram.com/suzukicarsuk
            - link "Visit our YouTube page (opens in new tab)" [ref=e348] [cursor=pointer]:
              - /url: https://www.youtube.com/user/SuzukiCarsUK
      - list "Legal and policy links" [ref=e349]:
        - listitem [ref=e350]:
          - link "Quality Policy" [ref=e351] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e352]:
          - link "Human Trafficking Statement" [ref=e353] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e354]:
          - link "Manage Cookies" [ref=e355] [cursor=pointer]:
            - /url: /business/enquiry/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
        - listitem [ref=e356]:
          - link "Sitemap" [ref=e357] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e358] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e359]
  - generic: ...
  - alert [ref=e360]
```

# Test source

```ts
  75  |     });
  76  |     await allure.step("Fill Postcode", async () => {
  77  |       await this.page
  78  |         .getByRole("textbox", { name: "Postcode (required)" })
  79  |         .fill("SW1W 0NY");
  80  |     });
  81  |     await allure.step("Fill Building number / name", async () => {
  82  |       await this.page
  83  |         .getByRole("textbox", { name: "Building number / name (" })
  84  |         .fill("7E");
  85  |     });
  86  |     await allure.step("Fill Email", async () => {
  87  |       await this.page
  88  |         .getByRole("textbox", { name: "Email (required)" })
  89  |         .fill("test@gmail.com");
  90  |     });
  91  |     await allure.step("Fill Phone number", async () => {
  92  |       await this.page
  93  |         .getByRole("textbox", { name: "Phone Number (required)" })
  94  |         .fill("022845456");
  95  |     });
  96  |   }
  97  | }
  98  | export class CallbackDetailsFormROI {
  99  |   constructor(private page: Page) {}
  100 | 
  101 |   async fillCallbackDetailsROI() {
  102 |     await allure.step("Select title", async () => {
  103 |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  104 |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  105 |     });
  106 |     await allure.step("Fill First name and Last name fields", async () => {
  107 |       await this.page
  108 |         .getByRole("textbox", { name: "First name (required)" })
  109 |         .fill("Test");
  110 |       await this.page
  111 |         .getByRole("textbox", { name: "Last name (required)" })
  112 |         .fill("Data");
  113 |     });
  114 |     await allure.step("Fill Postcode", async () => {
  115 |       await this.page
  116 |         .getByRole("textbox", { name: "Eircode (required)" })
  117 |         .fill("SW1W 0NY");
  118 |     });
  119 |     await allure.step("Fill Building number / name", async () => {
  120 |       await this.page
  121 |         .getByRole("textbox", { name: "Building number / name (" })
  122 |         .fill("7E");
  123 |     });
  124 |     await allure.step("Fill Email", async () => {
  125 |       await this.page
  126 |         .getByRole("textbox", { name: "Email (required)" })
  127 |         .fill("test@gmail.com");
  128 |     });
  129 |     await allure.step("Fill Phone number", async () => {
  130 |       await this.page
  131 |         .getByRole("textbox", { name: "Phone Number (required)" })
  132 |         .fill("022845456");
  133 |     });
  134 |   }
  135 | }
  136 | export class BusinessDetailsForm {
  137 |   constructor(private page: Page) {}
  138 | 
  139 |   async fillBusinessDetails() {
  140 |     await allure.step("Select title", async () => {
  141 |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  142 |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  143 |     });
  144 |     await allure.step("Fill First name and Last name fields", async () => {
  145 |       await this.page
  146 |         .getByRole("textbox", { name: "First Name (required)" })
  147 |         .fill("Test");
  148 |       await this.page
  149 |         .getByRole("textbox", { name: "Last Name (required)" })
  150 |         .fill("Data");
  151 |     });
  152 |     await allure.step("Fill Job title", async () => {
  153 |       await this.page
  154 |         .getByRole("textbox", { name: "Job Title (required)" })
  155 |         .fill("Test");
  156 |     });
  157 |     await allure.step("Fill Business email", async () => {
  158 |       await this.page
  159 |         .getByRole("textbox", { name: "Business email (required)" })
  160 |         .fill("hello@suzuki.co.uk");
  161 |     });
  162 |     await allure.step("Fill Business phone", async () => {
  163 |       await this.page
  164 |         .getByRole("textbox", { name: "Business Phone (required)" })
  165 |         .fill("022634646");
  166 |     });
  167 |     await allure.step("Fill Business name", async () => {
  168 |       await this.page
  169 |         .getByRole("textbox", { name: "Business name (required)" })
  170 |         .fill("Test");
  171 |     });
  172 |     await allure.step("Fill Business postcode", async () => {
  173 |       await this.page
  174 |         .getByRole("textbox", { name: "Business Postcode (required)" })
> 175 |         .fill("MK4 4AE");
      |          ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  176 |     });
  177 |     // await allure.step("Fill Business postcode", async () => {
  178 |     //   await this.page.getByRole('textbox', { name: 'Business postcode *' }).fill("MK4 4AE");
  179 |     // });
  180 |     await allure.step("Fill Building number / name", async () => {
  181 |       await this.page
  182 |         .getByRole("textbox", { name: "Building number / name (" })
  183 |         .fill("7e");
  184 |     });
  185 |     await allure.step("Fill Street name", async () => {
  186 |       await this.page
  187 |         .getByRole("textbox", { name: "Street name (required)" })
  188 |         .fill("Street");
  189 |     });
  190 |     await allure.step("Fill Town", async () => {
  191 |       await this.page
  192 |         .getByRole("textbox", { name: "Town (required)" })
  193 |         .fill("Town");
  194 |     });
  195 |     await allure.step("Fill County", async () => {
  196 |       await this.page
  197 |         .getByRole("textbox", { name: "County (required)" })
  198 |         .fill("County");
  199 |     });
  200 |   }
  201 | }
  202 | export class MotabilityDetailsFormROI {
  203 |   constructor(private page: Page) {}
  204 | 
  205 |   async fillMotabilityDetailsROI() {
  206 |     await allure.step("Select title", async () => {
  207 |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  208 |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  209 |     });
  210 |     await allure.step("Fill First name and Last name fields", async () => {
  211 |       await this.page
  212 |         .getByRole("textbox", { name: "First name (required)" })
  213 |         .fill("Test");
  214 |       await this.page
  215 |         .getByRole("textbox", { name: "Last name (required)" })
  216 |         .fill("Data");
  217 |     });
  218 |     await allure.step("Fill Postcode", async () => {
  219 |       await this.page
  220 |         .getByRole("textbox", { name: "Eircode (required)" })
  221 |         .fill("D02 Y006");
  222 |     });
  223 |     await allure.step("Fill Building number / name", async () => {
  224 |       await this.page
  225 |         .getByRole("textbox", { name: "Building number / name (" })
  226 |         .fill("7E");
  227 |     });
  228 |     await allure.step("Fill Email", async () => {
  229 |       await this.page
  230 |         .getByRole("textbox", { name: "Email (required)" })
  231 |         .fill("test@gmail.com");
  232 |     });
  233 |     await allure.step("Fill Phone number", async () => {
  234 |       await this.page
  235 |         .getByRole("textbox", { name: "Phone Number (required)" })
  236 |         .fill("022845456");
  237 |     });
  238 |   }
  239 | }
  240 | export class BusinessDetailsFormROI {
  241 |   constructor(private page: Page) {}
  242 | 
  243 |   async fillBusinessDetailsROI() {
  244 |     await allure.step("Select title", async () => {
  245 |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  246 |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  247 |     });
  248 |     await allure.step("Fill First name and Last name fields", async () => {
  249 |       await this.page
  250 |         .getByRole("textbox", { name: "First Name (required)" })
  251 |         .fill("Test");
  252 |       await this.page
  253 |         .getByRole("textbox", { name: "Last Name (required)" })
  254 |         .fill("Data");
  255 |     });
  256 |     await allure.step("Fill Job title", async () => {
  257 |       await this.page
  258 |         .getByRole("textbox", { name: "Job Title (required)" })
  259 |         .fill("Test");
  260 |     });
  261 |     await allure.step("Fill Business email", async () => {
  262 |       await this.page
  263 |         .getByRole("textbox", { name: "Business email (required)" })
  264 |         .fill("hello@suzuki.co.uk");
  265 |     });
  266 |     await allure.step("Fill Business phone", async () => {
  267 |       await this.page
  268 |         .getByRole("textbox", { name: "Business Phone (required)" })
  269 |         .fill("022634646");
  270 |     });
  271 |     await allure.step("Fill Business name", async () => {
  272 |       await this.page
  273 |         .getByRole("textbox", { name: "Business name (required)" })
  274 |         .fill("Test");
  275 |     });
```