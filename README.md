# Md. Nur-E-Alam — Engineering Portfolio V6

A static, responsive personal portfolio built with HTML, CSS and vanilla JavaScript. No package manager, build step or backend is required. Version 6 updates the navbar to display the full name without the initials mark, removes the implementation credit from the footer, and emphasizes read-only SSH-based network monitoring without SNMP. Version 5 added Fiber@Home employment history, custom software services, on-premises/cloud deployment options and direct email, phone and WhatsApp contacts. It retains the career timeline and both completed degrees, with four credential cards covering the three-course BUET CNAP program, Cisco ENSA course, CCEP exam and log analysis course. The original Red Team Leaders PDFs and issuer verification links are included. Employment and education information is owner-provided; specific job duties, graduation dates, and credential claims have not been invented.

## Preview locally

Open `index.html` in your browser after extracting the archive. Alternatively, run `python -m http.server 8000` in this directory and visit `http://localhost:8000`.

## Add your portrait

Replace the existing placeholder JPEG with your own photograph in `assets/` as **profile-photo.jpg** (JPEG format). The site will automatically show it instead of the initials placeholder. Before publishing, use a copy of the photo with EXIF/location metadata removed. No other changes are needed. The project illustrations are conceptual graphics, not real application screenshots.

## Publish on GitHub Pages

1. Sign in at https://github.com and create a **public** repository named `nurealam2021.github.io` (assuming it does not already exist). If it exists, review its contents before making changes; do not overwrite an existing site unintentionally.
2. Upload the contents of this folder, including `assets`, `index.html`, `styles.css`, `script.js`, `.nojekyll` and `README.md`, at the root of the repository. Commit to `main`.
3. Go to repository Settings → Pages → Build and deployment → Source → Deploy from a branch. Choose `main`, `/ (root)`, then Save.
4. Check the Pages deployment status and use the published URL once deployment succeeds: https://nurealam2021.github.io/.

## Review before publishing

Confirm the professional description, degree, skills and permission to publicly name the projects. The owner supplied and requested public display of an email address and phone/WhatsApp number. They will be visible to visitors and search engines; remove them from index.html before publishing if you change your mind. No confidential screenshots, customer data or server credentials have been included. The 2024 dates for Fiber@Home and Bangladesh Specialized Hospital may overlap; confirm the employment dates before publishing. Service features are customizable offerings, not claims about completed customer installations.

## Credentials

Certificate images and the two original Red Team Leaders PDFs are in `assets/certificates/`. The CCEP and Log Analysis preview images are rendered from their original PDFs, which remain unchanged. Their public cards use the owner-provided dashboard pass/completion dates, with the printed PDF issuance dates separately labeled (one day earlier). The BUET CNAP full-program certificate is included as the original image, together with the previously supplied Cisco ENSA certificate. Grades are displayed exactly as printed. Both are training completion credentials, not proof of passing the separate Cisco CCNA exam. The issuer links are reproduced as supplied, not independently authenticated. Review all documents and public disclosure permissions before publishing.

For an existing GitHub Pages deployment, replace the old website files with V6 contents, including the certificates directory. Keep your own `assets/profile-photo.jpg` if you already replaced the placeholder.

## Portfolio V7 — premium interactive development
Development branch: `portfolio-v7`. Production remains on `main` until acceptance.
- Responsive layout refinements, glass-effect sticky navigation, active section and scroll progress.
- Motion-enhanced cards and an illustrative SSH network topology (not live data).
- Keyboard-accessible native certificate viewer, zoom and original links.
- Direct profile photograph, existing social preview metadata, credentials and contact information preserved.
- CSS/JS asset URLs versioned for this release; increment on future changes.
- No additional libraries or backend.

Preview using `Start-Process .\index.html` on Windows, or a local static server.
Acceptance: test 320, 375, 768, 1024 and 1440px; no horizontal page scroll; mobile menu opens/closes; theme persists; project filters and details work; certificate viewer opens, zooms and closes with Escape; PDFs and verification links open; WhatsApp, email and phone links work; reduced motion preference respected. Review both themes. Merge only after browser acceptance.

