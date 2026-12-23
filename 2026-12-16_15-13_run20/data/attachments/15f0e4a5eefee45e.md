# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Marine.spec.ts >> Request a callback - Product led
- Location: tests/Marine.spec.ts:78:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'OUTBOARDS, 1 of' })
    - locator resolved to <a target="_self" aria-haspopup="true" aria-expanded="false" aria-label="OUTBOARDS, 1 of 5" href="https://staging-marine.test-suzuki.co.uk/outboards/" class="styles_nav_list_item_link__1rDIM styles_nav_list_item_link_button__aPVxd body-default">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="banner-header">…</div> from <div id="onetrust-consent-sdk">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="banner-header">…</div> from <div id="onetrust-consent-sdk">…</div> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    47 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <div class="banner-header">…</div> from <div id="onetrust-consent-sdk">…</div> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms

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
          - navigation "Quick links" [ref=e9]:
            - list [ref=e10]:
              - listitem [ref=e11]:
                - link "Find a dealer" [ref=e12] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e15]:
                - link "Find a boat" [ref=e16] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/brands/
              - listitem [ref=e19]:
                - link "Download a brochure" [ref=e20] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/download-a-brochure/
          - link "Suzuki homepage" [ref=e23] [cursor=pointer]:
            - /url: /
          - navigation "Main navigation" [ref=e25]:
            - list [ref=e29]:
              - link "OUTBOARDS, 1 of 5" [ref=e30] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/outboards/
                - text: OUTBOARDS
              - link "NEWS & EVENTS" [ref=e31] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/news-events/
              - link "OFFERS, 3 of 5" [ref=e32] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/offers/
                - text: OFFERS
              - link "OWNERS, 4 of 5" [ref=e33] [cursor=pointer]:
                - /url: /?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
                - text: OWNERS
              - link "SHOP" [ref=e34] [cursor=pointer]:
                - /url: https://suz.ltd/shop
            - status [ref=e35]
            - button "Search Suzuki website. Focus moves to search field when activated." [ref=e36] [cursor=pointer]
      - main [ref=e40]:
        - generic [ref=e41]:
          - img "outboard and water" [ref=e44]
          - img "overlayImage" [ref=e47]
          - generic [ref=e50]:
            - generic [ref=e51]: Your Gateway to Unbridled Water Adventures!
            - heading "Welcome to Suzuki Marine UK" [level=2] [ref=e52]
        - generic [ref=e55]:
          - generic [ref=e56]:
            - img "The Suzuki Marine VIP Experience" [ref=e57]
            - generic [ref=e58]:
              - generic [ref=e59]:
                - heading "THE VIP EXPERIENCE" [level=2] [ref=e60]
                - paragraph [ref=e62]: Purchase a new Suzuki outboard motor and receive an exclusive Suzuki-branded care package, helping you to stay protected on the water this summer.
              - link "GET THE VIP EXPERIENCE arrow" [ref=e63] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/news/the-vip-experience/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9R0VUIFRIRSBWSVAgRVhQRVJJRU5DRQ
                - generic [ref=e64]: GET THE VIP EXPERIENCE
                - img "arrow" [ref=e65]
          - generic [ref=e66]:
            - img "Suzuki DF250AUNX outboard on a boat out at sea" [ref=e67]
            - generic [ref=e68]:
              - generic [ref=e69]:
                - heading "FREE RIGGING & INSTALLATION" [level=2] [ref=e70]
                - paragraph [ref=e72]: Treat your transom by repowering to Suzuki, and receive free rigging and installation. T&Cs apply.
              - link "Repower arrow" [ref=e73] [cursor=pointer]:
                - /url: https://staging-marine.test-suzuki.co.uk/offers/repower/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9UmVwb3dlcg
                - generic [ref=e74]: Repower
                - img "arrow" [ref=e75]
          - generic [ref=e76]:
            - img "Marine maintenance kit studio image with parts layed out" [ref=e77]
            - generic [ref=e78]:
              - generic [ref=e79]:
                - heading "SHOP SUZUKI" [level=2] [ref=e80]
                - paragraph [ref=e82]: Whether you're replacing a part or looking for branded merchandise, you can buy genuine parts and accessories at our online shop.
              - link "Explore Parts & Accessories arrow" [ref=e83] [cursor=pointer]:
                - /url: https://suz.ltd/shop?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RXhwbG9yZSBQYXJ0cyAmIEFjY2Vzc29yaWVz
                - generic [ref=e84]: Explore Parts & Accessories
                - img "arrow" [ref=e85]
        - generic [ref=e86]:
          - heading "PORTABLE RANGE" [level=2] [ref=e87]
          - generic [ref=e88]:
            - generic [ref=e89]:
              - generic [ref=e90]:
                - img "marine" [ref=e92]
                - generic [ref=e93]:
                  - generic [ref=e94]: DF2.5
                  - generic [ref=e95]:
                    - text: £755
                    - generic [ref=e96]: RRP*
                - link "Discover & Configure arrow" [ref=e98] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df2_5/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e99]: Discover & Configure
                  - img "arrow" [ref=e100]
              - generic [ref=e101]:
                - img "marine" [ref=e103]
                - generic [ref=e104]:
                  - generic [ref=e105]: DF4A
                  - generic [ref=e106]:
                    - text: £1,200
                    - generic [ref=e107]: RRP*
                - link "Discover & Configure arrow" [ref=e109] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df4a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e110]: Discover & Configure
                  - img "arrow" [ref=e111]
              - generic [ref=e112]:
                - img "marine" [ref=e114]
                - generic [ref=e115]:
                  - generic [ref=e116]: DF5A
                  - generic [ref=e117]:
                    - text: £1,275
                    - generic [ref=e118]: RRP*
                - link "Discover & Configure arrow" [ref=e120] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df5a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e121]: Discover & Configure
                  - img "arrow" [ref=e122]
              - generic [ref=e123]:
                - img "marine" [ref=e125]
                - generic [ref=e126]:
                  - generic [ref=e127]: DF6A
                  - generic [ref=e128]:
                    - text: £1,390
                    - generic [ref=e129]: RRP*
                - link "Discover & Configure arrow" [ref=e131] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df6a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e132]: Discover & Configure
                  - img "arrow" [ref=e133]
              - generic [ref=e134]:
                - img "marine" [ref=e136]
                - generic [ref=e137]:
                  - generic [ref=e138]: DF9.9A
                  - generic [ref=e139]:
                    - text: £2,430
                    - generic [ref=e140]: RRP*
                - link "Discover & Configure arrow" [ref=e142] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df99a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e143]: Discover & Configure
                  - img "arrow" [ref=e144]
              - generic [ref=e145]:
                - img "marine" [ref=e147]
                - generic [ref=e148]:
                  - generic [ref=e149]: DF9.9B
                  - generic [ref=e150]:
                    - text: £2,560
                    - generic [ref=e151]: RRP*
                - link "Discover & Configure arrow" [ref=e153] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df99b/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e154]: Discover & Configure
                  - img "arrow" [ref=e155]
              - generic [ref=e156]:
                - img "marine" [ref=e158]
                - generic [ref=e159]:
                  - generic [ref=e160]: DF15A
                  - generic [ref=e161]:
                    - text: £2,660
                    - generic [ref=e162]: RRP*
                - link "Discover & Configure arrow" [ref=e164] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df15a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e165]: Discover & Configure
                  - img "arrow" [ref=e166]
              - generic [ref=e167]:
                - img "marine" [ref=e169]
                - generic [ref=e170]:
                  - generic [ref=e171]: DF20A
                  - generic [ref=e172]:
                    - text: £3,150
                    - generic [ref=e173]: RRP*
                - link "Discover & Configure arrow" [ref=e175] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df20a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e176]: Discover & Configure
                  - img "arrow" [ref=e177]
            - link "View all outboards arrow" [ref=e179] [cursor=pointer]:
              - /url: https://staging-marine.test-suzuki.co.uk/outboards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9VmlldyBhbGwgb3V0Ym9hcmRz
              - generic [ref=e180]: View all outboards
              - img "arrow" [ref=e181]
        - generic [ref=e182]:
          - heading "25 - 70 HP" [level=2] [ref=e183]
          - generic [ref=e184]:
            - generic [ref=e185]:
              - generic [ref=e186]:
                - img "marine" [ref=e188]
                - generic [ref=e189]:
                  - generic [ref=e190]: DF25A
                  - generic [ref=e191]:
                    - text: £3,800
                    - generic [ref=e192]: RRP*
                - link "Discover & Configure arrow" [ref=e194] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df25a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e195]: Discover & Configure
                  - img "arrow" [ref=e196]
              - generic [ref=e197]:
                - img "marine" [ref=e199]
                - generic [ref=e200]:
                  - generic [ref=e201]: DF30A
                  - generic [ref=e202]:
                    - text: £5,475
                    - generic [ref=e203]: RRP*
                - link "Discover & Configure arrow" [ref=e205] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df30a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e206]: Discover & Configure
                  - img "arrow" [ref=e207]
              - generic [ref=e208]:
                - img "marine" [ref=e210]
                - generic [ref=e211]:
                  - generic [ref=e212]: DF40A
                  - generic [ref=e213]:
                    - text: £6,150
                    - generic [ref=e214]: RRP*
                - link "Discover & Configure arrow" [ref=e216] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df40a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e217]: Discover & Configure
                  - img "arrow" [ref=e218]
              - generic [ref=e219]:
                - img "marine" [ref=e221]
                - generic [ref=e222]:
                  - generic [ref=e223]: DF50A
                  - generic [ref=e224]:
                    - text: £6,999
                    - generic [ref=e225]: RRP*
                - link "Discover & Configure arrow" [ref=e227] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df50a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e228]: Discover & Configure
                  - img "arrow" [ref=e229]
              - generic [ref=e230]:
                - img "marine" [ref=e232]
                - generic [ref=e233]:
                  - generic [ref=e234]: DF60A
                  - generic [ref=e235]:
                    - text: £7,950
                    - generic [ref=e236]: RRP*
                - link "Discover & Configure arrow" [ref=e238] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df60a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e239]: Discover & Configure
                  - img "arrow" [ref=e240]
              - generic [ref=e241]:
                - img "marine" [ref=e243]
                - generic [ref=e244]:
                  - generic [ref=e245]: DF70A
                  - generic [ref=e246]:
                    - text: £8,999
                    - generic [ref=e247]: RRP*
                - link "Discover & Configure arrow" [ref=e249] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df70a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e250]: Discover & Configure
                  - img "arrow" [ref=e251]
            - link "View all outboards arrow" [ref=e253] [cursor=pointer]:
              - /url: https://staging-marine.test-suzuki.co.uk/outboards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9VmlldyBhbGwgb3V0Ym9hcmRz
              - generic [ref=e254]: View all outboards
              - img "arrow" [ref=e255]
        - generic [ref=e256]:
          - heading "80 - 140 HP" [level=2] [ref=e257]
          - generic [ref=e258]:
            - generic [ref=e259]:
              - generic [ref=e260]:
                - img "marine" [ref=e262]
                - generic [ref=e263]:
                  - generic [ref=e264]: DF80A
                  - generic [ref=e265]:
                    - text: £9,650
                    - generic [ref=e266]: RRP*
                - link "Discover & Configure arrow" [ref=e268] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df80a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e269]: Discover & Configure
                  - img "arrow" [ref=e270]
              - generic [ref=e271]:
                - img "marine" [ref=e273]
                - generic [ref=e274]:
                  - generic [ref=e275]: DF90A
                  - generic [ref=e276]:
                    - text: £9,950
                    - generic [ref=e277]: RRP*
                - link "Discover & Configure arrow" [ref=e279] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df90a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e280]: Discover & Configure
                  - img "arrow" [ref=e281]
              - generic [ref=e282]:
                - img "marine" [ref=e284]
                - generic [ref=e285]:
                  - generic [ref=e286]: DF100B
                  - generic [ref=e287]:
                    - text: £10,500
                    - generic [ref=e288]: RRP*
                - link "Discover & Configure arrow" [ref=e290] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df100b/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e291]: Discover & Configure
                  - img "arrow" [ref=e292]
              - generic [ref=e293]:
                - img "marine" [ref=e295]
                - generic [ref=e296]:
                  - generic [ref=e297]: DF115B
                  - generic [ref=e298]:
                    - text: £11,350
                    - generic [ref=e299]: RRP*
                - link "Discover & Configure arrow" [ref=e301] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df115b/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e302]: Discover & Configure
                  - img "arrow" [ref=e303]
              - generic [ref=e304]:
                - img "marine" [ref=e306]
                - generic [ref=e307]:
                  - generic [ref=e308]: DF115BG
                  - generic [ref=e309]:
                    - text: £11,750
                    - generic [ref=e310]: RRP*
                - link "Discover & Configure arrow" [ref=e312] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df115bg/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e313]: Discover & Configure
                  - img "arrow" [ref=e314]
              - generic [ref=e315]:
                - img "marine" [ref=e317]
                - generic [ref=e318]:
                  - generic [ref=e319]: DF140B
                  - generic [ref=e320]:
                    - text: £13,900
                    - generic [ref=e321]: RRP*
                - link "Discover & Configure arrow" [ref=e323] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df140b/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e324]: Discover & Configure
                  - img "arrow" [ref=e325]
              - generic [ref=e326]:
                - img "marine" [ref=e328]
                - generic [ref=e329]:
                  - generic [ref=e330]: DF140BG
                  - generic [ref=e331]:
                    - text: £14,220
                    - generic [ref=e332]: RRP*
                - link "Discover & Configure arrow" [ref=e334] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df140bg/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e335]: Discover & Configure
                  - img "arrow" [ref=e336]
            - link "View all outboards arrow" [ref=e338] [cursor=pointer]:
              - /url: https://staging-marine.test-suzuki.co.uk/outboards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9VmlldyBhbGwgb3V0Ym9hcmRz
              - generic [ref=e339]: View all outboards
              - img "arrow" [ref=e340]
        - generic [ref=e341]:
          - heading "150 - 300 HP" [level=2] [ref=e342]
          - generic [ref=e343]:
            - generic [ref=e344]:
              - generic [ref=e345]:
                - img "marine" [ref=e347]
                - generic [ref=e348]:
                  - generic [ref=e349]: DF150AP
                  - generic [ref=e350]:
                    - text: £15,190
                    - generic [ref=e351]: RRP*
                - link "Discover & Configure arrow" [ref=e353] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df150ap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e354]: Discover & Configure
                  - img "arrow" [ref=e355]
              - generic [ref=e356]:
                - img "marine" [ref=e358]
                - generic [ref=e359]:
                  - generic [ref=e360]: DF175AP
                  - generic [ref=e361]:
                    - text: £16,900
                    - generic [ref=e362]: RRP*
                - link "Discover & Configure arrow" [ref=e364] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df175ap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e365]: Discover & Configure
                  - img "arrow" [ref=e366]
              - generic [ref=e367]:
                - img "marine" [ref=e369]
                - generic [ref=e370]:
                  - generic [ref=e371]: DF200AP
                  - generic [ref=e372]:
                    - text: £18,599
                    - generic [ref=e373]: RRP*
                - link "Discover & Configure arrow" [ref=e375] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df200ap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e376]: Discover & Configure
                  - img "arrow" [ref=e377]
              - generic [ref=e378]:
                - img "marine" [ref=e380]
                - generic [ref=e381]:
                  - generic [ref=e382]: DF250AUN
                  - generic [ref=e383]:
                    - text: £24,000
                    - generic [ref=e384]: RRP*
                - link "Discover & Configure arrow" [ref=e386] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df250aun/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e387]: Discover & Configure
                  - img "arrow" [ref=e388]
              - generic [ref=e389]:
                - img "marine" [ref=e391]
                - generic [ref=e392]:
                  - generic [ref=e393]: DF250AP
                  - generic [ref=e394]:
                    - text: £23,100
                    - generic [ref=e395]: RRP*
                - link "Discover & Configure arrow" [ref=e397] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df250ap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e398]: Discover & Configure
                  - img "arrow" [ref=e399]
              - generic [ref=e400]:
                - img "marine" [ref=e402]
                - generic [ref=e403]:
                  - generic [ref=e404]: DF300AP
                  - generic [ref=e405]:
                    - text: £24,475
                    - generic [ref=e406]: RRP*
                - link "Discover & Configure arrow" [ref=e408] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df300ap/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e409]: Discover & Configure
                  - img "arrow" [ref=e410]
            - link "View all outboards arrow" [ref=e412] [cursor=pointer]:
              - /url: https://staging-marine.test-suzuki.co.uk/outboards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9VmlldyBhbGwgb3V0Ym9hcmRz
              - generic [ref=e413]: View all outboards
              - img "arrow" [ref=e414]
        - generic [ref=e415]:
          - heading "Flagship GEKI Series" [level=2] [ref=e416]
          - generic [ref=e417]:
            - generic [ref=e418]:
              - generic [ref=e419]:
                - img "marine" [ref=e421]
                - generic [ref=e422]:
                  - generic [ref=e423]: DF300B
                  - generic [ref=e424]:
                    - text: £27,100
                    - generic [ref=e425]: RRP*
                - link "Discover & Configure arrow" [ref=e427] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df300b/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e428]: Discover & Configure
                  - img "arrow" [ref=e429]
              - generic [ref=e430]:
                - img "marine" [ref=e432]
                - generic [ref=e433]:
                  - generic [ref=e434]: DF300BMD
                  - generic [ref=e435]:
                    - text: £28,100
                    - generic [ref=e436]: RRP*
                - link "Discover & Configure arrow" [ref=e438] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df300bmd/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e439]: Discover & Configure
                  - img "arrow" [ref=e440]
              - generic [ref=e441]:
                - img "marine" [ref=e443]
                - generic [ref=e444]:
                  - generic [ref=e445]: DF325A
                  - generic [ref=e446]:
                    - text: £28,999
                    - generic [ref=e447]: RRP*
                - link "Discover & Configure arrow" [ref=e449] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df325a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e450]: Discover & Configure
                  - img "arrow" [ref=e451]
              - generic [ref=e452]:
                - img "marine" [ref=e454]
                - generic [ref=e455]:
                  - generic [ref=e456]: DF350A
                  - generic [ref=e457]:
                    - text: £30,475
                    - generic [ref=e458]: RRP*
                - link "Discover & Configure arrow" [ref=e460] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df350a/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e461]: Discover & Configure
                  - img "arrow" [ref=e462]
              - generic [ref=e463]:
                - img "marine" [ref=e465]
                - generic [ref=e466]:
                  - generic [ref=e467]: DF350AMD
                  - generic [ref=e468]:
                    - text: £31,999
                    - generic [ref=e469]: RRP*
                - link "Discover & Configure arrow" [ref=e471] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/outboards/df350amd/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9RGlzY292ZXIgYW5kIENvbmZpZ3VyZQ
                  - generic [ref=e472]: Discover & Configure
                  - img "arrow" [ref=e473]
            - link "View all outboards arrow" [ref=e475] [cursor=pointer]:
              - /url: https://staging-marine.test-suzuki.co.uk/outboards/?dataLayer=bmF2aWdhdGlvbl9tZXRob2Q9U3V6dWtpIE1hcmluZSBVSyB8IE91dGJvYXJkcyBNb3RvcnMgJiBCb2F0IEVuZ2luZXMgfCBTdXp1a2kgT2ZmaWNpYWwgV2Vic2l0ZSZuYXZpZ2F0aW9uX2VsZW1lbnQ9VmlldyBhbGwgb3V0Ym9hcmRz
              - generic [ref=e476]: View all outboards
              - img "arrow" [ref=e477]
        - generic [ref=e479]:
          - generic [ref=e480]:
            - img "Location" [ref=e481]
            - heading "Find a dealer" [level=2] [ref=e482]
            - paragraph [ref=e484]: Use the dealer search facility to locate your nearest dealer by either entering a postcode or location.
          - generic [ref=e485]:
            - generic [ref=e486]:
              - button [ref=e487] [cursor=pointer]:
                - img "Location" [ref=e488]
              - textbox "Postcode or town" [ref=e489]
            - button "search arrow" [ref=e491] [cursor=pointer]:
              - generic: search
              - img "arrow"
        - generic [ref=e494]:
          - generic [ref=e495]:
            - img "LONG-TERM VALUE" [ref=e496]
            - generic [ref=e498]:
              - heading "LONG-TERM VALUE" [level=2] [ref=e499]
              - generic [ref=e500]:
                - paragraph [ref=e501]:
                  - strong [ref=e502]: WHY CHOOSE SUZUKI?
                - paragraph [ref=e503]: As every engine in our range is designed specifically for the rigours of marine use our 4-Stroke outboards provide quiet, fuel-efficient and reliable technology whilst delivering market-leading power and performance.
          - generic [ref=e504]:
            - img "PEACE OF MIND" [ref=e505]
            - generic [ref=e507]:
              - heading "PEACE OF MIND" [level=2] [ref=e508]
              - generic [ref=e509]:
                - paragraph [ref=e510]:
                  - strong [ref=e511]: WHY CHOOSE SUZUKI?
                - paragraph [ref=e516]: As well as offering a five-year leisure or two-year commercial warranty on all of our 4-stroke outboards, we also have a nationwide network of Suzuki Authorised Dealers who are always on hand to provide support wherever you are, whenever you need it.
          - generic [ref=e517]:
            - img "RELIABILITY" [ref=e518]
            - generic [ref=e520]:
              - heading "RELIABILITY" [level=2] [ref=e521]
              - generic [ref=e522]:
                - paragraph [ref=e523]:
                  - strong [ref=e524]: WHY CHOOSE SUZUKI?
                - paragraph [ref=e525]: Our outboard motors are used by commercial operators such as Sea Start and Solent RIB Charter, this is testament to just how reliable they are.
        - generic [ref=e527]:
          - generic [ref=e528]:
            - paragraph [ref=e529]: Your Gateway to Unbridled Water Adventures!
            - heading "Welcome to Suzuki Marine Outboards" [level=1] [ref=e530]
          - generic [ref=e531]:
            - paragraph [ref=e532]: Embrace the ultimate boating experience with our state-of-the-art outboard engines. Crafted to perfection, our range spans from portable 2.5hp to powerful 350hp. At Suzuki Marine, we've fused innovation with reliability, ensuring every journey is met with performance that exceeds expectations.
            - paragraph [ref=e533]: Depend on our legacy of excellence, where decades of engineering expertise have culminated in outboards that roar to life with unwavering reliability. Whether you're a dedicated angler seeking solitude or a thrill-seeker hungry for speed, our diverse selection of outboards is tailored to your unique desires. Plus, our commitment to sustainability ensures that your adventures are not only thrilling but also eco-conscious.
            - paragraph [ref=e534]: Explore Our Range and Ignite Your Passion for the Water
      - contentinfo [ref=e535]:
        - generic [ref=e536]:
          - paragraph [ref=e537]: Not finished? It's all here...
          - generic [ref=e538]:
            - button "Search for results" [ref=e539] [cursor=pointer]:
              - img "Search icon" [ref=e540]
            - searchbox "Search" [ref=e541]
          - generic [ref=e542]:
            - generic [ref=e543]: "Popular searches:"
            - list [ref=e544]:
              - listitem [ref=e545]:
                - link "Offers" [ref=e546] [cursor=pointer]:
                  - /url: /search/?search=Offers&pageCount=1
              - listitem [ref=e548]:
                - link "DF2.5" [ref=e549] [cursor=pointer]:
                  - /url: /search/?search=DF2.5&pageCount=1
              - listitem [ref=e551]:
                - link "Find a Dealer" [ref=e552] [cursor=pointer]:
                  - /url: /search/?search=Find%20a%20Dealer&pageCount=1
              - listitem [ref=e554]:
                - link "Servicing" [ref=e555] [cursor=pointer]:
                  - /url: /search/?search=Servicing&pageCount=1
              - listitem [ref=e557]:
                - link "Propeller Advice" [ref=e558] [cursor=pointer]:
                  - /url: /search/?search=Propeller%20Advice&pageCount=1
        - generic [ref=e561]:
          - generic [ref=e562]:
            - generic [ref=e563]: ABOUT SUZUKI
            - list [ref=e564]:
              - listitem [ref=e565]:
                - link "Contact Us" [ref=e566] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/contact-us/
              - listitem [ref=e567]:
                - link "About Us" [ref=e568] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/about-us/
              - listitem [ref=e569]:
                - link "Careers" [ref=e570] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/careers/
              - listitem [ref=e571]:
                - link "Environment" [ref=e572] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/environment/
          - generic [ref=e573]:
            - generic [ref=e574]: OWNERS
            - list [ref=e575]:
              - listitem [ref=e576]:
                - link "Warranty" [ref=e577] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/warranty/
              - listitem [ref=e578]:
                - link "Servicing" [ref=e579] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/servicing/
              - listitem [ref=e580]:
                - link "Propeller Advice" [ref=e581] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/propeller-advice/
              - listitem [ref=e582]:
                - link "Watergrip Propellers" [ref=e583] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/watergrip-propellers/
              - listitem [ref=e584]:
                - link "Maintenance Kits" [ref=e585] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/maintenance-kits/
              - listitem [ref=e586]:
                - link "Parts and Accessories" [ref=e587] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/parts-and-accessories/
              - listitem [ref=e588]:
                - link "Travelling Abroad" [ref=e589] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/travelling-abroad/
              - listitem [ref=e590]:
                - link "SDS Diagnostics App" [ref=e591] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/sds-diagnostics-app/
              - listitem [ref=e592]:
                - link "Compass Scheme by Datatag" [ref=e593] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/owners/compass-scheme-by-datatag/
          - generic [ref=e594]:
            - generic [ref=e595]: SUZUKI GLOBAL
            - list [ref=e596]:
              - listitem [ref=e597]:
                - link "Bikes" [ref=e598] [cursor=pointer]:
                  - /url: https://staging-bikes.test-suzuki.co.uk/
              - listitem [ref=e599]:
                - link "Cars" [ref=e600] [cursor=pointer]:
                  - /url: https://staging-cars.test-suzuki.co.uk/
              - listitem [ref=e601]:
                - link "ATV" [ref=e602] [cursor=pointer]:
                  - /url: https://staging-atv.test-suzuki.co.uk/
          - generic [ref=e603]:
            - generic [ref=e604]: USEFUL INFORMATION
            - list [ref=e605]:
              - listitem [ref=e606]:
                - link "Privacy Policy UK" [ref=e607] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/privacy-policy-uk/
              - listitem [ref=e608]:
                - link "Cookie Policy" [ref=e609] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/cookie-policy/
              - listitem [ref=e610]:
                - link "Quality Policy" [ref=e611] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-quality-policy.pdf
              - listitem [ref=e612]:
                - link "Legal" [ref=e613] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/privacy-policy/legal/
              - listitem [ref=e614]:
                - link "Section 172 Statement" [ref=e615] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/section-172-statement/
              - listitem [ref=e616]:
                - link "Tax Strategy" [ref=e617] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/uk-tax-strategy/
              - listitem [ref=e618]:
                - link "Modern Slavery And Human Trafficking Statement" [ref=e619] [cursor=pointer]:
                  - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
              - listitem [ref=e620]:
                - link "Cyber Essentials Certificate" [ref=e621] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/cyber-essentials-certificate/
              - listitem [ref=e622]:
                - link "Sitemap" [ref=e623] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/sitemap/
              - listitem [ref=e624]:
                - link "Manage Cookies" [ref=e625] [cursor=pointer]:
                  - /url: /?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
          - generic [ref=e626]:
            - generic [ref=e627]: GET YOUR SUZUKI
            - list [ref=e628]:
              - listitem [ref=e629]:
                - link "Find a Dealer" [ref=e630] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/find-a-dealer/
              - listitem [ref=e631]:
                - link "Download a brochure" [ref=e632] [cursor=pointer]:
                  - /url: https://staging-marine.test-suzuki.co.uk/download-a-brochure/
          - generic [ref=e633]:
            - generic [ref=e634]: Suzuki on social media
            - generic [ref=e635]:
              - link "Visit our Facebook page" [ref=e636] [cursor=pointer]:
                - /url: https://www.facebook.com/SuzukiMarineUK
              - link "Visit our X (formerly Twitter) page" [ref=e637] [cursor=pointer]:
                - /url: https://twitter.com/SuzukiMarineUK
              - link "Visit our Instagram page" [ref=e638] [cursor=pointer]:
                - /url: https://www.instagram.com/suzukimarinegb/
              - link "Visit our YouTube page" [ref=e639] [cursor=pointer]:
                - /url: https://www.youtube.com/SuzukiMarineUK
        - list "Legal and policy links" [ref=e640]:
          - listitem [ref=e641]:
            - link "Cookie Policy" [ref=e642] [cursor=pointer]:
              - /url: https://staging-marine.test-suzuki.co.uk/cookie-policy/
          - listitem [ref=e643]:
            - link "Human Trafficking Statement" [ref=e644] [cursor=pointer]:
              - /url: https://cars-services.suzuki.co.uk/api/Asset/GetAsset/suzuki-modern-slavery-and-human-trafficking-statement.pdf
          - listitem [ref=e645]:
            - link "Manage Cookies" [ref=e646] [cursor=pointer]:
              - /url: /?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy#
          - link "Cyber Essentials Certified" [ref=e647] [cursor=pointer]:
            - /url: /cyber-essentials-certificate/
            - img "Suzuki Cyber Essentials Certified" [ref=e648]
  - alert [ref=e649]
  - alertdialog "Cookie Notice" [ref=e651]:
    - generic [ref=e652]:
      - generic [ref=e654]:
        - heading "Cookie Notice" [level=3] [ref=e656]
        - paragraph [ref=e657]:
          - text: By clicking ‘Accept All Cookies’, you agree to the storing of cookies on your device to enhance site navigation, analyse site usage, personalise advertisements, and assist in our marketing efforts.
          - link "More information about your privacy, opens in a new tab" [ref=e658] [cursor=pointer]:
            - /url: https://marine.suzuki.co.uk/cookie-policy/
            - text: Open Cookie Policy
      - button "Ok" [ref=e662] [cursor=pointer]
