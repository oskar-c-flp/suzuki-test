# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 4W.spec.ts >> Find a dealer - Request a callback
- Location: tests\4W.spec.ts:470:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Review details' }) resolved to 2 elements:
    1) <button type="button" class="styles_button_wrapper__M3BJg ">…</button> aka getByRole('button', { name: 'Review details' }).first()
    2) <button type="button" class="styles_button_wrapper__M3BJg ">…</button> aka getByRole('button', { name: 'Review details' }).nth(1)

Call log:
  - waiting for getByRole('button', { name: 'Review details' })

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
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmluZCUyMHVz
            - listitem [ref=e16]:
              - link "Book a Test Drive" [ref=e17] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Qm9vayUyMGElMjBUZXN0JTIwRHJpdmU
            - listitem [ref=e20]:
              - link "Book a Service" [ref=e21] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Qm9vayUyMGElMjBTZXJ2aWNl
            - listitem [ref=e24]:
              - link "Request a callback" [ref=e25] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-call-back/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UmVxdWVzdCUyMGElMjBDYWxsYmFjaw
                - generic [ref=e27]: Request a Callback
            - listitem [ref=e28]:
              - link "Request a brochure" [ref=e29] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UmVxdWVzdCUyMGElMjBicm9jaHVyZQ
            - listitem [ref=e32]:
              - link "Finance Calculator" [ref=e33] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmluYW5jZSUyMENhbGN1bGF0b3I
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
              - heading "Request a callback" [level=1] [ref=e62]
              - paragraph [ref=e63]: Step 2 of 3
            - heading "Your details" [level=2] [ref=e64]
          - generic [ref=e65]:
            - generic [ref=e68]:
              - 'group "Are you a Personal, Motability or Business Customer? More information: Enquiry Type" [ref=e69]':
                - generic [ref=e70]:
                  - generic [ref=e71]: Are you a Personal, Motability or Business Customer?
                  - 'button "More information: Enquiry Type" [ref=e72] [cursor=pointer]'
                - generic [ref=e74]:
                  - generic [ref=e76]:
                    - generic [ref=e77]: Personal
                    - radio "Customer type Personal" [checked] [ref=e78] [cursor=pointer]
                  - generic [ref=e80]:
                    - generic [ref=e81]: Motability
                    - radio "Customer type Motability" [ref=e82] [cursor=pointer]
                  - generic [ref=e84]:
                    - generic [ref=e85]: Business
                    - radio "Customer type Business" [ref=e86] [cursor=pointer]
              - paragraph
              - paragraph [ref=e89]: Please leave your details and we will call you with all the information you need
              - generic [ref=e91]:
                - generic [ref=e92]:
                  - generic [ref=e93]:
                    - generic [ref=e94]: List collapsed.
                    - generic:
                      - generic:
                        - text: Title
                        - generic: required
                        - generic: (required)
                    - combobox "Title required" [ref=e96] [cursor=pointer]:
                      - generic [ref=e97]: Mr
                  - paragraph
                - generic [ref=e98]:
                  - generic [ref=e99]:
                    - generic [ref=e100]:
                      - text: First name
                      - generic [ref=e101]: (required)
                      - text: (required)
                    - textbox "First name (required)" [ref=e102]:
                      - /placeholder: ""
                      - text: Test
                  - paragraph
                - generic [ref=e103]:
                  - generic [ref=e104]:
                    - generic [ref=e105]:
                      - text: Last name
                      - generic [ref=e106]: (required)
                      - text: (required)
                    - textbox "Last name (required)" [ref=e107]:
                      - /placeholder: ""
                      - text: Data
                  - paragraph
                - generic [ref=e109]:
                  - generic [ref=e110]:
                    - generic [ref=e111]:
                      - text: Postcode
                      - generic [ref=e112]: (required)
                      - text: (required)
                    - textbox "Postcode (required)" [ref=e113]:
                      - /placeholder: ""
                      - text: SW1W 0NY
                  - paragraph
                - generic [ref=e114]:
                  - generic [ref=e115]:
                    - generic [ref=e116]:
                      - text: Building number / name
                      - generic [ref=e117]: (required)
                      - text: (required)
                    - textbox "Building number / name (required)" [ref=e118]:
                      - /placeholder: ""
                      - text: 7E
                  - paragraph
                - generic [ref=e119]:
                  - generic [ref=e120]:
                    - generic [ref=e121]:
                      - text: Email
                      - generic [ref=e122]: (required)
                      - text: (required)
                    - textbox "Email (required)" [ref=e123]:
                      - /placeholder: ""
                      - text: test@gmail.com
                  - paragraph
                - generic [ref=e124]:
                  - generic [ref=e125]:
                    - generic [ref=e126]:
                      - text: Phone Number
                      - generic [ref=e127]: (required)
                      - text: (required)
                    - textbox "Phone Number (required)" [ref=e128]:
                      - /placeholder: ""
                      - text: "022845456"
                  - paragraph
              - generic [ref=e130]:
                - text: Suzuki GB PLC and our
                - link "authorised Dealer network (opens in new tab)" [ref=e132] [cursor=pointer]:
                  - /url: /find-a-dealer/
                  - text: authorised Dealer network
                  - generic [ref=e133]: (opens in new tab)
                - text: value your privacy and are committed to protecting your data. If you'd like to receive updates on news, offers, and services, simply OPT IN by checking the boxes below.
              - generic [ref=e134]:
                - generic [ref=e135]:
                  - generic [ref=e136]: Phone
                  - checkbox "Phone" [ref=e138] [cursor=pointer]
                - generic [ref=e139]:
                  - generic [ref=e140]: Email
                  - checkbox "Email" [checked] [active] [ref=e142] [cursor=pointer]
                - generic [ref=e143]:
                  - generic [ref=e144]: SMS
                  - checkbox "SMS" [ref=e146] [cursor=pointer]
              - generic [ref=e148]:
                - text: To find out more, please see
                - link "SGB’s Privacy Policy (opens in new tab)" [ref=e150] [cursor=pointer]:
                  - /url: /privacy/
                  - text: SGB’s Privacy Policy
                  - generic [ref=e151]: (opens in new tab)
                - text: . You can withdraw your consent to receiving communications at any time by emailing
                - link "customerservices@suzuki.co.uk" [ref=e152] [cursor=pointer]:
                  - /url: mailto:customerservices@suzuki.co.uk
                - text: .
            - button "Review details" [ref=e156] [cursor=pointer]
        - status [ref=e159]: Showing Personal customer form
      - button "Review details" [ref=e161] [cursor=pointer]
      - button [ref=e165] [cursor=pointer]:
        - img "Back to Top" [ref=e166]
    - contentinfo [ref=e167]:
      - generic [ref=e168]:
        - paragraph [ref=e169]: Not finished? It's all here...
        - generic [ref=e170]:
          - button "Search for results" [ref=e171] [cursor=pointer]:
            - img "Search icon" [ref=e172]
          - searchbox "Search" [ref=e173]
        - generic [ref=e174]:
          - generic [ref=e175]: "Popular searches:"
          - list [ref=e176]:
            - listitem [ref=e177]:
              - link "Vitara" [ref=e178] [cursor=pointer]:
                - /url: /search/?search=Vitara&pageCount=1
            - listitem [ref=e180]:
              - link "Motability" [ref=e181] [cursor=pointer]:
                - /url: /search/?search=Motability&pageCount=1
            - listitem [ref=e183]:
              - link "Dealers" [ref=e184] [cursor=pointer]:
                - /url: /search/?search=Dealers&pageCount=1
            - listitem [ref=e186]:
              - link "Hybrid" [ref=e187] [cursor=pointer]:
                - /url: /search/?search=Hybrid&pageCount=1
            - listitem [ref=e189]:
              - link "Contact" [ref=e190] [cursor=pointer]:
                - /url: /search/?search=Contact&pageCount=1
            - listitem [ref=e192]:
              - link "Swift" [ref=e193] [cursor=pointer]:
                - /url: /search/?search=Swift&pageCount=1
            - listitem [ref=e195]:
              - link "0% Car Finance" [ref=e196] [cursor=pointer]:
                - /url: /search/?search=0%25%20Car%20Finance&pageCount=1
            - listitem [ref=e198]:
              - link "Electric" [ref=e199] [cursor=pointer]:
                - /url: /search/?search=Electric&pageCount=1
      - generic [ref=e202]:
        - generic [ref=e203]:
          - generic [ref=e204]: Models
          - list [ref=e205]:
            - listitem [ref=e206]:
              - link "e Vitara" [ref=e207] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/e-vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9ZSUyMFZpdGFyYQ
            - listitem [ref=e208]:
              - link "Swift" [ref=e209] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U3dpZnQ
            - listitem [ref=e210]:
              - link "S-Cross" [ref=e211] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/s-cross/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Uy1Dcm9zcw
            - listitem [ref=e212]:
              - link "Vitara" [ref=e213] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/vitara/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Vml0YXJh
            - listitem [ref=e214]:
              - link "Across" [ref=e215] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/across/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QWNyb3Nz
            - listitem [ref=e216]:
              - link "Ignis" [ref=e217] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/ignis/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9SWduaXM
            - listitem [ref=e218]:
              - link "Swace" [ref=e219] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swace/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U3dhY2U
            - listitem [ref=e220]:
              - link "Swift Sport" [ref=e221] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/swift-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U3dpZnQlMjBTcG9ydA
            - listitem [ref=e222]:
              - link "Jimny" [ref=e223] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/jimny/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Smltbnk
        - generic [ref=e224]:
          - generic [ref=e225]: About Suzuki
          - list [ref=e226]:
            - listitem [ref=e227]:
              - link "About Us" [ref=e228] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QWJvdXQlMjBVcw
            - listitem [ref=e229]:
              - link "Awards" [ref=e230] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/awards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QXdhcmRz
            - listitem [ref=e231]:
              - link "Contact Us" [ref=e232] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q29udGFjdCUyMFVz
            - listitem [ref=e233]:
              - link "Careers" [ref=e234] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q2FyZWVycw
            - listitem [ref=e235]:
              - link "Apprenticeships" [ref=e236] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QXBwcmVudGljZXNoaXBz
        - generic [ref=e237]:
          - generic [ref=e238]: Business
          - list [ref=e239]:
            - listitem [ref=e240]:
              - link "Company Car Driver" [ref=e241] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/company-car/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q29tcGFueSUyMENhciUyMERyaXZlcg
            - listitem [ref=e242]:
              - link "Fleet Managers" [ref=e243] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/fleet-manager/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmxlZXQlMjBNYW5hZ2Vycw
            - listitem [ref=e244]:
              - link "Driving Instructors" [ref=e245] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/business/driving-school-programme/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RHJpdmluZyUyMEluc3RydWN0b3Jz
            - listitem [ref=e246]:
              - link "Suzuki Dealer Franchise" [ref=e247] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/franchised-suzuki-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U3V6dWtpJTIwRGVhbGVyJTIwRnJhbmNoaXNl
        - generic [ref=e248]:
          - generic [ref=e249]: Owners
          - list [ref=e250]:
            - listitem [ref=e251]:
              - link "Book a Service" [ref=e252] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/request-a-service/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Qm9vayUyMGElMjBTZXJ2aWNl
            - listitem [ref=e253]:
              - link "Suzuki Servicing" [ref=e254] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/servicing/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U3V6dWtpJTIwU2VydmljaW5n
            - listitem [ref=e255]:
              - link "Handbooks" [ref=e256] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/owners/using-your-car/owners-handbooks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9SGFuZGJvb2tz
        - generic [ref=e257]:
          - generic [ref=e258]: Suzuki Global
          - list [ref=e259]:
            - listitem [ref=e260]:
              - link "Bikes" [ref=e261] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QmlrZXM
            - listitem [ref=e262]:
              - link "ATV" [ref=e263] [cursor=pointer]:
                - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QVRW
            - listitem [ref=e264]:
              - link "Marine" [ref=e265] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9TWFyaW5l
        - generic [ref=e266]:
          - generic [ref=e267]: Useful Information
          - list [ref=e268]:
            - listitem [ref=e269]:
              - link "Privacy Policy" [ref=e270] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UHJpdmFjeSUyMFBvbGljeQ
            - listitem [ref=e271]:
              - link "Cookie Policy" [ref=e272] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q29va2llJTIwUG9saWN5
            - listitem [ref=e273]:
              - link "Quality Policy" [ref=e274] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UXVhbGl0eSUyMFBvbGljeQ
            - listitem [ref=e275]:
              - link "Legal" [ref=e276] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9TGVnYWw
            - listitem [ref=e277]:
              - link "Section 172 Statement" [ref=e278] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U2VjdGlvbiUyMDE3MiUyMFN0YXRlbWVudA
            - listitem [ref=e279]:
              - link "Tax Strategy" [ref=e280] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9VGF4JTIwU3RyYXRlZ3k
            - listitem [ref=e281]:
              - link "Human Trafficking Statement, opens in new tab" [ref=e282] [cursor=pointer]:
                - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9SHVtYW4lMjBUcmFmZmlja2luZyUyMFN0YXRlbWVudA
                - text: Human Trafficking Statement
            - listitem [ref=e283]:
              - link "Certificate of Conformity" [ref=e284] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q2VydGlmaWNhdGUlMjBvZiUyMENvbmZvcm1pdHk
            - listitem [ref=e285]:
              - link "Sitemap" [ref=e286] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U2l0ZW1hcA
            - listitem [ref=e287]:
              - link "Manage Cookies" [ref=e288] [cursor=pointer]:
                - /url: /request-a-call-back/?dealer=NmNkODA0NWUtZDEwYi00YTZiLWE2ZTYtYmQwZGZmOTQwYWNk&postcode=mk4%204ae&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMEElMjBDYXIlMjBEZWFsZXIlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBBJTIwQ2FsbGJhY2s#
        - generic [ref=e289]:
          - generic [ref=e290]: Motability
          - list [ref=e291]:
            - listitem [ref=e292]:
              - link "What is Motability" [ref=e293] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/what-is-motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9V2hhdCUyMGlzJTIwTW90YWJpbGl0eQ
            - listitem [ref=e294]:
              - link "Motability Offers" [ref=e295] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/motability/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9TW90YWJpbGl0eSUyME9mZmVycw
        - generic [ref=e296]:
          - generic [ref=e297]: Categories
          - list [ref=e298]:
            - listitem [ref=e299]:
              - link "Electric Cars" [ref=e300] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/electric-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RWxlY3RyaWMlMjBDYXJz
            - listitem [ref=e301]:
              - link "SUV Cars" [ref=e302] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/suv-crossovers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U1VWJTIwQ2Fycw
            - listitem [ref=e303]:
              - link "Small Cars" [ref=e304] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/small-hatchbacks/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9U21hbGwlMjBDYXJz
            - listitem [ref=e305]:
              - link "Hybrid Cars" [ref=e306] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9SHlicmlkJTIwQ2Fycw
            - listitem [ref=e307]:
              - link "City Cars" [ref=e308] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/city-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q2l0eSUyMENhcnM
            - listitem [ref=e309]:
              - link "Automatic Cars" [ref=e310] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/automatic-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QXV0b21hdGljJTIwQ2Fycw
            - listitem [ref=e311]:
              - link "Family Cars" [ref=e312] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/family-cars/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmFtaWx5JTIwQ2Fycw
            - listitem [ref=e313]:
              - link "Plug-In Hybrid Cars" [ref=e314] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/hybrid/plug-in-hybrid-electric-vehicles/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UGx1Zy1JbiUyMEh5YnJpZCUyMENhcnM
            - listitem [ref=e315]:
              - link "AllGrip" [ref=e316] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/allgrip/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9QWxsR3JpcA
        - generic [ref=e317]:
          - generic [ref=e318]: Get your Suzuki
          - list [ref=e319]:
            - listitem [ref=e320]:
              - link "Request a Brochure" [ref=e321] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UmVxdWVzdCUyMGElMjBCcm9jaHVyZQ
            - listitem [ref=e322]:
              - link "Find us" [ref=e323] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmluZCUyMHVz
            - listitem [ref=e324]:
              - link "Request A Test Drive" [ref=e325] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/request-a-test-drive/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9UmVxdWVzdCUyMEElMjBUZXN0JTIwRHJpdmU
            - listitem [ref=e326]:
              - link "Car Configurator" [ref=e327] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/new-cars/configure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9Q2FyJTIwQ29uZmlndXJhdG9y
            - listitem [ref=e328]:
              - link "Finance Calculator" [ref=e329] [cursor=pointer]:
                - /url: https://staging-cars.test-suzuki.co.uk/finance-calculator/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9UmVxdWVzdCUyMEElMjBDYWxsJTIwQmFjayUyMCU3QyUyMFN1enVraSUyMENhcnMlMjBVSyZuYXZpZ2F0aW9uX2VsZW1lbnQ9RmluYW5jZSUyMENhbGN1bGF0b3I
        - generic [ref=e330]:
          - generic [ref=e331]: Suzuki on social media
          - generic [ref=e332]:
            - link "Visit our Facebook page (opens in new tab)" [ref=e333] [cursor=pointer]:
              - /url: http://facebook.com/suzukicarsuk/
            - link "Visit our X (formerly Twitter) page (opens in new tab)" [ref=e334] [cursor=pointer]:
              - /url: http://twitter.com/SuzukiCarsUK
            - link "Visit our Instagram page (opens in new tab)" [ref=e335] [cursor=pointer]:
              - /url: https://instagram.com/suzukicarsuk
            - link "Visit our YouTube page (opens in new tab)" [ref=e336] [cursor=pointer]:
              - /url: https://www.youtube.com/user/SuzukiCarsUK
      - list "Legal and policy links" [ref=e337]:
        - listitem [ref=e338]:
          - link "Quality Policy" [ref=e339] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
        - listitem [ref=e340]:
          - link "Human Trafficking Statement" [ref=e341] [cursor=pointer]:
            - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
        - listitem [ref=e342]:
          - link "Manage Cookies" [ref=e343] [cursor=pointer]:
            - /url: /request-a-call-back/?dealer=NmNkODA0NWUtZDEwYi00YTZiLWE2ZTYtYmQwZGZmOTQwYWNk&postcode=mk4%204ae&dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCUyMEElMjBDYXIlMjBEZWFsZXIlMjAlN0MlMjBTdXp1a2klMjBDYXJzJTIwVUsmbmF2aWdhdGlvbl9lbGVtZW50PVJlcXVlc3QlMjBBJTIwQ2FsbGJhY2s#
        - listitem [ref=e344]:
          - link "Sitemap" [ref=e345] [cursor=pointer]:
            - /url: https://staging-cars.test-suzuki.co.uk/sitemap/
        - link "Cyber Essentials Certified" [ref=e346] [cursor=pointer]:
          - /url: /cyber-essentials-certificate/
          - img "Suzuki Cyber Essentials Certified" [ref=e347]
  - alert [ref=e348]: Request A Call Back | Suzuki Cars UK
  - generic: ...
