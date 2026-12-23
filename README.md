# Ajay Pujari — Personal Portfolio

A single-page portfolio for **Ajay Pujari**, AI, Data Science & Full-Stack Automation Engineer and B.Tech Data Science student at RGMCET.

Built with semantic HTML, self-hosted fonts, hand-written CSS and vanilla JavaScript. There is no framework, no build step, no package manager and no tracker.

---

## Preview locally

Open `index.html` directly, or serve the folder (recommended so the résumé opens and clipboard works exactly as deployed):

```powershell
cd C:\Users\HI\Downloads\ajay-pujari-portfolio
python -m http.server 8000
# open http://localhost:8000/
```

Any static host will do — the site uses relative paths everywhere except the canonical / social URLs.

---

## What is included

| Area | Highlights |
|---|---|
| **Identity & hero** | Real portrait with ambient aura, concise positioning, **View résumé** (opens the PDF in a new tab), GitHub / LinkedIn / email links, availability line |
| **About** | Short bio, quick-profile card and a **Languages** panel — Telugu, English, Kannada (Intermediate) and Hindi (Beginner) |
| **Skills** | Verified tools only, grouped as Programming, AI/ML & Analytics, Frontend, Backend, Databases, Automation/Cloud/Developer tools |
| **Projects** | 4 GitHub-hosted projects only: 2 featured, screenshot-backed builds (Insurance Policy Renewal Prediction System, KisanVoice) + 2 compact builds (Placement Eligibility Validator, Hostel Visitor Tracker), filterable by category, each with a native `<dialog>` detail view |
| **Experience** | RANE (Madras) traineeship and MLSA Core Lead, plus verified hackathon / finale participation line |
| **Education** | B.Tech Data Science (RGMCET) and Diploma in Computer Engineering (Government Polytechnic, Dharmavaram) — 2 cards |
| **Certifications** | 6 featured credentials with verification links or issuer ID, public Credly / Accredible wallet links, and a ledger of additional verified training and internships |
| **Contact** | Direct links, copy-email, and a validated contact form that opens the visitor's email app with the message pre-filled |
| **Interaction** | Dark + light themes with saved preference, scroll progress, scrollspy nav, mobile menu with focus trap, reveal animations, project filters, reduced-motion support, print styles, 404 page, JSON-LD, Open Graph / Twitter cards, sitemap, robots, web manifest |

No fake testimonials, metrics, employers, awards or certificates were invented. See `CONTENT_INVENTORY.md` for every source used, the certification verification notes and the missing-info checklist.

### Project links used on the site

All four listed projects have a public GitHub repository:

- **Insurance Policy Renewal Prediction System** — GitHub `https://github.com/Ajay-Pujari/insurance-renewal-prediction` · live demo `https://insurance-renewal-2ppi.onrender.com/dashboard` (opens at the login screen; demo credentials are available on request)
- **KisanVoice** — GitHub `https://github.com/Ajay-Pujari/KisanVoice` · live demo `https://kisanvoice-cyrd.onrender.com` (use Farmer ID `demo` on the sign-in screen; no password)
- **Placement Eligibility Validator** — GitHub `https://github.com/Ajay-Pujari/Placement-Eligibility-Validator` (UiPath RPA + Excel)
- **Hostel Visitor Tracker** — GitHub `https://github.com/Ajay-Pujari/hostel-visitor-tracker` (Java, file-based storage)

Both Render demos run on free hosting and may take a moment to wake up. Credential wallets: Credly `https://www.credly.com/users/ajay_pujari` · Accredible `https://www.credential.net/profile/ajaypujari/wallet`.

### Deliberately not shown

- **RINEX Campus Ambassador** — removed at the owner's request from Experience, timeline, copy and docs.
- **SSC (ZP High School)** — removed from Education, copy and JSON-LD `alumniOf`.
- **AI-Powered Resume Screening System, Anti-Sleep Alarm & Anti-Accident Vehicle, Fire Fighting Robot, Pen Flow** — removed because none has a matching public GitHub repository.
- **Unpublished academic project** — removed earlier at the owner's request because it was never pushed; do not re-add it.
- **Other public repos** (`Chat-Bot`, `Email-Automation`, `UniversityAdmissionProcessingCenter`, `hospital-readmission-risk-predictor`) exist on GitHub but were not requested for inclusion; forks are never listed as original work.