```

# Test source

```ts
  1   | import { test, expect, Page } from "@playwright/test";
  2   | import * as allure from "allure-js-commons";
  3   | import { Severity } from "allure-js-commons";
  4   | import { BusinessDetailsForm, BusinessDetailsFormROI, ContactForm, ContactFormMarine, MotabilityDetailsForm, MotabilityDetailsFormROI, PersonalDetailsForm, acceptCookiesIfPresent } from '../helpers/form-helper';
  5   | 
  6   | test("Download a brochure", async ({ page }) => {
  7   |   await allure.epic("Brochures");
  8   |   await allure.feature("Brochures download");
  9   |   await allure.severity(Severity.CRITICAL);
  10  |   await allure.description(
  11  |     "User is able to succesfully request a brochure",
  12  |   );
  13  |   await allure.owner("QA Team");
  14  |   await allure.tag("smoke");
  15  |   await page.goto(
  16  |     "https://staging-marine.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  17  |   );
  18  |   await acceptCookiesIfPresent(page);
  19  | 
  20  |   await allure.step("Select brochure", async () => {
  21  |     await page.getByRole("img", { name: "plus" }).nth(1).click();
  22  |   });
  23  |   await allure.step("Click Enter your details", async () => {
  24  |     await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
  25  |   });
  26  | 
  27  |   //Personal details
  28  |   const personalDetailsForm = new ContactFormMarine(page);
  29  |   await personalDetailsForm.fillContactDetailsMarine();
  30  | 
  31  |   await allure.step("Accept Email opt in", async () => {
  32  |     await page.getByRole("checkbox").check();
  33  |   });
  34  |   await allure.step("Click Submit", async () => {
  35  |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
  36  |   });
  37  |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  38  |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  39  |   });
  40  | });
  41  | test("Download a brochure - 3 brochures", async ({ page }) => {
  42  |   await allure.epic("Brochures");
  43  |   await allure.feature("Brochures download");
  44  |   await allure.severity(Severity.CRITICAL);
  45  |   await allure.description(
  46  |     "User is able to succesfully request a brochure",
  47  |   );
  48  |   await allure.owner("QA Team");
  49  |   await allure.tag("smoke");
  50  |   await page.goto(
  51  |     "https://staging-marine.test-suzuki.co.uk/download-a-brochure/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  52  |   );
  53  |   await acceptCookiesIfPresent(page);
  54  | 
  55  |   await allure.step("Select 3 brochures", async () => {
  56  |     await page.getByRole('img', { name: 'plus' }).nth(1).click();
  57  |     await page.getByRole('img', { name: 'plus' }).nth(2).click();
  58  |     await page.getByRole('img', { name: 'plus' }).nth(3).click();
  59  |   });
  60  |   await allure.step("Click Enter your details", async () => {
  61  |     await page.getByRole("button", { name: "Enter your details arrow" }).nth(1).click();
  62  |   });
  63  | 
  64  |   //Personal details
  65  |   const personalDetailsForm = new ContactFormMarine(page);
  66  |   await personalDetailsForm.fillContactDetailsMarine();
  67  | 
  68  |   await allure.step("Accept Email opt in", async () => {
  69  |     await page.getByRole("checkbox").check();
  70  |   });
  71  |   await allure.step("Click Submit", async () => {
  72  |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
  73  |   });
  74  |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  75  |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  76  |   });
  77  | });
  78  | test("Request a callback - Product led", async ({ page }) => {
  79  |   await allure.epic("Brochures");
  80  |   await allure.feature("Brochures download");
  81  |   await allure.severity(Severity.CRITICAL);
  82  |   await allure.description(
  83  |     "User is able to succesfully request a brochure",
  84  |   );
  85  |   await allure.owner("QA Team");
  86  |   await allure.tag("smoke");
  87  |   await page.goto(
  88  |     "https://staging-marine.test-suzuki.co.uk/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  89  |   );
  90  |   await acceptCookiesIfPresent(page);
  91  | 
  92  |   await allure.step("Click Outboards", async () => {
> 93  |     await page.getByRole('link', { name: 'OUTBOARDS, 1 of' }).click();
      |                                                               ^ Error: locator.click: Test timeout of 30000ms exceeded.
  94  |   });
  95  |   await allure.step("Click Explore", async () => {
  96  |     await page.getByText('Explore').nth(1).click();
  97  |   });
  98  |   await allure.step("Click Send request to dealer", async () => {
  99  |     await page.getByRole("link", { name: "Send request to dealer" }).first().click();
  100 |   });
  101 |   await allure.step("Enter postcode or town", async () => {
  102 |     await page.getByRole("textbox", { name: "Post code or town" }).fill("mk4 4ae");
  103 |   });
  104 |   await allure.step("Click search", async () => {
  105 |     await page.getByRole("button", { name: "magnify glass" }).click();
  106 |   });
  107 |   await allure.step("Click Next", async () => {
  108 |     await page.getByRole("button", { name: "Next arrow" }).click();
  109 |   });
  110 |   await allure.step("Select date", async () => {
  111 |     await page.getByRole("textbox", { name: "Select" }).click();
  112 |     await page.getByRole("option", { name: /^Choose/ }).first().click();
  113 |   });
  114 |   await allure.step("Choose time of day", async () => {
  115 |     await page.getByRole("checkbox").first().check();
  116 |   });
  117 |   await allure.step("Click Next again", async () => {
  118 |     await page.getByRole("button", { name: "Next arrow" }).click();
  119 |   });
  120 |   
  121 |   //Personal details
  122 |   const contactDetailsForm = new ContactForm(page);
  123 |   await contactDetailsForm.fillContactDetails();
  124 | 
  125 |   await allure.step("Email opt in", async () => {
  126 |     await page.getByRole("checkbox").nth(1).check();
  127 |   });
  128 |   await allure.step("Click Submit", async () => {
  129 |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
  130 |   });
  131 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  132 |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  133 |   });
  134 | });
  135 | test("Request a Call back - Find a Dealer - Not Product led", async ({ page }) => {
  136 |   await allure.epic("Brochures");
  137 |   await allure.feature("Brochures download");
  138 |   await allure.severity(Severity.CRITICAL);
  139 |   await allure.description(
  140 |     "User is able to succesfully request a brochure",
  141 |   );
  142 |   await allure.owner("QA Team");
  143 |   await allure.tag("smoke");
  144 |   await page.goto(
  145 |     "https://staging-marine.test-suzuki.co.uk/?cOut=bm9DYXB0Y2hhOkFTZGtqeUcqT0AkIVlVQDRoa3VxandoYmkmXlkhQFVnaHZxc2tkamF3eXJlODEy",
  146 |   );
  147 |   await acceptCookiesIfPresent(page);
  148 | 
  149 |   await allure.step("Enter postcode or town", async () => {
  150 |     await page.getByRole("textbox", { name: "Postcode or town" }).fill("mk4 4ae");
  151 |   });
  152 |   await allure.step("Click search", async () => {
  153 |     await page.getByRole("button", { name: "search arrow" }).click();
  154 |   });
  155 |   await allure.step("Click Visit dealer page", async () => {
  156 |     await page.locator("div").filter({ hasText: /^Visit dealer page$/ }).nth(1).click();
  157 |   });
  158 |   await allure.step("Click Send an enquiry", async () => {
  159 |     await page.getByRole("link", { name: "Send an enquiry arrow" }).click();
  160 |   });
  161 |   
  162 |   //Personal details
  163 |   const contactDetailsForm = new ContactForm(page);
  164 |   await contactDetailsForm.fillContactDetails();
  165 | 
  166 |   await allure.step("Email opt in", async () => {
  167 |     await page.getByRole("checkbox").nth(1).check();
  168 |   });
  169 |   await allure.step("Click Submit", async () => {
  170 |     await page.getByRole('button', { name: 'Submit arrow' }).nth(1).click();
  171 |   });
  172 |   await allure.step("Verify Download your brochure heading is displayed", async () => {
  173 |     await expect(page.getByRole('heading', { name: 'Download your brochure' })).toBeVisible();
  174 |   });
  175 | });
```