```

# Test source

```ts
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
  479 |   await page.goto(
  480 |     "https://staging-cars.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  481 |   );
  482 |   await acceptCookiesIfPresent(page);
  483 | 
  484 |   await allure.step("Enter postcode", async () => {
  485 |     await page
  486 |       .getByRole("searchbox", { name: "Postcode or location" })
  487 |       .fill("mk4 4ae");
  488 |   });
  489 |   await allure.step("Click Search", async () => {
  490 |     await page.getByRole('button', { name: 'Search for dealers' }).click();
  491 |   });
  492 |   await allure.step("Click Request A Callback", async () => {
  493 |     await page.getByRole('link', { name: 'Request A Callback', exact: true }).click();
  494 |   });
  495 |   await allure.step("Select Personal", async () => {
  496 |     await page.getByRole('radio', { name: 'Customer type Personal' }).check();
  497 |   });
  498 | 
  499 |   //Motability details
  500 |   const motabilityDetailsForm = new MotabilityDetailsForm(page);
  501 |   await motabilityDetailsForm.fillMotabilityDetails();
  502 | 
  503 |   await allure.step("Accept Email opt in", async () => {
  504 |     await page.getByRole("checkbox", { name: "Email" }).check();
  505 |   });
  506 |   await allure.step("Click Review details", async () => {
> 507 |     await page.getByRole("button", { name: "Review details" }).click();
      |                                                                ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Review details' }) resolved to 2 elements:
  508 |   });
  509 |   await allure.step(
  510 |     "Verify Review your details heading is displayed",
  511 |     async () => {
  512 |       await expect(
  513 |         page.getByRole("heading", { name: "Review your details" }),
  514 |       ).toBeVisible();
  515 |     },
  516 |   );
  517 | });
  518 | 
  519 | test("Find a dealer - Request a test drive", async ({ page }) => { // captcha tez
  520 |   await allure.epic("Test Drive");
  521 |   await allure.feature("Requesting test drive");
  522 |   await allure.severity(Severity.CRITICAL);
  523 |   await allure.description(
  524 |     "User is able to find a dealer and request a test drive",
  525 |   );
  526 |   await allure.owner("QA Team");
  527 |   await allure.tag("smoke");
  528 |   await page.goto(
  529 |     "https://staging-cars.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  530 |   );
  531 |   await acceptCookiesIfPresent(page);
  532 | 
  533 |   await allure.step("Enter postcode", async () => {
  534 |     await page
  535 |       .getByRole("searchbox", { name: "Postcode or location" })
  536 |       .fill("mk4 4ae");
  537 |   });
  538 |   await allure.step("Click Search", async () => {
  539 |     await page.getByRole("button", { name: "Search for dealers" }).click();
  540 |   });
  541 |   await allure.step("Click Request A Test Drive", async () => {
  542 |     await page
  543 |       .locator("#main-content")
  544 |       .getByRole("link", { name: "Request A Test Drive" })
  545 |       .click();
  546 |   });
  547 |   await allure.step("Select Business type", async () => {
  548 |     await page.getByRole("radio", { name: "Customer type Business" }).check();
  549 |   });
  550 |   await allure.step("Select model", async () => {
  551 |     await page
  552 |       .locator(
  553 |         "label:nth-child(4) > .styles_bottom_bar__l6SXK > .styles_toggle__e0m3u > img",
  554 |       )
  555 |       .click();
  556 |   });
  557 |   await allure.step("Click Review your booking", async () => {
  558 |     await page.getByRole("button", { name: "Review your booking" }).click();
  559 |   });
  560 |   
  561 |   //Business details
  562 |   const businessDetailsForm = new BusinessDetailsForm(page);
  563 |   await businessDetailsForm.fillBusinessDetails();
  564 | 
  565 |   await allure.step("Accept Email opt in", async () => {
  566 |     await page.getByRole("checkbox", { name: "Email" }).check();
  567 |   });
  568 |   await allure.step("Click Review booking", async () => {
  569 |     await page.getByRole("button", { name: "Review booking" }).click();
  570 |   });
  571 |   await allure.step("Click Review booking again", async () => {
  572 |     await page.getByRole("button", { name: "Review booking" }).click();
  573 |   });
  574 | });
  575 | 
  576 | test("Finance - Vitara", async ({ page }) => {
  577 |   await allure.epic("Finance");
  578 |   await allure.feature("Calculating financing options");
  579 |   await allure.severity(Severity.CRITICAL);
  580 |   await allure.description("User is able to calculate financing - Vitara");
  581 |   await allure.owner("QA Team");
  582 |   await allure.tag("smoke");
  583 |   await page.goto(
  584 |     "https://staging-cars.test-suzuki.co.uk/offers-finance/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  585 |   );
  586 |   await acceptCookiesIfPresent(page);
  587 | 
  588 |   await allure.step("Click Explore Vitara offers", async () => {
  589 |     await page.getByRole('link', { name: 'Explore Vitara offers' }).click();
  590 |   });
  591 |   
  592 |   await allure.step("Click Finance Calculator", async () => {
  593 |     await expect(page).toHaveURL(/vitara-offers-and-finance\//);
  594 |     await page.getByLabel('Main banner').getByRole('link', { name: 'Finance Calculator' }).click();
  595 |   });
  596 |   await allure.step("Select customer type Personal", async () => {
  597 |     await expect(page).toHaveURL(new RegExp("model=Vitara&grade=Motion%20Mild%20Hybrid"));
  598 |     await expect(async () => {
  599 |       await page.locator("label").filter({ hasText: "Personal" }).click();
  600 |       await expect(page.getByRole("radio", { name: /Personal/ })).toBeChecked();
  601 | }).toPass();
  602 |   });
  603 |   await allure.step("Set deposit percentage slider", async () => {
  604 |     await page.getByRole('slider', { name: 'A larger deposit could reduce' }).fill('30');
  605 |   });
  606 |   await allure.step("Set annual mileage slider", async () => {
  607 |     const mileage_slider = page.getByRole("slider", { name: "What’s your annual mileage?" });
```