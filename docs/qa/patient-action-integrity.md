# Patient action integrity checklist

Use this development-only checklist after starting the app with `npm run dev`. Test at desktop and mobile widths with a Patient session. A control should be marked PASS only after its browser-visible outcome is confirmed; unsupported actions must not render.

## Blood Banks (`/patient/blood-banks`)

- [ ] Spotlight View Centre opens the canonical facility profile.
- [ ] Spotlight Directions opens the mapped address/coordinates.
- [ ] Spotlight Call appears only with a public phone and opens a `tel:` URL.
- [ ] Spotlight WhatsApp appears only for a configured WhatsApp number.
- [ ] Facility Type changes the URL and results.
- [ ] Services changes the URL and results.
- [ ] Open 24/7 changes the URL and filters on the stored 24-hour flag.
- [ ] Distance requests current location, changes the URL, and filters with coordinates.
- [ ] Rating appears only when sourced ratings exist and filters results.
- [ ] Selected chips remove their individual filters.
- [ ] Clear All removes every filter parameter and restores all results.
- [ ] Empty-state Clear Filters restores all results.
- [ ] Organic View Centre opens the canonical facility profile.
- [ ] Organic Directions opens the mapped address/coordinates.
- [ ] Organic Call and WhatsApp only render when supported.
- [ ] Save toggles and persists after a reload.
- [ ] Global search for a blood bank/type/service navigates to a real result.

## Patient marketplace pages

- [ ] Dashboard cards, navigation, Spotlight links, SOS, search, and save actions have observable outcomes.
- [ ] Doctors filters/deep routes work; View Profile and booking create a persisted appointment.
- [ ] Hospitals filters, profiles, directions, contact, WhatsApp, and save actions work when supported.
- [ ] Labs filters, profiles, directions, contact, WhatsApp, and save actions work when supported.
- [ ] Pharmacy filters, profiles, directions, contact, WhatsApp, and save actions work when supported.
- [ ] Veterinary filters, provider profiles, booking/contact, directions, WhatsApp, and save work when supported.
- [ ] Pet Care filters, business profiles, contact, directions, WhatsApp, and save work when supported.
- [ ] Appointments can be opened and supported lifecycle actions persist.
- [ ] Records/report controls navigate, preview, download, or share real stored records.
- [ ] Settings controls with implemented behavior persist; unsupported controls are absent.
- [ ] Provider and facility profile controls route or invoke real contact/save/booking behavior.

## Automated source guard

Search Patient-facing source for `href="#"`, `console.log(`, empty click handlers, `router.push("#")`, placeholder alerts, fake action names, and "coming soon" CTAs. Review enabled-looking disabled controls manually.