---

## Folder structure

```text
ajay-pujari-portfolio/
├─ index.html                  All page content and project <template> modals
├─ 404.html                    Styled not-found page
├─ README.md                   This file
├─ CONTENT_INVENTORY.md        Sources, verified facts, certification inventory and missing-info checklist
├─ robots.txt                  Crawler rules + sitemap URL
├─ sitemap.xml                 Single-URL sitemap
├─ site.webmanifest            PWA metadata
├─ .nojekyll                   Tells GitHub Pages to serve files as-is
└─ assets/
   ├─ css/styles.css           Design tokens, layout, components, responsive + print
   ├─ js/app.js                Theme, menu, scrollspy, filters, modal, form, copy
   ├─ fonts/                   4 self-hosted WOFF2 files
   ├─ docs/Ajay_Pujari_Resume.pdf
   └─ img/
      ├─ ajay-pujari-portrait-640.webp / -900.webp / -900.jpg
      ├─ apple-touch-icon.png, favicon.svg, og-image.jpg
      └─ projects/
         ├─ insurance-renewal-dashboard.webp
         └─ kisanvoice-dashboard.webp
```

Both featured cards use real screenshots captured from the projects themselves. No schematic previews or borrowed images are used.

---

## Editing guide

### 1. Text and projects — `index.html`

Sections are marked with banner comments (`HERO`, `ABOUT`, `SKILLS`, `PROJECTS`, `EXPERIENCE`, `EDUCATION`, `CERTIFICATIONS`, `CONTACT`).

- **Project details:** each `.project-item` contains a hidden `<template>` holding its modal markup. Edit the text there — the modal copies that template when a visitor opens it.
- **Filter categories:** each project has `data-tags="ml fullstack"` (space-separated). Supported tags: `ml`, `fullstack`, `automation`. Update the matching button's `<span data-count="…">` when projects change. The JS updates the visible count and live-region text on click.
- **Only GitHub-hosted projects:** add a project only if it has a public repository; link the repo from both the card and its modal.
- **Featured media:** each featured card has a `.feature-shot` with a `.browser-chrome` URL bar and a screenshot. If a demo URL changes, update the URL bar text, the fineprint, the modal links and the JSON-LD in the same edit.
- **Project count:** the "More on GitHub" header carries a static count (`02 projects`) and the filter buttons carry static counts (`04 / 02 / 03 / 01`). Keep both in sync with the `.project-item` elements.
- **Languages:** the About section's `.lang-panel` lists the four languages and proficiency levels; keep the JSON-LD `knowsLanguage` list in step.
- **Only verified content:** awards, rankings and outcomes that are not evidenced are left out. Participation certificates are described as participation, never as wins.

### 2. Certifications — `index.html`

The section has three parts:

1. **Wallet links** (`.cred-verify`) — public Credly and Accredible wallets. These counts (10 badges, 3 credentials) match the public profiles at the time of writing.
2. **Featured cards** (`.cred-grid` → `.cred-card`) — six strong credentials, each with issuer, title, a one-line factual note, month/year and either a verification link or the issuer-issued ID. Card marks (`.cred-mark`) are short text monograms, not copied logos.
3. **Ledger** (`.cred-ledger` → `.cred-group`) — additional verified training, internships and badges. Training badges and course completions are deliberately separated from professional certifications.

When adding or removing a credential:

- Add/remove its `.cred-card` (and its reveal delay if needed) and update the ledger if it is only summarised there.
- Keep the distinction between professional certifications, skills/training badges, and course completions.
- Update the JSON-LD `hasCredential` list in `<head>` for the headline credentials.
- Update the inventory in `CONTENT_INVENTORY.md` with the source and date checked.
- Do not add a "Verify" link unless the URL actually opens the issuer's verification page for that credential.

