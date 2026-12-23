# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 2W.spec.ts >> Find a Dealer - Send an Enquiry
- Location: tests/2W.spec.ts:321:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'View Dealer Page' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - alert [ref=e3]
    - status [ref=e4]
    - generic [ref=e5]:
      - link "Skip to main content" [ref=e6] [cursor=pointer]:
        - /url: "#main-content"
      - banner [ref=e7]:
        - generic [ref=e8]:
          - generic [ref=e9]:
            - navigation "Quick links" [ref=e10]:
              - list [ref=e11]:
                - listitem [ref=e12]:
                  - link "Book a test ride" [ref=e13] [cursor=pointer]:
                    - /url: https://staging-bikes.test-suzuki.co.uk/book-a-test-ride/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUJvb2sgYSB0ZXN0IHJpZGU
                - listitem [ref=e16]:
                  - link "Find a Dealer" [ref=e17] [cursor=pointer]:
                    - /url: https://staging-bikes.test-suzuki.co.uk/find-a-dealer/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUZpbmQgYSBEZWFsZXI
                - listitem [ref=e20]:
                  - link "Download a brochure" [ref=e21] [cursor=pointer]:
                    - /url: https://staging-bikes.test-suzuki.co.uk/order-a-brochure/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PURvd25sb2FkIGEgYnJvY2h1cmU
                - listitem [ref=e24]:
                  - link "Offers and Finance" [ref=e25] [cursor=pointer]:
                    - /url: https://staging-bikes.test-suzuki.co.uk/offers-and-finance/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PU9mZmVycyBhbmQgRmluYW5jZQ
            - img "Serious. Fun" [ref=e29]
          - link "Suzuki homepage" [ref=e30] [cursor=pointer]:
            - /url: /
          - navigation "Main navigation" [ref=e32]:
            - list [ref=e36]:
              - link "BIKES, 1 of 4" [ref=e37] [cursor=pointer]:
                - /url: /find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
                - text: BIKES
              - link "OFFERS & FINANCE" [ref=e38] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/offers-and-finance/
              - link "OWNERS, 3 of 4" [ref=e39] [cursor=pointer]:
                - /url: /find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
                - text: OWNERS
              - link "NEWS & EVENTS" [ref=e40] [cursor=pointer]:
                - /url: https://staging-bikes.test-suzuki.co.uk/news-events/
            - status [ref=e41]
            - button "Search Suzuki website. Focus moves to search field when activated." [ref=e42] [cursor=pointer]
      - main [ref=e46]:
        - generic [ref=e51]:
          - status [ref=e52]: 56 dealer results available, including 1 recommended dealer and 55 other local dealers.
          - status [ref=e53]
          - generic [ref=e54]:
            - generic [ref=e56]:
              - heading "Find a dealer" [level=1] [ref=e58]
              - generic [ref=e60]:
                - generic [ref=e62]:
                  - generic: Postcode or location
                  - searchbox "Postcode or location" [ref=e63]: London
                  - button "Search for dealers" [active] [ref=e64] [cursor=pointer]
                - button "Use my location" [ref=e67] [cursor=pointer]
              - generic [ref=e70]:
                - heading "Filters" [level=2] [ref=e71]
                - group "Filters" [ref=e72]:
                  - button "On-road" [ref=e73] [cursor=pointer]
                  - button "Off-road" [ref=e74] [cursor=pointer]
                  - button "Lite" [ref=e75] [cursor=pointer]
                - button "Show more filters" [ref=e76] [cursor=pointer]
            - generic [ref=e80]:
              - paragraph [ref=e81]: Recommended dealer
              - list [ref=e82]:
                - listitem [ref=e83]:
                  - button "MME Motorcycles View details" [ref=e84] [cursor=pointer]:
                    - generic [ref=e87]:
                      - generic [ref=e88]:
                        - generic [ref=e89]: MME Motorcycles
                        - generic [ref=e90]:
                          - generic [ref=e91]: Distance
                          - text: 5.87 mi
                      - generic [ref=e92]: Unit 1R, Peterboat Close, London, SE10 0PX
                      - generic [ref=e93]: View details
                  - generic [ref=e95]:
                    - link "0208 293 8548" [ref=e96] [cursor=pointer]:
                      - /url: tel:0208 293 8548
                    - generic [ref=e97]: •
                    - generic [ref=e98]: Closed
              - paragraph [ref=e99]: 55 other local dealers
              - list [ref=e100]:
                - listitem [ref=e101]:
                  - button "Waltham Cross Motorcycles View details" [ref=e102] [cursor=pointer]:
                    - generic [ref=e105]:
                      - generic [ref=e106]:
                        - generic [ref=e107]: Waltham Cross Motorcycles
                        - generic [ref=e108]:
                          - generic [ref=e109]: Distance
                          - text: 13.53 mi
                      - generic [ref=e110]:
                        - generic [ref=e111]: "Dealer type:"
                        - generic [ref=e112]: On-road
                      - generic [ref=e113]: View details
                - listitem [ref=e115]:
                  - button "Johns of Romford Ltd View details" [ref=e116] [cursor=pointer]:
                    - generic [ref=e119]:
                      - generic [ref=e120]:
                        - generic [ref=e121]: Johns of Romford Ltd
                        - generic [ref=e122]:
                          - generic [ref=e123]: Distance
                          - text: 13.63 mi
                      - generic [ref=e124]: View details
                - listitem [ref=e126]:
                  - button "Fins Motorcycles Ltd View details" [ref=e127] [cursor=pointer]:
                    - generic [ref=e130]:
                      - generic [ref=e131]:
                        - generic [ref=e132]: Fins Motorcycles Ltd
                        - generic [ref=e133]:
                          - generic [ref=e134]: Distance
                          - text: 17.81 mi
                      - generic [ref=e135]:
                        - generic [ref=e136]: "Dealer type:"
                        - generic [ref=e137]: On-road
                      - generic [ref=e138]: View details
                - listitem [ref=e140]:
                  - button "Chelmsford City Motorcycles Ltd View details" [ref=e141] [cursor=pointer]:
                    - generic [ref=e144]:
                      - generic [ref=e145]:
                        - generic [ref=e146]: Chelmsford City Motorcycles Ltd
                        - generic [ref=e147]:
                          - generic [ref=e148]: Distance
                          - text: 30.20 mi
                      - generic [ref=e149]:
                        - generic [ref=e150]: "Dealer type:"
                        - generic [ref=e151]: On-road
                      - generic [ref=e152]: View details
                - listitem [ref=e154]:
                  - button "Laguna Motorcycles Ltd View details" [ref=e155] [cursor=pointer]:
                    - generic [ref=e158]:
                      - generic [ref=e159]:
                        - generic [ref=e160]: Laguna Motorcycles Ltd
                        - generic [ref=e161]:
                          - generic [ref=e162]: Distance
                          - text: 32.25 mi
                      - generic [ref=e163]:
                        - generic [ref=e164]: "Dealer type:"
                        - generic [ref=e165]: On-road
                      - generic [ref=e166]: View details
                - listitem [ref=e168]:
                  - button "Bulldog Suzuki View details" [ref=e169] [cursor=pointer]:
                    - generic [ref=e172]:
                      - generic [ref=e173]:
                        - generic [ref=e174]: Bulldog Suzuki
                        - generic [ref=e175]:
                          - generic [ref=e176]: Distance
                          - text: 32.32 mi
                      - generic [ref=e177]:
                        - generic [ref=e178]: "Dealer type:"
                        - generic [ref=e179]: On-road
                      - generic [ref=e180]: View details
                - listitem [ref=e182]:
                  - button "Haslemere Motorcycles View details" [ref=e183] [cursor=pointer]:
                    - generic [ref=e186]:
                      - generic [ref=e187]:
                        - generic [ref=e188]: Haslemere Motorcycles
                        - generic [ref=e189]:
                          - generic [ref=e190]: Distance
                          - text: 42.43 mi
                      - generic [ref=e191]:
                        - generic [ref=e192]: "Dealer type:"
                        - generic [ref=e193]: On-road
                      - generic [ref=e194]: View details
                - listitem [ref=e196]:
                  - button "St. Neots Motorcycle Co Ltd View details" [ref=e197] [cursor=pointer]:
                    - generic [ref=e200]:
                      - generic [ref=e201]:
                        - generic [ref=e202]: St. Neots Motorcycle Co Ltd
                        - generic [ref=e203]:
                          - generic [ref=e204]: Distance
                          - text: 49.96 mi
                      - generic [ref=e205]:
                        - generic [ref=e206]: "Dealer type:"
                        - generic [ref=e207]: On-road
                      - generic [ref=e208]: View details
                - listitem [ref=e210]:
                  - button "Robinsons Foundry Ltd View details" [ref=e211] [cursor=pointer]:
                    - generic [ref=e214]:
                      - generic [ref=e215]:
                        - generic [ref=e216]: Robinsons Foundry Ltd
                        - generic [ref=e217]:
                          - generic [ref=e218]: Distance
                          - text: 54.65 mi
                      - generic [ref=e219]:
                        - generic [ref=e220]: "Dealer type:"
                        - generic [ref=e221]: On-road
                      - generic [ref=e222]: View details
                - listitem [ref=e224]:
                  - button "Kings Two Wheel Centre Ltd View details" [ref=e225] [cursor=pointer]:
                    - generic [ref=e228]:
                      - generic [ref=e229]:
                        - generic [ref=e230]: Kings Two Wheel Centre Ltd
                        - generic [ref=e231]:
                          - generic [ref=e232]: Distance
                          - text: 55.15 mi
                      - generic [ref=e233]:
                        - generic [ref=e234]: "Dealer type:"
                        - generic [ref=e235]: On-road
                      - generic [ref=e236]: View details
                - listitem [ref=e238]:
                  - button "M&M Motorcycles Ltd. View details" [ref=e239] [cursor=pointer]:
                    - generic [ref=e242]:
                      - generic [ref=e243]:
                        - generic [ref=e244]: M&M Motorcycles Ltd.
                        - generic [ref=e245]:
                          - generic [ref=e246]: Distance
                          - text: 55.72 mi
                      - generic [ref=e247]:
                        - generic [ref=e248]: "Dealer type:"
                        - generic [ref=e249]: Lite
                      - generic [ref=e250]: View details
                - listitem [ref=e252]:
                  - button "R&C Motorcycles View details" [ref=e253] [cursor=pointer]:
                    - generic [ref=e256]:
                      - generic [ref=e257]:
                        - generic [ref=e258]: R&C Motorcycles
                        - generic [ref=e259]:
                          - generic [ref=e260]: Distance
                          - text: 64.34 mi
                      - generic [ref=e261]:
                        - generic [ref=e262]: "Dealer type:"
                        - generic [ref=e263]: On-road
                      - generic [ref=e264]: View details
                - listitem [ref=e266]:
                  - button "Orwell Motorcycles Ltd View details" [ref=e267] [cursor=pointer]:
                    - generic [ref=e270]:
                      - generic [ref=e271]:
                        - generic [ref=e272]: Orwell Motorcycles Ltd
                        - generic [ref=e273]:
                          - generic [ref=e274]: Distance
                          - text: 65.91 mi
                      - generic [ref=e275]:
                        - generic [ref=e276]: "Dealer type:"
                        - generic [ref=e277]: On-road
                      - generic [ref=e278]: View details
                - listitem [ref=e280]:
                  - button "Bike Treads Motorcycle Centre View details" [ref=e281] [cursor=pointer]:
                    - generic [ref=e284]:
                      - generic [ref=e285]:
                        - generic [ref=e286]: Bike Treads Motorcycle Centre
                        - generic [ref=e287]:
                          - generic [ref=e288]: Distance
                          - text: 69.22 mi
                      - generic [ref=e289]:
                        - generic [ref=e290]: "Dealer type:"
                        - generic [ref=e291]: On-road
                      - generic [ref=e292]: View details
                - listitem [ref=e294]:
                  - button "Wheels Motorcycles View details" [ref=e295] [cursor=pointer]:
                    - generic [ref=e298]:
                      - generic [ref=e299]:
                        - generic [ref=e300]: Wheels Motorcycles
                        - generic [ref=e301]:
                          - generic [ref=e302]: Distance
                          - text: 73.49 mi
                      - generic [ref=e303]:
                        - generic [ref=e304]: "Dealer type:"
                        - generic [ref=e305]: On-road
                      - generic [ref=e306]: View details
                - listitem [ref=e308]:
                  - button "Castledine Motorcycles Limited View details" [ref=e309] [cursor=pointer]:
                    - generic [ref=e312]:
                      - generic [ref=e313]:
                        - generic [ref=e314]: Castledine Motorcycles Limited
                        - generic [ref=e315]:
                          - generic [ref=e316]: Distance
                          - text: 85.55 mi
                      - generic [ref=e317]:
                        - generic [ref=e318]: "Dealer type:"
                        - generic [ref=e319]: On-road
                      - generic [ref=e320]: View details
                - listitem [ref=e322]:
                  - button "Drayton Croft Motorcycles Ltd View details" [ref=e323] [cursor=pointer]:
                    - generic [ref=e326]:
                      - generic [ref=e327]:
                        - generic [ref=e328]: Drayton Croft Motorcycles Ltd
                        - generic [ref=e329]:
                          - generic [ref=e330]: Distance
                          - text: 89.00 mi
                      - generic [ref=e331]: View details
                - listitem [ref=e333]:
                  - button "Crescent Motorcycle Company View details" [ref=e334] [cursor=pointer]:
                    - generic [ref=e337]:
                      - generic [ref=e338]:
                        - generic [ref=e339]: Crescent Motorcycle Company
                        - generic [ref=e340]:
                          - generic [ref=e341]: Distance
                          - text: 91.97 mi
                      - generic [ref=e342]:
                        - generic [ref=e343]: "Dealer type:"
                        - generic [ref=e344]: On-road
                        - generic [ref=e345]: ","
                        - generic [ref=e346]: Off-road
                      - generic [ref=e347]: View details
                - listitem [ref=e349]:
                  - button "Fraser's of Gloucester View details" [ref=e350] [cursor=pointer]:
                    - generic [ref=e353]:
                      - generic [ref=e354]:
                        - generic [ref=e355]: Fraser's of Gloucester
                        - generic [ref=e356]:
                          - generic [ref=e357]: Distance
                          - text: 94.41 mi
                      - generic [ref=e358]:
                        - generic [ref=e359]: "Dealer type:"
                        - generic [ref=e360]: On-road
                      - generic [ref=e361]: View details
                - listitem [ref=e363]:
                  - button "Bikers World Coleshill View details" [ref=e364] [cursor=pointer]:
                    - generic [ref=e367]:
                      - generic [ref=e368]:
                        - generic [ref=e369]: Bikers World Coleshill
                        - generic [ref=e370]:
                          - generic [ref=e371]: Distance
                          - text: 97.69 mi
                      - generic [ref=e372]:
                        - generic [ref=e373]: "Dealer type:"
                        - generic [ref=e374]: Off-road
                      - generic [ref=e375]: View details
                - listitem [ref=e377]:
                  - button "Meredith Motocross Ltd View details" [ref=e378] [cursor=pointer]:
                    - generic [ref=e381]:
                      - generic [ref=e382]:
                        - generic [ref=e383]: Meredith Motocross Ltd
                        - generic [ref=e384]:
                          - generic [ref=e385]: Distance
                          - text: 104.46 mi
                      - generic [ref=e386]:
                        - generic [ref=e387]: "Dealer type:"
                        - generic [ref=e388]: Off-road
                      - generic [ref=e389]: View details
                - listitem [ref=e391]:
                  - button "Fowlers of Bristol Ltd View details" [ref=e392] [cursor=pointer]:
                    - generic [ref=e395]:
                      - generic [ref=e396]:
                        - generic [ref=e397]: Fowlers of Bristol Ltd
                        - generic [ref=e398]:
                          - generic [ref=e399]: Distance
                          - text: 105.68 mi
                      - generic [ref=e400]:
                        - generic [ref=e401]: "Dealer type:"
                        - generic [ref=e402]: On-road
                      - generic [ref=e403]: View details
                - listitem [ref=e405]:
                  - button "Powerslide Motorcycles (Derby) View details" [ref=e406] [cursor=pointer]:
                    - generic [ref=e409]:
                      - generic [ref=e410]:
                        - generic [ref=e411]: Powerslide Motorcycles (Derby)
                        - generic [ref=e412]:
                          - generic [ref=e413]: Distance
                          - text: 110.97 mi
                      - generic [ref=e414]:
                        - generic [ref=e415]: "Dealer type:"
                        - generic [ref=e416]: On-road
                        - generic [ref=e417]: ","
                        - generic [ref=e418]: Off-road
                      - generic [ref=e419]: View details
                - listitem [ref=e421]:
                  - button "Chase Superbike Centre View details" [ref=e422] [cursor=pointer]:
                    - generic [ref=e425]:
                      - generic [ref=e426]:
                        - generic [ref=e427]: Chase Superbike Centre
                        - generic [ref=e428]:
                          - generic [ref=e429]: Distance
                          - text: 114.25 mi
                      - generic [ref=e430]:
                        - generic [ref=e431]: "Dealer type:"
                        - generic [ref=e432]: Off-road
                        - generic [ref=e433]: ","
                        - generic [ref=e434]: Lite
                      - generic [ref=e435]: View details
                - listitem [ref=e437]:
                  - button "B and B Motorcycles View details" [ref=e438] [cursor=pointer]:
                    - generic [ref=e441]:
                      - generic [ref=e442]:
                        - generic [ref=e443]: B and B Motorcycles
                        - generic [ref=e444]:
                          - generic [ref=e445]: Distance
                          - text: 120.40 mi
                      - generic [ref=e446]:
                        - generic [ref=e447]: "Dealer type:"
                        - generic [ref=e448]: On-road
                      - generic [ref=e449]: View details
                - listitem [ref=e451]:
                  - button "AT Motorcycles View details" [ref=e452] [cursor=pointer]:
                    - generic [ref=e455]:
                      - generic [ref=e456]:
                        - generic [ref=e457]: AT Motorcycles
                        - generic [ref=e458]:
                          - generic [ref=e459]: Distance
                          - text: 122.75 mi
                      - generic [ref=e460]:
                        - generic [ref=e461]: "Dealer type:"
                        - generic [ref=e462]: On-road
                      - generic [ref=e463]: View details
                - listitem [ref=e465]:
                  - button "Two Wheel Centre View details" [ref=e466] [cursor=pointer]:
                    - generic [ref=e469]:
                      - generic [ref=e470]:
                        - generic [ref=e471]: Two Wheel Centre
                        - generic [ref=e472]:
                          - generic [ref=e473]: Distance
                          - text: 122.98 mi
                      - generic [ref=e474]:
                        - generic [ref=e475]: "Dealer type:"
                        - generic [ref=e476]: On-road
                      - generic [ref=e477]: View details
                - listitem [ref=e479]:
                  - button "The Potteries Motorcycles & Scooters View details" [ref=e480] [cursor=pointer]:
                    - generic [ref=e483]:
                      - generic [ref=e484]:
                        - generic [ref=e485]: The Potteries Motorcycles & Scooters
                        - generic [ref=e486]:
                          - generic [ref=e487]: Distance
                          - text: 137.44 mi
                      - generic [ref=e488]:
                        - generic [ref=e489]: "Dealer type:"
                        - generic [ref=e490]: On-road
                      - generic [ref=e491]: View details
                - listitem [ref=e493]:
                  - button "GT Superbikes Ltd. View details" [ref=e494] [cursor=pointer]:
                    - generic [ref=e497]:
                      - generic [ref=e498]:
                        - generic [ref=e499]: GT Superbikes Ltd.
                        - generic [ref=e500]:
                          - generic [ref=e501]: Distance
                          - text: 140.60 mi
                      - generic [ref=e502]:
                        - generic [ref=e503]: "Dealer type:"
                        - generic [ref=e504]: On-road
                      - generic [ref=e505]: View details
                - listitem [ref=e507]:
                  - button "Marsh Powersports View details" [ref=e508] [cursor=pointer]:
                    - generic [ref=e511]:
                      - generic [ref=e512]:
                        - generic [ref=e513]: Marsh Powersports
                        - generic [ref=e514]:
                          - generic [ref=e515]: Distance
                          - text: 140.94 mi
                      - generic [ref=e516]:
                        - generic [ref=e517]: "Dealer type:"
                        - generic [ref=e518]: Off-road
                      - generic [ref=e519]: View details
                - listitem [ref=e521]:
                  - button "Single Tracker Motorcycles View details" [ref=e522] [cursor=pointer]:
                    - generic [ref=e525]:
                      - generic [ref=e526]:
                        - generic [ref=e527]: Single Tracker Motorcycles
                        - generic [ref=e528]:
                          - generic [ref=e529]: Distance
                          - text: 147.28 mi
                      - generic [ref=e530]:
                        - generic [ref=e531]: "Dealer type:"
                        - generic [ref=e532]: On-road
                      - generic [ref=e533]: View details
                - listitem [ref=e535]:
                  - button "ET James And Sons View details" [ref=e536] [cursor=pointer]:
                    - generic [ref=e539]:
                      - generic [ref=e540]:
                        - generic [ref=e541]: ET James And Sons
                        - generic [ref=e542]:
                          - generic [ref=e543]: Distance
                          - text: 154.24 mi
                      - generic [ref=e544]:
                        - generic [ref=e545]: "Dealer type:"
                        - generic [ref=e546]: Off-road
                      - generic [ref=e547]: View details
                - listitem [ref=e549]:
                  - button "5-Ways Motorcycle Centre View details" [ref=e550] [cursor=pointer]:
                    - generic [ref=e553]:
                      - generic [ref=e554]:
                        - generic [ref=e555]: 5-Ways Motorcycle Centre
                        - generic [ref=e556]:
                          - generic [ref=e557]: Distance
                          - text: 154.96 mi
                      - generic [ref=e558]:
                        - generic [ref=e559]: "Dealer type:"
                        - generic [ref=e560]: On-road
                      - generic [ref=e561]: View details
                - listitem [ref=e563]:
                  - button "Bridge Motorcycles Ltd View details" [ref=e564] [cursor=pointer]:
                    - generic [ref=e567]:
                      - generic [ref=e568]:
                        - generic [ref=e569]: Bridge Motorcycles Ltd
                        - generic [ref=e570]:
                          - generic [ref=e571]: Distance
                          - text: 157.71 mi
                      - generic [ref=e572]:
                        - generic [ref=e573]: "Dealer type:"
                        - generic [ref=e574]: On-road
                      - generic [ref=e575]: View details
                - listitem [ref=e577]:
                  - button "Hunts Motorcycles View details" [ref=e578] [cursor=pointer]:
                    - generic [ref=e581]:
                      - generic [ref=e582]:
                        - generic [ref=e583]: Hunts Motorcycles
                        - generic [ref=e584]:
                          - generic [ref=e585]: Distance
                          - text: 159.12 mi
                      - generic [ref=e586]: View details
                - listitem [ref=e588]:
                  - button "Padgetts (Batley) Limited View details" [ref=e589] [cursor=pointer]:
                    - generic [ref=e592]:
                      - generic [ref=e593]:
                        - generic [ref=e594]: Padgetts (Batley) Limited
                        - generic [ref=e595]:
                          - generic [ref=e596]: Distance
                          - text: 164.34 mi
                      - generic [ref=e597]:
                        - generic [ref=e598]: "Dealer type:"
                        - generic [ref=e599]: On-road
                      - generic [ref=e600]: View details
                - listitem [ref=e602]:
                  - button "J T's Motorcycles Ltd View details" [ref=e603] [cursor=pointer]:
                    - generic [ref=e606]:
                      - generic [ref=e607]:
                        - generic [ref=e608]: J T's Motorcycles Ltd
                        - generic [ref=e609]:
                          - generic [ref=e610]: Distance
                          - text: 164.70 mi
                      - generic [ref=e611]:
                        - generic [ref=e612]: "Dealer type:"
                        - generic [ref=e613]: On-road
                      - generic [ref=e614]: View details
                - listitem [ref=e616]:
                  - button "Robinsons of Rochdale View details" [ref=e617] [cursor=pointer]:
                    - generic [ref=e620]:
                      - generic [ref=e621]:
                        - generic [ref=e622]: Robinsons of Rochdale
                        - generic [ref=e623]:
                          - generic [ref=e624]: Distance
                          - text: 168.71 mi
                      - generic [ref=e625]:
                        - generic [ref=e626]: "Dealer type:"
                        - generic [ref=e627]: On-road
                      - generic [ref=e628]: View details
                - listitem [ref=e630]:
                  - button "Millenium Motorcycles View details" [ref=e631] [cursor=pointer]:
                    - generic [ref=e634]:
                      - generic [ref=e635]:
                        - generic [ref=e636]: Millenium Motorcycles
                        - generic [ref=e637]:
                          - generic [ref=e638]: Distance
                          - text: 173.28 mi
                      - generic [ref=e639]:
                        - generic [ref=e640]: "Dealer type:"
                        - generic [ref=e641]: On-road
                      - generic [ref=e642]: View details
                - listitem [ref=e644]:
                  - button "York Suzuki View details" [ref=e645] [cursor=pointer]:
                    - generic [ref=e648]:
                      - generic [ref=e649]:
                        - generic [ref=e650]: York Suzuki
                        - generic [ref=e651]:
                          - generic [ref=e652]: Distance
                          - text: 175.00 mi
                      - generic [ref=e653]:
                        - generic [ref=e654]: "Dealer type:"
                        - generic [ref=e655]: On-road
                      - generic [ref=e656]: View details
                - listitem [ref=e658]:
                  - button "Millard & Co Ltd View details" [ref=e659] [cursor=pointer]:
                    - generic [ref=e662]:
                      - generic [ref=e663]:
                        - generic [ref=e664]: Millard & Co Ltd
                        - generic [ref=e665]:
                          - generic [ref=e666]: Distance
                          - text: 177.21 mi
                      - generic [ref=e667]:
                        - generic [ref=e668]: "Dealer type:"
                        - generic [ref=e669]: Lite
                      - generic [ref=e670]: View details
                - listitem [ref=e672]:
                  - button "Marriott Motorcycles View details" [ref=e673] [cursor=pointer]:
                    - generic [ref=e676]:
                      - generic [ref=e677]:
                        - generic [ref=e678]: Marriott Motorcycles
                        - generic [ref=e679]:
                          - generic [ref=e680]: Distance
                          - text: 178.44 mi
                      - generic [ref=e681]:
                        - generic [ref=e682]: "Dealer type:"
                        - generic [ref=e683]: On-road
                      - generic [ref=e684]: View details
                - listitem [ref=e686]:
                  - button "A & D Motorcycles View details" [ref=e687] [cursor=pointer]:
                    - generic [ref=e690]:
                      - generic [ref=e691]:
                        - generic [ref=e692]: A & D Motorcycles
                        - generic [ref=e693]:
                          - generic [ref=e694]: Distance
                          - text: 180.92 mi
                      - generic [ref=e695]:
                        - generic [ref=e696]: "Dealer type:"
                        - generic [ref=e697]: On-road
                      - generic [ref=e698]: View details
                - listitem [ref=e700]:
                  - button "Inmotion View details" [ref=e701] [cursor=pointer]:
                    - generic [ref=e704]:
                      - generic [ref=e705]:
                        - generic [ref=e706]: Inmotion
                        - generic [ref=e707]:
                          - generic [ref=e708]: Distance
                          - text: 182.43 mi
                      - generic [ref=e709]:
                        - generic [ref=e710]: "Dealer type:"
                        - generic [ref=e711]: On-road
                      - generic [ref=e712]: View details
                - listitem [ref=e714]:
                  - button "Youles Motorcycles Blackburn View details" [ref=e715] [cursor=pointer]:
                    - generic [ref=e718]:
                      - generic [ref=e719]:
                        - generic [ref=e720]: Youles Motorcycles Blackburn
                        - generic [ref=e721]:
                          - generic [ref=e722]: Distance
                          - text: 183.23 mi
                      - generic [ref=e723]:
                        - generic [ref=e724]: "Dealer type:"
                        - generic [ref=e725]: On-road
                      - generic [ref=e726]: View details
                - listitem [ref=e728]:
                  - button "J D Racing Ltd. View details" [ref=e729] [cursor=pointer]:
                    - generic [ref=e732]:
                      - generic [ref=e733]:
                        - generic [ref=e734]: J D Racing Ltd.
                        - generic [ref=e735]:
                          - generic [ref=e736]: Distance
                          - text: 193.74 mi
                      - generic [ref=e737]:
                        - generic [ref=e738]: "Dealer type:"
                        - generic [ref=e739]: On-road
                      - generic [ref=e740]: View details
                - listitem [ref=e742]:
                  - button "Motobeics Gwion Prys Motorcycles View details" [ref=e743] [cursor=pointer]:
                    - generic [ref=e746]:
                      - generic [ref=e747]:
                        - generic [ref=e748]: Motobeics Gwion Prys Motorcycles
                        - generic [ref=e749]:
                          - generic [ref=e750]: Distance
                          - text: 203.54 mi
                      - generic [ref=e751]:
                        - generic [ref=e752]: "Dealer type:"
                        - generic [ref=e753]: Lite
                      - generic [ref=e754]: View details
                - listitem [ref=e756]:
                  - button "Tillston Motorcycles View details" [ref=e757] [cursor=pointer]:
                    - generic [ref=e760]:
                      - generic [ref=e761]:
                        - generic [ref=e762]: Tillston Motorcycles
                        - generic [ref=e763]:
                          - generic [ref=e764]: Distance
                          - text: 216.85 mi
                      - generic [ref=e765]:
                        - generic [ref=e766]: "Dealer type:"
                        - generic [ref=e767]: On-road
                      - generic [ref=e768]: View details
                - listitem [ref=e770]:
                  - button "Mo-Tech Ltd View details" [ref=e771] [cursor=pointer]:
                    - generic [ref=e774]:
                      - generic [ref=e775]:
                        - generic [ref=e776]: Mo-Tech Ltd
                        - generic [ref=e777]:
                          - generic [ref=e778]: Distance
                          - text: 247.19 mi
                      - generic [ref=e779]:
                        - generic [ref=e780]: "Dealer type:"
                        - generic [ref=e781]: On-road
                      - generic [ref=e782]: View details
                - listitem [ref=e784]:
                  - button "Bikesport Northeast View details" [ref=e785] [cursor=pointer]:
                    - generic [ref=e788]:
                      - generic [ref=e789]:
                        - generic [ref=e790]: Bikesport Northeast
                        - generic [ref=e791]:
                          - generic [ref=e792]: Distance
                          - text: 247.23 mi
                      - generic [ref=e793]:
                        - generic [ref=e794]: "Dealer type:"
                        - generic [ref=e795]: Off-road
                      - generic [ref=e796]: View details
                - listitem [ref=e798]:
                  - button "Jason Griffiths Motorcycles Ltd View details" [ref=e799] [cursor=pointer]:
                    - generic [ref=e802]:
                      - generic [ref=e803]:
                        - generic [ref=e804]: Jason Griffiths Motorcycles Ltd
                        - generic [ref=e805]:
                          - generic [ref=e806]: Distance
                          - text: 259.27 mi
                      - generic [ref=e807]:
                        - generic [ref=e808]: "Dealer type:"
                        - generic [ref=e809]: On-road
                      - generic [ref=e810]: View details
                - listitem [ref=e812]:
                  - button "K C Superbikes Ltd View details" [ref=e813] [cursor=pointer]:
                    - generic [ref=e816]:
                      - generic [ref=e817]:
                        - generic [ref=e818]: K C Superbikes Ltd
                        - generic [ref=e819]:
                          - generic [ref=e820]: Distance
                          - text: 261.43 mi
                      - generic [ref=e821]:
                        - generic [ref=e822]: "Dealer type:"
                        - generic [ref=e823]: On-road
                      - generic [ref=e824]: View details
                - listitem [ref=e826]:
                  - button "Stephen Russell Motocross View details" [ref=e827] [cursor=pointer]:
                    - generic [ref=e830]:
                      - generic [ref=e831]:
                        - generic [ref=e832]: Stephen Russell Motocross
                        - generic [ref=e833]:
                          - generic [ref=e834]: Distance
                          - text: 316.84 mi
                      - generic [ref=e835]:
                        - generic [ref=e836]: "Dealer type:"
                        - generic [ref=e837]: Off-road
                      - generic [ref=e838]: View details
                - listitem [ref=e840]:
                  - button "McCrum's Motorcycles Ltd View details" [ref=e841] [cursor=pointer]:
                    - generic [ref=e844]:
                      - generic [ref=e845]:
                        - generic [ref=e846]: McCrum's Motorcycles Ltd
                        - generic [ref=e847]:
                          - generic [ref=e848]: Distance
                          - text: 326.64 mi
                      - generic [ref=e849]:
                        - generic [ref=e850]: "Dealer type:"
                        - generic [ref=e851]: On-road
                      - generic [ref=e852]: View details
                - listitem [ref=e854]:
                  - button "G S Motorcycles (B) View details" [ref=e855] [cursor=pointer]:
                    - generic [ref=e858]:
                      - generic [ref=e859]:
                        - generic [ref=e860]: G S Motorcycles (B)
                        - generic [ref=e861]:
                          - generic [ref=e862]: Distance
                          - text: 343.08 mi
                      - generic [ref=e863]:
                        - generic [ref=e864]: "Dealer type:"
                        - generic [ref=e865]: On-road
                      - generic [ref=e866]: View details
          - generic [ref=e870]:
            - generic:
              - button "Keyboard shortcuts"
            - region "Map" [ref=e871]
            - generic [ref=e872]:
              - generic [ref=e948]:
                - generic:
                  - generic:
                    - generic [ref=e950] [cursor=pointer]: "8"
                    - generic [ref=e952] [cursor=pointer]: "6"
                    - generic [ref=e954] [cursor=pointer]: "3"
                    - generic [ref=e956] [cursor=pointer]: "10"
                    - generic [ref=e958] [cursor=pointer]: "2"
                    - generic [ref=e960] [cursor=pointer]: "5"
                    - generic [ref=e962] [cursor=pointer]: "2"
                    - generic [ref=e964] [cursor=pointer]: "6"
                    - generic [ref=e966] [cursor=pointer]: "3"
                    - generic [ref=e968] [cursor=pointer]: "6"
                    - generic [ref=e970] [cursor=pointer]: "3"
                    - generic [ref=e972] [cursor=pointer]: "2"
              - iframe [ref=e974]:
                
              - generic [ref=e976] [cursor=pointer]:
                - button "Zoom in" [ref=e977]
                - button "Zoom out" [ref=e979]
              - link "Open this area in Google Maps (opens a new window)" [ref=e981] [cursor=pointer]:
                - /url: https://maps.google.com/maps?ll=51.507218,-0.127586&z=6&t=m&hl=en-US&gl=US&mapclient=apiv3
                - img "Google" [ref=e983]
              - generic [ref=e984]:
                - button "Keyboard shortcuts" [ref=e990] [cursor=pointer]
                - generic [ref=e991]: Map data ©2026 GeoBasis-DE/BKG (©2009), Google, Inst. Geogr. Nacional
                - link "Terms (opens in new tab)" [ref=e1000] [cursor=pointer]:
                  - /url: https://www.google.com/intl/en-US_US/help/terms_maps.html
                  - text: Terms
      - contentinfo [ref=e1001]:
        - generic [ref=e1003]:
          - button "Search for results" [ref=e1004] [cursor=pointer]:
            - img "Search icon" [ref=e1005]
          - searchbox "Search input" [ref=e1006]
        - generic [ref=e1008]:
          - generic [ref=e1009]:
            - generic [ref=e1010]: Categories
            - list [ref=e1011]:
              - listitem [ref=e1012]:
                - link "Sport" [ref=e1013] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/bikes/sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNwb3J0
              - listitem [ref=e1014]:
                - link "Street" [ref=e1015] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/bikes/street/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN0cmVldA
              - listitem [ref=e1016]:
                - link "Adventure & Dual Sport" [ref=e1017] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/bikes/adventure-dual-sport/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFkdmVudHVyZSAmIER1YWwgU3BvcnQ
              - listitem [ref=e1018]:
                - link "Scooter" [ref=e1019] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/bikes/scooter/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNjb290ZXI
              - listitem [ref=e1020]:
                - link "MX" [ref=e1021] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/bikes/mx/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PU1Y
              - listitem [ref=e1022]:
                - link "Suzuki Vault" [ref=e1023] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/suzuki-vault/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSBWYXVsdA
          - generic [ref=e1024]:
            - generic [ref=e1025]: Owners
            - list [ref=e1026]:
              - listitem [ref=e1027]:
                - link "Warranty, opens in new tab" [ref=e1028] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/owners/warranty/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVdhcnJhbnR5
                  - text: Warranty
              - listitem [ref=e1029]:
                - link "Suzuki Insurance" [ref=e1030] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/owners/suzuki-insurance/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSBJbnN1cmFuY2U
              - listitem [ref=e1031]:
                - link "Parts & Accessories" [ref=e1032] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/shop/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVBhcnRzICYgQWNjZXNzb3JpZXM
              - listitem [ref=e1033]:
                - link "Handbooks" [ref=e1034] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/owners/service-maintenance/owners-manuals/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUhhbmRib29rcw
          - generic [ref=e1035]:
            - generic [ref=e1036]: About Suzuki
            - list [ref=e1037]:
              - listitem [ref=e1038]:
                - link "About Us" [ref=e1039] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/about-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFib3V0IFVz
              - listitem [ref=e1040]:
                - link "Contact Us" [ref=e1041] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/contact-us/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvbnRhY3QgVXM
              - listitem [ref=e1042]:
                - link "Careers" [ref=e1043] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/careers/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNhcmVlcnM
              - listitem [ref=e1044]:
                - link "Apprenticeships" [ref=e1045] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/careers/apprenticeships/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUFwcHJlbnRpY2VzaGlwcw
          - generic [ref=e1046]:
            - generic [ref=e1047]: Useful Information
            - list [ref=e1048]:
              - listitem [ref=e1049]:
                - link "Privacy" [ref=e1050] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/privacy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVByaXZhY3k
              - listitem [ref=e1051]:
                - link "Cookie Policy" [ref=e1052] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/privacy/cookie-policy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNvb2tpZSBQb2xpY3k
              - listitem [ref=e1053]:
                - link "Quality Policy" [ref=e1054] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVF1YWxpdHkgUG9saWN5
              - listitem [ref=e1055]:
                - link "Legal" [ref=e1056] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/terms-of-use/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUxlZ2Fs
              - listitem [ref=e1057]:
                - link "Section 172 Statement" [ref=e1058] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/section-172-statement/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNlY3Rpb24gMTcyIFN0YXRlbWVudA
              - listitem [ref=e1059]:
                - link "Tax Strategy" [ref=e1060] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/uk-tax-strategy/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVRheCBTdHJhdGVneQ
              - listitem [ref=e1061]:
                - link "Human Trafficking Statement" [ref=e1062] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUh1bWFuIFRyYWZmaWNraW5nIFN0YXRlbWVudA
              - listitem [ref=e1063]:
                - link "Certificate of Conformity" [ref=e1064] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/contact-us/certificate-of-conformity/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUNlcnRpZmljYXRlIG9mIENvbmZvcm1pdHk
              - listitem [ref=e1065]:
                - link "Cyber Essentials Certificate" [ref=e1066] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/cyber-essentials-certificate/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUN5YmVyIEVzc2VudGlhbHMgQ2VydGlmaWNhdGU
              - listitem [ref=e1067]:
                - link "Sitemap" [ref=e1068] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/sitemap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVNpdGVtYXA
              - listitem [ref=e1069]:
                - link "Manage Cookies" [ref=e1070] [cursor=pointer]:
                  - /url: /find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
          - generic [ref=e1071]:
            - generic [ref=e1072]: Suzuki Global
            - list [ref=e1073]:
              - listitem [ref=e1074]:
                - link "Suzuki Cars" [ref=e1075] [cursor=pointer]:
                  - /url: https://staging-cars.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSBDYXJz
              - listitem [ref=e1076]:
                - link "Suzuki Marine" [ref=e1077] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSBNYXJpbmU
              - listitem [ref=e1078]:
                - link "Suzuki ATV" [ref=e1079] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PVN1enVraSBBVFY
              - listitem [ref=e1080]:
                - link "Global Suzuki" [ref=e1081] [cursor=pointer]:
                  - /url: https://www.globalsuzuki.com/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9RmluZCBhIE1vdG9yYmlrZSBEZWFsZXIgTmVhciBZb3UgfCBTdXp1a2kgRGVhbGVyc2hpcHMgfCBTdXp1a2kgQmlrZXMgVUsmbmF2aWdhdGlvbl9lbGVtZW50PUdsb2JhbCBTdXp1a2k
          - generic [ref=e1082]:
            - generic [ref=e1083]: Suzuki on social media
            - generic [ref=e1084]:
              - link "Visit our Facebook page" [ref=e1085] [cursor=pointer]:
                - /url: https://www.facebook.com/suzukibikesuk
              - link "Visit our X (formerly Twitter) page" [ref=e1086] [cursor=pointer]:
                - /url: https://www.twitter.com/suzukibikesuk
              - link "Visit our Instagram page" [ref=e1087] [cursor=pointer]:
                - /url: https://www.instagram.com/suzukibikesuk
              - link "Visit our YouTube page" [ref=e1088] [cursor=pointer]:
                - /url: https://www.youtube.com/suzukibikesuk
        - list "Legal and policy links" [ref=e1089]:
          - link "Cyber Essentials Certified" [ref=e1090] [cursor=pointer]:
            - /url: /cyber-essentials-certificate/
            - img "Suzuki Cyber Essentials Certified" [ref=e1091]
  - alert [ref=e1092]
