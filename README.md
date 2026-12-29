# فَلاح (Falah) v2.3 Botanical
Bilingual Arabic/English offline-first PWA for plant care, watering/feeding reminders, plant encyclopedia, and Gemini-assisted plant identification.

## Changes
- Renamed application to **فَلاح (Falah)**.
- Ivory and forest green Botanical UI; Thmanyah font CDN preview with fallback.
- Fixed English button dimensions with explicit flex sizing.
- Updated service worker cache to `falah-v23`.
- Today, Garden, Identify, 18-entry encyclopedia, settings and backup retained.
- Compatible with localStorage `gc_state`; imports older `gc_plants` if no garden data.

## Important
- Thmanyah is loaded from an external CDN: font appearance is not guaranteed offline. Respect the font license.
- Gemini direct-browser BYOK is experimental and unsafe for production. Never use an unrestricted valuable key. Use Firebase AI Logic or backend for production.
- Offline identify is demo only; Gemini identification is not proof of edibility.
- Encyclopedia safety and propagation fields are not professionally verified. No push notifications or native APK/IPA.
- Back up local data before clearing browser site data.

## Deploy
Extract and upload all files to the root of your GitHub repository, commit, and enable GitHub Pages from the repository branch root.