### 3. Colours, type and spacing — `assets/css/styles.css`

All design tokens live in `:root` (dark) and `[data-theme="light"]` at the top of the file.

| Token | Purpose |
|---|---|
| `--bg`, `--bg-2`, `--bg-3` | Page and layered backgrounds |
| `--text`, `--text-2`, `--muted` | Text hierarchy |
| `--accent` | Graphic lime (buttons, markers, active states) |
| `--accent-text` | Accessible accent for text on the current theme |
| `--grad-a`, `--grad-b` | Gradient stops for display titles and primary buttons |
| `--line`, `--line-2` | Hairline borders |
| `--font-display`, `--font-sans`, `--font-mono` | Instrument Serif, Manrope, JetBrains Mono |
| `--container`, `--gutter` | Page width and horizontal padding |

Fonts are self-hosted in `assets/fonts/`; update the `@font-face` rules only if you replace the files.

### 4. Preferences and behaviour — `assets/js/app.js`

- **Default theme:** dark. The inline script in `<head>` reads `localStorage["ap-theme"]` before first paint to avoid flashing. Change the default in `index.html` (inline script) and the `data-theme="dark"` attribute on `<html>` if you prefer light-first.
- **Résumé:** both the hero button (`View résumé`) and the mobile-menu link open `assets/docs/Ajay_Pujari_Resume.pdf` in a new tab with `rel="noopener noreferrer"`. There is no `download` attribute anywhere.
- **Contact form:** there is no backend. On valid submit it builds a `mailto:` to `ajaypujari170@gmail.com` and opens the visitor's mail app. To use a real form service (Formspree, Basin, etc.), change the submit handler in `app.js` and update the fine-print note in `index.html`.
- **Project modal:** uses the native `<dialog>` element, so Escape, focus handling and the top layer are browser-native. Keep each template's heading class `modal-title` — the script assigns it `id="modalTitle"` for the dialog label.
- **Clipboard:** uses `navigator.clipboard` with a `document.execCommand("copy")` fallback for non-secure or older contexts.

### 5. Replace assets

| To replace | File(s) |
|---|---|
| Hero portrait | `assets/img/ajay-pujari-portrait-640.webp`, `-900.webp`, `-900.jpg` (4:5 crop, ideally ≤ 100 KB) |
| Résumé | `assets/docs/Ajay_Pujari_Resume.pdf` (keep the filename or update both `href` references) |
| Project screenshots | `assets/img/projects/*.webp` (16:10, ~1400 px wide); alt text lives in `index.html` |
| Social share image | `assets/img/og-image.jpg` (1200 × 630) |
| Favicon | `assets/img/favicon.svg` and `assets/img/apple-touch-icon.png` |

> Note: the currently linked PDF is the owner's existing résumé. It still lists SSC (ZP High School) and older project names, and does not list the four languages. Replace the PDF if you want the document to mirror the page exactly.

---

## Live URL & custom domain

The site is published from `https://github.com/Ajay-Pujari/PORTFOLIO` as a GitHub Pages **project site**:

```text
https://ajay-pujari.github.io/PORTFOLIO/
```

Those URLs are what the `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`/`image`, `robots.txt` and `sitemap.xml` point to, and `404.html` loads its assets from `/PORTFOLIO/…`.

If you later rename the repository to `Ajay-Pujari.github.io` (a user site served at the root) or attach a custom domain, update **all** of these:

1. `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image` and the JSON-LD `url`, `image` in the `<head>` of `index.html`.
2. `Sitemap:` in `robots.txt`.
3. `<loc>` in `sitemap.xml`.
4. The `/PORTFOLIO/` paths in `404.html`.

---

## Deploying to GitHub Pages

The repository already exists and `main` is connected. One-time setup:

1. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
2. Wait 1–2 minutes for the Pages build, then open `https://ajay-pujari.github.io/PORTFOLIO/` and hard-refresh (`Ctrl+F5`).

Every later update is just:

```powershell
git add -A
git commit -m "Update portfolio"
git push
```

Pages rebuilds automatically on each push to `main`. No GitHub Actions workflow file is required — the site is entirely static and `.nojekyll` keeps the `assets/` folder untouched.

---

## Adding missing details (checklist)

Everything below was missing, unpublished or unverified at the time of the last content pass. None of it is invented on the site.

- [ ] **MLSA Core Lead** — start/end dates (currently omitted) and any specific activities worth naming.
- [ ] **RANE (Madras)** — the résumé only states "Completed a five-month internship as a trainee". Add team, tools or responsibilities if you want them shown.
- [ ] **KisanVoice status** — the repository shows a working prototype and the live demo is up, while the résumé describes it as a concept/planned project. Confirm the final status wording you want (the site uses "Prototype").
- [ ] **Insurance live demo credentials** — the dashboard requires login; the site says "ask me for demo credentials". Add demo credentials only if you are comfortable making them public.
- [ ] **DataCamp verification URL** — the DataCamp certificate shows credential ID `DSA0016911308947`; the card shows the ID because no public verification page was confirmed.
- [ ] **Other public repos** — `Chat-Bot`, `Email-Automation`, `UniversityAdmissionProcessingCenter`, `hospital-readmission-risk-predictor`. Add them only if you want them shown (and only with details their files/READMEs support).
- [ ] **Résumé PDF** — replace it if you want the document to drop SSC and the older project list and include the four languages.
- [ ] **Awards, outcomes and publications** — only participation is verified for the GenAI Open Agent Hackathon and Scaler × Flow India Runs on Voice Grand Finale; no awards, rankings or outcomes are claimed. Add them only with evidence.
- [ ] **Final domain** — if you attach a custom domain or rename the repo to `Ajay-Pujari.github.io`, update the URLs listed under "Live URL & custom domain" in README.
- [ ] **Credential wallet counts** — Credly (10 badges) and Accredible (3 credentials) were re-checked on 23 Dec 2026; re-check before publishing if more credentials are added.
- [ ] **Contact form delivery** — not applicable today (it opens the visitor's email app via `mailto:`). If you later want server-side delivery, add a form endpoint and update the submit handler.

Phone number: present in the résumé PDF, intentionally **not** printed anywhere on the public page. If you want it removed from the linked résumé too, replace the PDF.

---

## Accessibility & performance notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip link, single `h1`, logical heading order.
- Visible `:focus-visible` outlines, keyboard-operable menu / filters / dialog, focus return after closing the dialog or menu, live regions for filter & form status.
- Native `<dialog>` focus containment and Escape handling.
- Full `prefers-reduced-motion` path: loader hidden, reveals shown immediately, marquee, aura, spark and micro-animations stopped, smooth scrolling disabled.
- Works without JavaScript for reading: `.js` gates all reveal-hiding rules; the loader fades by CSS animation; all links and anchors remain usable.
- No third-party requests, no fonts loaded from Google, no analytics, no cookies, no images larger than needed. Portrait is served as WebP with a JPEG fallback; below-the-fold screenshots are lazy-loaded with explicit dimensions.
- Dark and light themes meet contrast targets for body text and accent text; the lime accent is used as a fill with dark ink, and the deeper olive `--accent-text` is used for text on the light theme.

Tested locally with Chromium (Edge) at 1440 × 900, 768 × 1024 and 390 × 844, dark and light themes, keyboard navigation, reduced motion and JavaScript-disabled modes. The current Playwright suite runs **130 checks and passes 130/130**, covering asset loading, anchors, external-link safety, the View résumé button, the four languages, the two education cards, JSON-LD, project filters and counts, modal behaviour for the featured and compact projects, the contact form, copy-to-clipboard, mobile menu focus trap, tablet layout, the certifications section and absence of the removed content.

---

## Content sources

See `CONTENT_INVENTORY.md` for the full source list, certification verification log, project evidence and design rationale.

## Ownership

All content belongs to Ajay Pujari. The visual design and code in this folder were created for this portfolio; no third-party template was used.