```

# Test source

```ts
  242 |     "https://staging-bikes.test-suzuki.co.uk/book-a-test-ride/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  243 |   );
  244 | 
  245 |   await acceptCookiesIfPresent(page);
  246 |   await allure.step("Choose model - SV-7GX", async () => {
  247 |     await page
  248 |       .getByRole("button", { name: "TEST RIDE ME arrow" })
  249 |       .nth(5)
  250 |       .click();
  251 |   });
  252 |   await allure.step("Provide postcode", async () => {
  253 |     await page
  254 |       .getByRole("textbox", { name: "Postcode or town" })
  255 |       .fill("SW1W 0NY");
  256 |     await page.getByRole("button", { name: "magnify glass" }).click();
  257 |   });
  258 |   await allure.step("Click Next button", async () => {
  259 |     await page.getByRole("button", { name: "Next arrow" }).click();
  260 |   });
  261 |   await allure.step("Fill Contact Details", async () => {
  262 |     const contactForm = new ContactForm(page);
  263 |     await contactForm.fillContactDetails();
  264 |   });
  265 |   await allure.step("Send a request", async () => {
  266 |     await page.getByRole("button", { name: "SEND REQUEST arrow" }).click();
  267 |   });
  268 | 
  269 |   await allure.step("Assert test", async () => {
  270 |     await expect(
  271 |       page.getByRole("heading", { name: "Thank you!" }),
  272 |     ).toBeVisible();
  273 |   });
  274 | });
  275 | 
  276 | test("Book a test ride - DR-Z4S", async ({ page }) => {
  277 |   await allure.epic("Test Rides");
  278 |   await allure.feature("Booking - DR-Z4S");
  279 |   await allure.severity(Severity.CRITICAL);
  280 |   await allure.description(
  281 |     "User is able to succesfully book a test ride - DR-Z4S",
  282 |   );
  283 |   await allure.owner("QA Team");
  284 |   await allure.tag("smoke");
  285 |   await page.goto(
  286 |     "https://staging-bikes.test-suzuki.co.uk/book-a-test-ride/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  287 |   );
  288 | 
  289 |   await acceptCookiesIfPresent(page);
  290 |   await allure.step("Choose model - DR-Z4S", async () => {
  291 |     await page
  292 |       .locator(
  293 |         "div:nth-child(19) > .styles_bike_card_info__DrytD > .styles_bike_card_link__5Qd8B > .styles_white_btn___Mgd5",
  294 |       )
  295 |       .click();
  296 |   });
  297 |   await allure.step("Provide postcode", async () => {
  298 |     await page
  299 |       .getByRole("textbox", { name: "Postcode or town" })
  300 |       .fill("SW1W 0NY");
  301 |     await page.getByRole("button", { name: "magnify glass" }).click();
  302 |   });
  303 |   await allure.step("Click Next button", async () => {
  304 |     await page.getByRole("button", { name: "Next arrow" }).click();
  305 |   });
  306 |   await allure.step("Fill Contact Details", async () => {
  307 |     const contactForm = new ContactForm(page);
  308 |     await contactForm.fillContactDetails();
  309 |   });
  310 |   await allure.step("Send a request", async () => {
  311 |     await page.getByRole("button", { name: "SEND REQUEST arrow" }).click();
  312 |   });
  313 | 
  314 |   await allure.step("Assert test", async () => {
  315 |     await expect(
  316 |       page.getByRole("heading", { name: "Thank you!" }),
  317 |     ).toBeVisible();
  318 |   });
  319 | });
  320 | 
  321 | test("Find a Dealer - Send an Enquiry", async ({ page }) => {
  322 |   await allure.epic("Find A dealer");
  323 |   await allure.feature("Enquiry Send");
  324 |   await allure.severity(Severity.CRITICAL);
  325 |   await allure.description("User is able to send an enquiry to a dealer");
  326 |   await allure.owner("QA Team");
  327 |   await allure.tag("smoke");
  328 |   await page.goto(
  329 |     "https://staging-bikes.test-suzuki.co.uk/find-a-dealer/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  330 |   );
  331 | 
  332 |   await acceptCookiesIfPresent(page);
  333 |   await allure.step("Enter location in search box", async () => {
  334 |     await page
  335 |       .getByRole("searchbox", { name: "Postcode or location" })
  336 |       .fill("London");
  337 |   });
  338 |   await allure.step("Click Search for dealers", async () => {
  339 |     await page.getByRole("button", { name: "Search for dealers" }).click();
  340 |   });
  341 |   await allure.step("Open dealer page", async () => {
> 342 |     await page.getByRole("link", { name: "View Dealer Page" }).click();
      |                                                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  343 |   });
  344 |   await allure.step("Click Send an Enquiry", async () => {
  345 |     await page.getByRole("link", { name: "tag-icon Send an Enquiry" }).click();
  346 |   });
  347 |   await allure.step("Fill Contact Details", async () => {
  348 |     const contactForm = new ContactForm(page);
  349 |     await contactForm.fillContactDetails();
  350 |   });
  351 |   await allure.step("Fill in enquiry message", async () => {
  352 |     await page.getByRole("textbox", { name: "Enquiry" }).fill("test enquiry");
  353 |   });
  354 |   await allure.step("Email opt in", async () => {
  355 |     await page.getByRole("checkbox").nth(1).check();
  356 |   });
  357 |   await allure.step("Submit the enquiry form", async () => {
  358 |     await page.getByRole("button", { name: "Submit" }).click();
  359 |   });
  360 | 
  361 |   await allure.step("Verify Thank You message is displayed", async () => {
  362 |     await expect(
  363 |       page.getByRole("heading", { name: "Thank You!" }),
  364 |     ).toBeVisible();
  365 |   });
  366 | });
  367 | 
  368 | test("Config - SV-7GX", async ({ page }) => {
  369 |   await allure.epic("Config");
  370 |   await allure.feature("Bike configuration");
  371 |   await allure.severity(Severity.CRITICAL);
  372 |   await allure.description(
  373 |     "User is able to configure a bike send an enquiry to a dealer",
  374 |   );
  375 |   await allure.owner("QA Team");
  376 |   await allure.tag("smoke");
  377 |   await page.goto(
  378 |     "https://staging-bikes.test-suzuki.co.uk/bikes/sport/sv-7gx/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  379 |   );
  380 | 
  381 |   await acceptCookiesIfPresent(page);
  382 |   await allure.step("Open Colours & Accessories", async () => {
  383 |     await page.getByRole("link", { name: "Colours & Accessories" }).click();
  384 |   });
  385 |   await allure.step("Select Touring Screen (Clear)", async () => {
  386 |     await page
  387 |       .locator('iframe[title="Configurator Form"]')
  388 |       .contentFrame()
  389 |       .getByRole("button", { name: "Touring Screen (Clear)" })
  390 |       .click();
  391 |   });
  392 |   await allure.step("Select Grip Heater", async () => {
  393 |     await page
  394 |       .locator('iframe[title="Configurator Form"]')
  395 |       .contentFrame()
  396 |       .getByRole("button", { name: "Grip Heater Grip Heater" })
  397 |       .click();
  398 |   });
  399 |   await allure.step("Select Frame Slider", async () => {
  400 |     await page
  401 |       .locator('iframe[title="Configurator Form"]')
  402 |       .contentFrame()
  403 |       .getByRole("button", { name: "Frame Slider Frame Slider" })
  404 |       .click();
  405 |   });
  406 |   await allure.step("Click Send to dealer", async () => {
  407 |     await page.getByRole("button", { name: "Send to dealer" }).click();
  408 |   });
  409 |   await allure.step("Enter postcode", async () => {
  410 |     await page
  411 |       .getByRole("textbox", { name: "Postcode or town" })
  412 |       .fill("sw1w 0ny");
  413 |   });
  414 |   await allure.step("Click search", async () => {
  415 |     await page.getByRole("button", { name: "magnify glass" }).click();
  416 |   });
  417 |   await allure.step("Click Next", async () => {
  418 |     await page.getByRole("button", { name: "Next arrow" }).click();
  419 |   });
  420 |   await allure.step("Fill Contact Details", async () => {
  421 |     const contactForm = new ContactForm(page);
  422 |     await contactForm.fillContactDetails();
  423 |   });
  424 |   await allure.step("Email opt in", async () => {
  425 |     await page.getByRole("checkbox").nth(1).check();
  426 |   });
  427 |   await allure.step("Send request", async () => {
  428 |     await page.getByRole("button", { name: "Send request arrow" }).click();
  429 |   });
  430 |   await allure.step("Verify Thank You message is displayed", async () => {
  431 |     await expect(
  432 |       page.getByRole("heading", { name: "Thank You!" }),
  433 |     ).toBeVisible();
  434 |   });
  435 | });
  436 | 
  437 | // test("Book a Service - Service, MOT, Recall", async ({ page }) => {
  438 | //   await allure.epic("Book a Service");
  439 | //   await allure.feature("Service booking");
  440 | //   await allure.story("Booking a service");
  441 | //   await allure.severity(Severity.CRITICAL);
  442 | //   await allure.description(
```