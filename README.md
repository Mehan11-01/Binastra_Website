# Cochrane Residency

A standalone property marketing site in HTML, CSS and vanilla JavaScript. It includes project highlights, a location explorer, floor plans, future developments, a facilities gallery, FAQs and a contact form.

## Preview locally

From this project directory:

```sh
cd /Users/mehannair/Desktop/Binastra_Website
python3 -m http.server 8080 --bind 127.0.0.1
```

Visit **http://127.0.0.1:8080/**. Stop the server with `Ctrl+C`. If that port is occupied, use `8081` instead. You can also open `index.html` directly for a basic preview; the local HTTP server is preferred for browser testing.

This serves only this new project on your computer’s loopback interface. It does not publish it. All images and fonts are local, so viewing the page does not require third-party asset requests. External links, including WhatsApp, open only when selected.

## Files

| File or directory | Purpose |
| --- | --- |
| `index.html` | Homepage, metadata, independent-representative disclaimer and gallery |
| `privacy-policy.html`, `terms-of-use.html` | Standalone privacy policy and website terms linked from the homepage footer |
| `styles.css` | Reference-inspired dark teal, ivory, gold and WhatsApp-green design system, responsive navigation and component layouts |
| `script.js` | Site configuration, location explorer, floor plans, gallery carousel, WhatsApp messages, form submission and local tracking |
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

No GTM container, Google Ads tag, pixel, iframe or analytics library is installed. There is no conversion reporting or data transmission. A local `window.dataLayer` array receives controlled event identifiers for inspection in browser developer tools:

| Event | Trigger |
| --- | --- |
| `section_navigation` | Main navigation section link |
| `floor_plan_select` | Floor plan selection |
| `location_filter` / `location_select` | Location exploration |
| `gallery_slide` | Gallery slide selection |
| `enquiry_submit` | Contact form submission result |
| `whatsapp_click` | WhatsApp button click |

Events have only `event`, `section` and `item` fields. Do not add phone numbers, names, email addresses, free-text messages or other personal data to that queue. Events are temporary in-memory data and disappear on reload. The site uses no cookies or browser storage.

Installing a GTM container, production advertising conversions, consent controls or other collection mechanisms requires a separate approved phase and an updated privacy policy.

## What is still needed

Approved floor plans and specifications; approved facility descriptions and renders; final advisor portrait and Affinity Realty brand assets; verified future-development particulars; confirmed project access arrangements; image-use permissions for publication; and a business-approved privacy policy. See the detailed review for the complete list.

Phase 2 has not started. Nothing has been deployed or published. The existing Bangsar Projects website has not been modified.