## V7.1 — technical ambient animation
- Inline SVG circuit traces, software symbols, network nodes and moving data packets in the hero and selected work sections; a restrained page-wide background texture.
- Responsive mobile simplification and independent light-theme styling. No external libraries, canvas, timers or network requests.
- Hero animation toggle remembers the user's choice. OS reduced-motion settings override it; off-screen and hidden-tab animations stop.
- Existing content, photo, Open Graph data, certificates, contact links, project filters and V7 interactions remain unchanged.
- CSS and JS URLs now use version 7.1.0. Preview in browser before merging. Verify visible packet movement, toggle pause/resume and persistence after refresh, mobile scrolling, light theme, reduced motion and navigation/credential regression checks.

## V7.2 — continuous enterprise circuit background
Supersedes the V7.1 local hero and project background layers. One fixed decorative viewport layer spans the entire portfolio with flowing circuit packets, connected nodes, and slowly scrolling binary/hexadecimal and software-themed code streams. The displayed code and signals are illustrative, not real machine activity or network telemetry. Desktop and mobile use separate SVG layouts; content cards stay opaque and section surfaces translucent. The motion control is now in the persistent quick-action group beside WhatsApp, with its existing saved preference, reduced-motion override and hidden-tab pause. No external dependencies. CSS/JS version: 7.2.0.
Acceptance: scroll from hero through footer in both themes; verify continuous background, contrast, no horizontal overflow, motion toggle, mobile view, and all existing interactions.

## V7.3 — accessible motion control and enterprise glass
Fixes the disabled Motion off (system) button. On first use the OS reduced-motion preference is respected; the visitor can explicitly enable or pause the decorative background, and the choice persists when browser storage is available. Other page animations still obey OS reduced motion. Hidden tabs pause motion. Glass gradients, subtle borders, restrained blur, opaque fallbacks, separate light/dark tokens and reduced mobile blur update the existing content surfaces without changing portfolio text, links or layout. CSS/JS version: 7.3.0.
Browser acceptance: with reduced motion on, confirm Enable motion is clickable and starts the circuit/code background; pause, refresh, and test the saved choice. Repeat in both themes and narrow viewports. Review text contrast and scrolling performance.

## V7.4 — calm foreground-first color system
Continuous motion uses desaturated steel-blue circuits and signals instead of competing with foreground lime/green accents. A responsive gradient mask quiets the central reading field while preserving movement around the edges. Higher-opacity frosted glass panels, clearer slate text colors, controlled borders and subdued shadows improve separation in both themes. Forced-colors mode suppresses decorative motion. Existing V7.3 motion controls and saved preference are unchanged. CSS version: 7.4.0; unchanged JS remains 7.3.0.
Review both themes at desktop and mobile sizes with motion on; verify reading comfort, card separation, navigation, links and the motion toggle.

## V7.5 — dynamic hero
Place up to eight browser-compatible photographs in `assets/pic1.jpg` through `assets/pic8.jpg` (lowercase names). Convert HEIC images to JPEG; changing the extension alone does not convert the file. The original profile photograph remains the static fallback, including for social sharing. The slideshow checks numbered JPEGs in order, skips unavailable files, and loads the next photo on demand. Eight slogans rotate every five seconds, photos approximately every six seconds once loaded. Motion control, reduced-motion settings, hidden-tab and off-screen pausing are respected. The existing V7.4.3 background, colors, skills, cards, and assets are unchanged. CSS/JS cache version: 7.5.0.
For local acceptance, check all eight photos, missing-file fallback, slogan changes, layout stability, both themes, mobile, motion toggle, and tab visibility. Commit only intended public photos; review privacy/metadata before pushing.

## V7.5.2 — typewriter hero slogans
All eight slogans retain their original wording, line breaks and accent colors. A typewriter sequence reveals characters at 65 ms, holds the complete slogan for 2.3 seconds, erases at 35 ms, and briefly pauses before typing the next. Invisible glyphs reserve the full heading geometry; the accessible heading exposes complete slogans, not keystrokes. Pause motion or leave the hero and the complete current slogan is restored. Existing photo slideshow timing is unchanged. CSS/JS version: 7.5.2.
