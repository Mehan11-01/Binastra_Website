# Cochrane Residency

A standalone property marketing site in HTML, CSS and vanilla JavaScript. It includes project highlights, a location explorer, floor plans, future developments, a facilities gallery, FAQs and a contact form.

## Preview locally

From this project directory:

```sh
cd /Users/mehannair/Desktop/Binastra_Website
python3 -m http.server 8080 --bind 127.0.0.1
```

Visit **http://127.0.0.1:8080/**. Stop the server with `Ctrl+C`. If that port is occupied, use `8081` instead. You can also open `index.html` directly for a basic preview; the local HTTP server is preferred for browser testing.

The server previews the project on your computer’s loopback interface. Images and fonts are served locally. The pages load the Google Tag Manager container from Google.

## Files

| File or directory | Purpose |
| --- | --- |
| `index.html` | Homepage, metadata, independent-representative disclaimer and gallery |
| `privacy-policy.html`, `terms-of-use.html` | Standalone privacy policy and website terms linked from the homepage footer |
| `styles.css` | Reference-inspired dark teal, ivory, gold and WhatsApp-green design system, responsive navigation and component layouts |
| `script.js` | Site configuration, location explorer, floor plans, gallery carousel, WhatsApp messages, form submission and local tracking |
| `ads-attribution.js` | Session-scoped Google Ads attribution and advertising measurement preference |
| `assets/images/` | Optimised project-reference imagery, labelled illustrative photos and three demonstration SVG layout studies |
| `assets/fonts/` | Local Latin WOFF2 fonts and their Open Font License notices |
| `assets/favicon.svg` | Original typographic favicon |
| `assets/SOURCES.md` | Asset provenance, factual references and replacement requirements |
| `PHASE1_REVIEW.md` | Section checklist, test results, unfinished content and recommendations before Phase 2 |
| `validation/` | Recorded browser assertions and local performance measurement |

## Included interactions

- Responsive menu with expanded state, Escape dismissal and section navigation.
- Sticky mobile WhatsApp enquiry button with safe-area spacing.
- Four selectable floor plans and a filterable list of nearby destinations.
- Facilities carousel with previous and next controls, slide selection, arrow keys and swipe gestures.
- Expandable FAQs, an enquiry form and button-specific WhatsApp messages to **+60 17-245 6779**.
- Privacy Policy and Terms of Use links that work without JavaScript.

## Editing content

The `config` object at the top of `script.js` groups the WhatsApp contact, floor plans, destinations and enquiry messages. Each WhatsApp button’s `data-wa` value matches a key in `config.enquiries`. Update the HTML fallback links and the configuration when the phone number changes.

Replace imagery with the same asset paths or update the relevant HTML and configuration. Preserve descriptive `alt` text and correct intrinsic dimensions. Keep artist-impression and placeholder labels until approved replacements exist.

The page deliberately contains `noindex, nofollow` for the local design stage. SEO publication settings are a later release decision.

## Tracking architecture

Every page loads Google Tag Manager container `GTM-N56C2CQC`. The published container configuration determines which tags run and where they send data. The homepage pushes these events to `window.dataLayer`.

| Event | Trigger |
| --- | --- |
| `section_navigation` | Main navigation section link |
| `floor_plan_select` | Floor plan selection |
| `location_filter` / `location_select` | Location exploration |
| `gallery_slide` | Gallery slide selection |
| `enquiry_submit` | Contact form submission result |
| `whatsapp_click` | WhatsApp button click |

The homepage events contain `event`, `section` and `item` fields. WhatsApp clicks also include
`whatsapp_url`, `whatsapp_type`, `whatsapp_message`, `property_id` and `reference_id`.
The message field contains a site-generated template when it matches the clicked link. The reference field contains
the selected floor-plan ID for layout pricing. Missing values are `null`.

After a visitor allows advertising measurement, the site saves available `gclid`, `gbraid` and `wbraid`
in the current tab's session storage and includes them in later WhatsApp click events. A landing URL with a valid
click ID starts a new attribution record. Untagged pages retain the existing record. Visitors can clear the record
by declining advertising measurement in the Privacy Policy.

In GTM, use the exact Custom Event name `whatsapp_click` on the Google Ads conversion tag for WhatsApp link clicks.
Add a Data Layer Variable named `ads_attribution_consent` and require it to equal `true` for that tag.
Use the account's applicable Google consent settings for the Google tag or Conversion Linker.
Verify the trigger in Preview before publishing. Offline lead imports require a separate way to associate a qualified
lead with its click ID.

## What is still needed

Approved floor plans and specifications; approved facility descriptions and renders; final advisor portrait and Affinity Realty brand assets; verified future-development particulars; confirmed project access arrangements; image-use permissions for publication; and a business-approved privacy policy. See the detailed review for the complete list.

Phase 2 has not started. Nothing has been deployed or published. The existing Bangsar Projects website has not been modified.
