# Travel Companion — independent static edition

A standalone HTML, CSS and vanilla JavaScript website. No login, database, Cloudflare service, server API, or runtime framework is required. This is a separate export; the original ChatGPT Site has not been changed.

## Run and build
Use Node.js 20.19+ (or Node.js 22.12+) for the development tests.
- `npm ci` installs development test dependencies only.
- `npm run build` creates the self-contained website in `dist/`.
- `npm test` runs asset and DOM interaction checks.
- Preview with `python3 -m http.server 8080 --directory dist`, then open http://localhost:8080.
The build itself uses only Node's standard library. No environment variables or secrets are needed. A prebuilt dist folder is included.

## GitHub
Create an empty GitHub repository. From this extracted project directory:
```
git init
git add .
git commit -m "Add independent Travel Companion"
git branch -M main
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
git push -u origin main
```
The supplied .gitignore excludes node_modules, dist and local deployment state. No original repository credentials or private visitor records are included.

## Vercel
Import that GitHub repository in Vercel. Use framework **Other**, build command **npm run build**, and output directory **dist**. The included vercel.json specifies these settings. No functions, database integrations or environment variables are required. GitHub updates can trigger new deployments.
This package has not been uploaded to your GitHub account or deployed to Vercel.

## Update content
Edit src/journeys.json. Keep each journey id unique and stable. Update the starting point, destination, status, details and photos fields. To add a journey, copy an existing record and give it a new unique id. To remove one, remove its record.
Put new JPEG, PNG or WebP files in assets/photos and use relative paths such as assets/photos/my-stop.jpg in photos and image. Set imageAlt to a meaningful description. Preserve slot names outwardStop, landmark, returnStop and destination. Update both image and photos.destination if changing the destination card photo.
Edit src/index.html for static help/about text, src/app.js for interactions, and src/style.css for styling. Rebuild after editing. Update photo-manifest.json hashes/sizes when intentionally replacing exported images, then run tests. Route information must be checked with a trainer before use.

## Browser behaviour
Favourites and reading preferences use localStorage and stay in that browser only. Existing favourites on the original domain are not migrated. Progress uses sessionStorage. Printing, speech, timed reminders, expandable guidance and breathing remain client-side. Speech availability depends on browser/device voices. Reminders require the page to remain open; no background notifications or GPS tracking are added. Storage restrictions may prevent saving preferences/favourites.

## Administration and privacy
Owner authentication, management screens, creation/edit/delete APIs, upload APIs and database administration have been removed. Content changes now require editing source files and redeploying. The package includes only active shared journey content and referenced photos, not traveller plans, cookies, private favourites, credentials, deleted records or unused uploads.
Deploying this package publicly makes its included journey content and photographs public. The original Site's owner-only audience does not transfer to static hosting.

See CONVERSION-REPORT.md and photo-manifest.json for export results and verification limits.
