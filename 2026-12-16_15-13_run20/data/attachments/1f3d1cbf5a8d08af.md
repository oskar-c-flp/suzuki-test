# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Business Enquiry - 25+ cars
- Location: tests/4W.spec.ts:1181:5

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
  69  | export class PersonalDetailsForm {
  70  |   constructor(private page: Page) {}
  71  | 
  72  |   async fillPersonalDetails() {
  73  |     await allure.step("Select title", async () => {
  74  |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  75  |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  76  |     });
  77  |     await allure.step("Fill First name and last name", async () => {
  78  |       await this.page
  79  |         .getByRole("textbox", { name: "First Name (required)" })
  80  |         .fill("Test");
  81  |       await this.page
  82  |         .getByRole("textbox", { name: "Last Name (required)" })
  83  |         .fill("Data");
  84  |     });
  85  |     await allure.step("Fill Email", async () => {
  86  |       await this.page
  87  |         .getByRole("textbox", { name: "Email (required)" })
  88  |         .fill("hello@suzuki.co.uk");
  89  |     });
  90  |   }
  91  | }
  92  | export class MotabilityDetailsForm {
  93  |   constructor(private page: Page) {}
  94  | 
  95  |   async fillMotabilityDetails() {
  96  |     await allure.step("Select title", async () => {
  97  |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  98  |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  99  |     });
  100 |     await allure.step("Fill First name and Last name fields", async () => {
  101 |       await this.page
  102 |         .getByRole("textbox", { name: "First name (required)" })
  103 |         .fill("Test");
  104 |       await this.page
  105 |         .getByRole("textbox", { name: "Last name (required)" })
  106 |         .fill("Data");
  107 |     });
  108 |     await allure.step("Fill Postcode", async () => {
  109 |       await this.page
  110 |         .getByRole("textbox", { name: "Postcode (required)" })
  111 |         .fill("SW1W 0NY");
  112 |     });
  113 |     await allure.step("Fill Building number / name", async () => {
  114 |       await this.page
  115 |         .getByRole("textbox", { name: "Building number / name (" })
  116 |         .fill("7E");
  117 |     });
  118 |     await allure.step("Fill Email", async () => {
  119 |       await this.page
  120 |         .getByRole("textbox", { name: "Email (required)" })
  121 |         .fill("test@gmail.com");
  122 |     });
  123 |     await allure.step("Fill Phone number", async () => {
  124 |       await this.page
  125 |         .getByRole("textbox", { name: "Phone Number (required)" })
  126 |         .fill("022845456");
  127 |     });
  128 |   }
  129 | }
  130 | export class BusinessDetailsForm {
  131 |   constructor(private page: Page) {}
  132 | 
  133 |   async fillBusinessDetails() {
  134 |     await allure.step("Select title", async () => {
  135 |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  136 |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  137 |     });
  138 |     await allure.step("Fill First name and Last name fields", async () => {
  139 |       await this.page
  140 |         .getByRole("textbox", { name: "First Name (required)" })
  141 |         .fill("Test");
  142 |       await this.page
  143 |         .getByRole("textbox", { name: "Last Name (required)" })
  144 |         .fill("Data");
  145 |     });
  146 |     await allure.step("Fill Job title", async () => {
  147 |       await this.page
  148 |         .getByRole("textbox", { name: "Job Title (required)" })
  149 |         .fill("Test");
  150 |     });
  151 |     await allure.step("Fill Business email", async () => {
  152 |       await this.page
  153 |         .getByRole("textbox", { name: "Business email (required)" })
  154 |         .fill("hello@suzuki.co.uk");
  155 |     });
  156 |     await allure.step("Fill Business phone", async () => {
  157 |       await this.page
  158 |         .getByRole("textbox", { name: "Business Phone (required)" })
  159 |         .fill("022634646");
  160 |     });
  161 |     await allure.step("Fill Business name", async () => {
  162 |       await this.page
  163 |         .getByRole("textbox", { name: "Business name (required)" })
  164 |         .fill("Test");
  165 |     });
  166 |     await allure.step("Fill Business postcode", async () => {
  167 |       await this.page
  168 |         .getByRole("textbox", { name: "Business Postcode (required)" })
> 169 |         .fill("MK4 4AE");
      |          ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  170 |     });
  171 |     // await allure.step("Fill Business postcode", async () => {
  172 |     //   await this.page.getByRole('textbox', { name: 'Business postcode *' }).fill("MK4 4AE");
  173 |     // });
  174 |     await allure.step("Fill Building number / name", async () => {
  175 |       await this.page
  176 |         .getByRole("textbox", { name: "Building number / name (" })
  177 |         .fill("7e");
  178 |     });
  179 |     await allure.step("Fill Street name", async () => {
  180 |       await this.page
  181 |         .getByRole("textbox", { name: "Street name (required)" })
  182 |         .fill("Street");
  183 |     });
  184 |     await allure.step("Fill Town", async () => {
  185 |       await this.page
  186 |         .getByRole("textbox", { name: "Town (required)" })
  187 |         .fill("Town");
  188 |     });
  189 |     await allure.step("Fill County", async () => {
  190 |       await this.page
  191 |         .getByRole("textbox", { name: "County (required)" })
  192 |         .fill("County");
  193 |     });
  194 |   }
  195 | }
  196 | export class MotabilityDetailsFormROI {
  197 |   constructor(private page: Page) {}
  198 | 
  199 |   async fillMotabilityDetailsROI() {
  200 |     await allure.step("Select title", async () => {
  201 |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  202 |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  203 |     });
  204 |     await allure.step("Fill First name and Last name fields", async () => {
  205 |       await this.page
  206 |         .getByRole("textbox", { name: "First name (required)" })
  207 |         .fill("Test");
  208 |       await this.page
  209 |         .getByRole("textbox", { name: "Last name (required)" })
  210 |         .fill("Data");
  211 |     });
  212 |     await allure.step("Fill Postcode", async () => {
  213 |       await this.page
  214 |         .getByRole("textbox", { name: "Eircode (required)" })
  215 |         .fill("D02 X285");
  216 |     });
  217 |     await allure.step("Fill Building number / name", async () => {
  218 |       await this.page
  219 |         .getByRole("textbox", { name: "Building number / name (" })
  220 |         .fill("7E");
  221 |     });
  222 |     await allure.step("Fill Email", async () => {
  223 |       await this.page
  224 |         .getByRole("textbox", { name: "Email (required)" })
  225 |         .fill("test@gmail.com");
  226 |     });
  227 |     await allure.step("Fill Phone number", async () => {
  228 |       await this.page
  229 |         .getByRole("textbox", { name: "Phone Number (required)" })
  230 |         .fill("022845456");
  231 |     });
  232 |   }
  233 | }
  234 | export class BusinessDetailsFormROI {
  235 |   constructor(private page: Page) {}
  236 | 
  237 |   async fillBusinessDetailsROI() {
  238 |     await allure.step("Select title", async () => {
  239 |       await this.page.getByRole("combobox", { name: "Select Title" }).click();
  240 |       await this.page.getByRole("option", { name: "Mr", exact: true }).click();
  241 |     });
  242 |     await allure.step("Fill First name and Last name fields", async () => {
  243 |       await this.page
  244 |         .getByRole("textbox", { name: "First Name (required)" })
  245 |         .fill("Test");
  246 |       await this.page
  247 |         .getByRole("textbox", { name: "Last Name (required)" })
  248 |         .fill("Data");
  249 |     });
  250 |     await allure.step("Fill Job title", async () => {
  251 |       await this.page
  252 |         .getByRole("textbox", { name: "Job Title (required)" })
  253 |         .fill("Test");
  254 |     });
  255 |     await allure.step("Fill Business email", async () => {
  256 |       await this.page
  257 |         .getByRole("textbox", { name: "Business email (required)" })
  258 |         .fill("hello@suzuki.co.uk");
  259 |     });
  260 |     await allure.step("Fill Business phone", async () => {
  261 |       await this.page
  262 |         .getByRole("textbox", { name: "Business Phone (required)" })
  263 |         .fill("022634646");
  264 |     });
  265 |     await allure.step("Fill Business name", async () => {
  266 |       await this.page
  267 |         .getByRole("textbox", { name: "Business name (required)" })
  268 |         .fill("Test");
  269 |     });
```