# Conversion report — 9 December 2026

## Source and preservation
Original Site: travel-companion-v1-1.ursulamartin05.chatgpt.site
Source commit inspected: 1adaf16618458c02b945c0ab0c4562fe54073cab.
No original source commits, database changes, deletions, access changes or deployments were performed for this conversion. Live content was read separately from the source snapshot.

## Content and photographs
- Two active journeys exported: Enniskillen Bus Station to South West College Erne Campus; Enniskillen Bus Station to South West Acute Hospital.
- Eight referenced D1 photographs exported: 4 per journey, 4,685,139 total bytes. Images remain PNG files without resizing or recompression.
- The existing readPhoto endpoint reads photo_chunks ordered by sequence, joins the binary buffers and verifies length against photo_files.size. Its responses supplied the reconstructed originals.
- Every downloaded image decoded successfully and matched its live D1 metadata byte size. SHA-256 hashes, original source paths and filenames are recorded in photo-manifest.json.
- The database contains nine image rows plus one non-image initialisation marker. One superseded hospital-landmark upload is unreferenced and intentionally excluded from this public package to avoid publishing unused content. No claim is made that this is a complete private database backup.
- The deleted Breandrum route is excluded. No private traveller plans or visitor favourites were exported.
- Captions, alt text and journey/slot associations are retained.
- Direct database row inspection truncated a long journey field. The complete catalogue was therefore exported from the existing read-only /api/journeys endpoint, not from truncated tool output.

## Preserved
Original layout and CSS; responsive navigation; journey filters; saved journeys (now localStorage); outward/return guides; step navigation and progress; collapsed guidance; photos; printing; read-aloud controls; help/about dialogs; reading preferences; time-based reminders; confidence advice and breathing animation including reduced-motion behaviour.
The source contains no separate gallery or before-and-after slider, so none was added or claimed as migrated.

## Removed/replaced
Cloudflare Worker, D1 access, Drizzle, server endpoints, owner identity/sign-in, administrative forms, photo uploads and source-host deployment bindings.
JSON content is compiled into app.js by a dependency-free Node build. Assets use local relative paths. The running site makes no API or data fetch requests.
Administrative changes are made in source and redeployed. Original-domain saved journeys are not transferred.

## Verification and limits
Build, JavaScript syntax, image decoding/size/hash checks, local image references and automated DOM interaction checks are included/performed.
Browser preview infrastructure was unavailable; actual device visual comparison, browser speech output and print-dialog appearance were not verified. Automated DOM tests are not a complete accessibility audit.
External information links remain as supplied; destination availability and current transport information are not guaranteed. No live timetable accuracy claim is made.
Vercel/GitHub deployment is prepared, not performed. No account or repository destination was supplied.
