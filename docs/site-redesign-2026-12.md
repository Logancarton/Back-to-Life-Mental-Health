# Site redesign: one home per topic

## Change record

```json
{
  "change_id": "2026-12-08-site-redesign",
  "date": "2026-12-08",
  "surface": "website",
  "page_or_asset": "All public pages except homepage content",
  "change": "Applied the homepage design to every page, gave each topic one home, removed repeated sections and JavaScript-inserted content, unified the header and footer, and replaced nine stylesheets with one.",
  "hypothesis": "Visitors find answers faster and trust the practice more when information lives in one predictable place and every page looks like part of the same site.",
  "target_stage": "TRUST_FIT",
  "expected_signal": "More appropriate appointment requests and fewer calls asking where to find portal, insurance, or first-visit information.",
  "status": "proposed on website-redesign",
  "result": "pending review"
}
```

## Where each topic lives

| Visitor question | Full answer lives on | Other pages |
| --- | --- | --- |
| How does Logan approach care? | Services (`#care-approach`) | — |
| What happens at an evaluation? | Psychiatric Evaluation | New Patients summarizes and links |
| How are medication decisions made? Follow-ups? | Medication Management (`#follow-up`) | Services card links |
| How do I start? What do I bring? Teens? Changing providers? | New Patients | FAQ links |
| How do I join a telehealth visit? Is it a fit? | Telehealth (`#join`) | Current Patients links |
| Portal, messages, login, forms, records | Current Patients | Header menu links |
| Plans, benefits, private pay, Medicare | Insurance & Private Pay | FAQ and homepage strip summarize |
| Office details, map, arrival photos | Contact (`#office-map`) | Footer has address |
| Communities served | North Phoenix & North Valley | Contact links |
| Logan, Stacey, practice values | About | — |
| Practice-wide questions | FAQ | Service and condition questions stay on their pages |

## What was removed and why

- Repeated "how care works" sequences on About, New Patients, Services, Medication, and every condition page (the condition version was inserted by `script.js`). The sequence now appears once, on Services.
- Sub-navigation strips and "related pages" card rows that duplicated the main menu (New Patients, Insurance, Telehealth, FAQ, Current Patients).
- Condition-page sidebars that repeated the closing call to action, and a paragraph that was identical on all eight condition pages.
- Telehealth tips duplicated on Current Patients, office address blocks repeated on Telehealth and North Phoenix, and FAQ answers that restated New Patients and Medication content in full.
- Stock photos of synthetic people (per the photo guideline: authentic people and places only). Pages now use Logan's portraits, the real office, Anthem scenery, or a calm text-only hero.

## Build checks

`scripts/prepare-cloudflare-site.py` now requires `styles.css` instead of `enhancements-base.css`. `scripts/verify-browser-staging.mjs` checks the shared stylesheet, homepage topic cards, condition-page heroes, and the new navigation states. Both pass locally against a production build.
