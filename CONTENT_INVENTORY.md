# Content Inventory & Research Notes

Every claim on the site should trace back to one of the sources below. Last content pass: **23 December 2026** — concise copy rewrite, visual refresh, projects reduced to GitHub-hosted repositories only, RINEX Campus Ambassador and SSC removed, languages added and the résumé button switched to **View résumé**.

## 1. Sources reviewed

| Source | What it gave us |
|---|---|
| `C:\Users\HI\Downloads\Ajay_Pujari_Resume.pdf` | Identity, summary, experience, education and skills. Byte-identical to `assets/docs/Ajay_Pujari_Resume.pdf` in the site. (The PDF itself still lists SSC and older projects; see Missing information.) |
| `https://github.com/Ajay-Pujari` + GitHub REST API (re-checked 23 Dec 2026) | Public repositories, languages, repo URLs, timestamps, folder contents |
| READMEs and file trees of the public project repositories | Verified project features, tech stacks, live demo URLs, limitations |
| `Kisan Voice.pdf` (pitch deck, 2026) | KisanVoice product direction, safety model, live demo URL |
| `profile_photo_under_1mb.jpg` / attached portrait | Hero portrait |
| Reference portfolio: `charan-teja-chinni.github.io/charan-portfolio/` | Layout/UX benchmark only — **not** a content source for Ajay |
| Live product pages on Render (re-checked 23 Dec 2026) | KisanVoice sign-in screen confirms **Farmer ID `demo`** (no password); Insurance `/dashboard` opens the **login screen** (demo credentials are not published; the repo README says to ask the author). Authentic dashboard screenshots for both projects. |
| Credly profile — `https://www.credly.com/users/ajay_pujari` | 10 badges total: 9 Credly-issued badges + 1 "Other" (emulated Oracle badge). Titles, issuers and issue dates verified from the rendered profile and public badge pages. |
| Accredible / Credential.net wallet — `https://www.credential.net/profile/ajaypujari/wallet` | 3 credentials: Snowflake University Platform Skills Badge (31 Aug 2026), Hands-On Essentials: Data Warehousing Workshop (20 Dec 2025), UiPath Academic Alliance Student Automation Developer Associate (9 Dec 2025). |
| Oracle certification pages — `catalog-education.oracle.com` share badge + `oracle ScoreReport.pdf` | Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate, exam 1Z0-1122-25, 19 Oct 2025; score 95%, pass mark 65%; valid through 19 Oct 2027. |
| `Certificates.zip` (extracted to a temp folder; 62 files) | 35 AWS Skill Builder completion certificates; 4 AICTE–EduSkills virtual internship certificates; 3 NPTEL certificates; DataCamp certificate; Oracle certificate + score report; Forage job-simulation certificate; Simplilearn certificates; UiPath learning-plan diploma; Snowflake Ascent certificate; hackathon/finale participation certificates; AWS Academy, MongoDB and IBM PDFs. |
| Owner's instructions (23 Dec 2026, this pass) | Shorten all copy; show only GitHub-hosted projects; remove RINEX Campus Ambassador and SSC; add spoken languages and levels; change "Download résumé" to "View résumé"; make the UI more attractive. |

Notes:

- LinkedIn returned an auth wall (HTTP 999) and was not scraped. LinkedIn is linked only through the URL provided by Ajay. `g.dev/ajay_pujari` was not usable as a public data source.
- `Certificates.zip` also contained an unrelated older `Resume.pdf` with a different email/phone. It was ignored and is not published or referenced anywhere on the site.
- AWS Academy Graduate training badges (Data Engineering, ML Foundations, ML for NLP, Generative AI Foundations) are **training badges**, not proctored professional certifications. The site keeps them separate from professional certifications.
- RINEX Campus Ambassador evidence (certificate issued 15 Nov 2025, ID `CA24-RNX1-12703`) and SSC evidence (ZP High School, RG Nagar, Adoni, BSEAP, 2022, 83/100) exist in the source documents but are **deliberately not shown** on the site at the owner's request.

## 2. Verified profile

- **Name:** Ajay Pujari
- **Positioning (client-supplied):** AI, Data Science & Full-Stack Automation Engineer
- **Current status:** B.Tech Data Science student, Rajeev Gandhi Memorial College of Engineering and Technology (RGMCET), Nandyal — 2025–2028, CGPA 7.1/10
- **Prior education shown:** Diploma in Computer Engineering, Government Polytechnic, Dharmavaram — 2025, 76/100
- **Education removed from the site:** SSC, ZP High School, RG Nagar, Adoni (BSEAP) — 2022, 83/100. Not shown in the Education grid, copy or JSON-LD.
- **Location shown:** Andhra Pradesh, India (résumé lists Kurnool; GitHub lists Nandyal; the site keeps the state-level location)
- **Email:** ajaypujari170@gmail.com
- **GitHub:** https://github.com/Ajay-Pujari
- **LinkedIn:** https://www.linkedin.com/in/ajay-pujari-55913b378
- **Credly wallet:** https://www.credly.com/users/ajay_pujari (verified live; redirects to `/badges/credly`)
- **Accredible wallet:** https://www.credential.net/profile/ajaypujari/wallet (verified live)
- **Spoken languages (owner-supplied, this pass):** Telugu — Intermediate; English — Intermediate; Kannada — Intermediate; Hindi — Beginner. Shown in the About → Languages panel and in JSON-LD `knowsLanguage`.

## 3. Experience & involvement (verified)

| Organisation | Role / type | Dates | Evidence |
|---|---|---|---|
| RANE (Madras), Mysore | Trainee (internship) | Jul 2024 – Nov 2024 | Résumé: "Completed a five-month internship as a trainee" |
| Microsoft Learn Student Ambassadors (MLSA), RGMCET | Core Lead | Not provided | Résumé: "Supported student learning and community activities at the college" |
| RINEX · Campus Ambassador Program, RGMCET | Campus Ambassador | Oct 2025 – Nov 2025 | **Removed at owner's request** — not in the timeline, copy, JSON-LD or tests |

Also listed as **participation only** (no outcomes or awards claimed):

- GenAI Open Agent Hackathon (GENAI.WORKS) — 22–27 Oct 2026, certificate of participation.
- Scaler × Flow India Runs on Voice Grand Finale — 13 Dec 2026, certificate of participation.

No other internships, awards, or leadership roles were provided and none were invented.

## 4. Projects

Only repositories that exist publicly on GitHub are listed. Total **4**.

### Featured on the site (2)

| Project | Status label | Stack | Links | Notes |
|---|---|---|---|---|
| Insurance Policy Renewal Prediction System | Deployed prototype | Python, Flask, SQLAlchemy, SQLite, scikit-learn, pandas, Chart.js, JWT | [GitHub](https://github.com/Ajay-Pujari/insurance-renewal-prediction) · [Live demo](https://insurance-renewal-2ppi.onrender.com/dashboard) | Features, synthetic-data caveat and demo login note verified from repo README. The dashboard opens at a login screen; demo credentials are available on request and are not published. Screenshot from the repo's dashboard docs and checked against the live UI. |
| KisanVoice — Voice-First Farming Assistant | Prototype | React (Vite), FastAPI, Supabase, Docker, OpenAI API, BHASHINI | [GitHub](https://github.com/Ajay-Pujari/KisanVoice) · [Live demo](https://kisanvoice-cyrd.onrender.com) | Repo README and deck confirm prototype features and the `demo` sign-in. The site uses "Prototype" and notes that unkeyed integrations show labelled sample data. Screenshot captured from the live app. Live page re-checked 23 Dec 2026: "Demo account: use Farmer ID demo (Ravi Kumar, Guntur)". |

### Compact "More on GitHub" builds (2)

| Project | Category / tags | Status | Verified details | Links |
|---|---|---|---|---|
| Placement Eligibility Validator | Automation (`automation`) · UiPath | Public repository | GitHub repo `Placement-Eligibility-Validator`: UiPath Studio project (`project.json`, Studio 26.0.195.0; UiPath.Excel.Activities 3.5.1, UiPath.MicrosoftOffice365.Activities 3.9.11, UiPath.System.Activities 26.6.0); `Inputs/Students_Dataset.xlsx`, `Inputs/eligibility criteria.xlsx`; `Outputs/PlacementReport.xlsx`, `Outputs/Execution_Log.txt`; `Demo/` screenshots; `README.docx`. README.docx verified: reads the `Students` sheet (Student ID, Name, Department, CGPA, Backlogs, Attendance); eligible when CGPA ≥ 6.5, Backlogs ≤ 1 and Attendance ≥ 70%; missing/malformed records flagged invalid; reports for eligible / not eligible / invalid plus department-wise statistics; logs execution. | [GitHub](https://github.com/Ajay-Pujari/Placement-Eligibility-Validator) |
| Hostel Visitor Tracker | Full-stack (`fullstack`) · Java | Public repository | GitHub repo `hostel-visitor-tracker`: Java application with file-based storage; `Visitor`, `VisitFileStorage`, `StayDurationCalculator`, `VisitorListViewer` store visitor details, list entries and calculate stay duration. | [GitHub](https://github.com/Ajay-Pujari/hostel-visitor-tracker) |

Filter counts shown in the filter bar: **All 4 · AI & ML 2 · Full-stack 3 · Automation 1** (the Hardware filter was removed with the projects that used it). Counts are checked against the `data-tags` of all four `.project-item` elements by the Playwright suite.

### Removed at owner's request

- **RINEX Campus Ambassador** — removed from Experience/timeline, copy, README, inventory and tests.
- **SSC (ZP High School)** — removed from Education/copy, README, inventory, JSON-LD `alumniOf` and tests.
- **AI-Powered Resume Screening System, Anti-Sleep Alarm & Anti-Accident Vehicle, Fire Fighting Robot, Pen Flow** — removed because no matching public GitHub repository exists for any of them.
- **Unpublished academic project (Production Scheduling Optimization System)** — removed earlier because it was never pushed. Do not re-add it without explicit confirmation.

### Other public repositories (not listed as projects)

Current public non-fork repositories re-checked 23 Dec 2026: `Chat-Bot` (UiPath, `Main.xaml`), `Email-Automation` (UiPath, `Main.xaml`), `UniversityAdmissionProcessingCenter` (UiPath, `Data/Logs/Output`, one-line README), `hospital-readmission-risk-predictor` (Java, empty README). They exist on GitHub but were not requested for inclusion; none is described on the site. Forks (`skills`, `ffmpeg-skill`, `ghost-editor`, `agentic-awesome-skills`, `build-your-own-x`, `freellmapi`) are other people's projects and are never listed as original work.

## 5. Certifications inventory (verified 23 Dec 2026)

### Featured credential cards (6)

| Credential | Issuer | Date | Verification used on site |
|---|---|---|---|
| Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate (1Z0-1122-25) | Oracle | 19 Oct 2025; valid through 19 Oct 2027 | Score report: 95% (pass 65%). Public Oracle catalog share-badge link. |
| MongoDB Associate Developer | MongoDB | 17 Apr 2026 | Public Credly badge page. |
| Associate Data Scientist | DataCamp | 20 Feb 2026 | Certificate PDF in the zip; credential ID `DSA0016911308947`. No public verification URL confirmed. |
| Snowflake University Platform Skills Badge | Snowflake | 31 Aug 2026 | Public Accredible (Credential.net) page. |
| UiPath Academic Alliance Student Automation Developer Associate | UiPath | 9 Dec 2025 | Public Accredible page. Card also notes the separate Automation Developer Associate Training learning-plan diploma dated 7 Oct 2026. |
| AWS Academy Graduate – Data Engineering – Training Badge | Amazon Web Services | 15 Mar 2026 | Public Credly badge page; certificate lists 40 hours. |

### Ledger (also verified)

| Group | Items and evidence |
|---|---|
| AWS Academy & AWS Skill Builder | Machine Learning Foundations (30 Jun 2026, 20 h), Machine Learning for Natural Language Processing (30 Jun 2026, 20 h), Generative AI Foundations (30 Jun 2026, 12 h) — all AWS Academy Graduate training badges on Credly; AWS Educate Introduction to Generative AI – Training Badge (9 Jul 2026, Credly); **35 AWS Skill Builder course completion certificates** dated Sep–Oct 2026, including AWS Technical Essentials and Generative AI for Executives (PDFs in zip). |
| AICTE–EduSkills | Four Virtual Internship certificates, all **Grade O**: AI–ML (8 weeks, Apr–Jun 2026), Data Engineering (10 weeks, Jan–Mar 2026), Gen AI (8 weeks, Jun–Aug 2026), Cloud Business Application (8 weeks, Aug–Oct 2026). Verified from the certificate PDFs. |
| NPTEL | Introduction to Internet of Things — **Elite**, 75% (Jan–Apr 2026); Soft Skills — **Elite**, 78%; Data Analytics with Python — 55%, no Elite badge (Jan–Apr 2026). Each 12-week / 4 credits, verified from certificate PDFs. |
| Google Cloud · Microsoft · IBM | Google Cloud — Create Your First Gemini Application (13 Jul 2026); Microsoft — AI Skills Fest 2026 (Jun 2026); IBM SkillsBuild — Cybersecurity Fundamentals (18 Dec 2025). All public on Credly. |
| Snowflake | Hands-On Essentials: Data Warehousing Workshop (20 Dec 2025, also on the Accredible wallet); Ascent: Snowflake Platform Training – APAC completion certificate (31 Aug 2026, zip PDF). |
| Short courses & job simulation | Forage — GenAI Powered Data Analytics Job Simulation (22 May 2026); Simplilearn — Introduction to Generative AI powered by Google Cloud (28 Mar 2026, code 10019353) and Power BI for Beginners (23 May 2026, code 10261132). |

Wallet counts shown on the page: **Credly 10 badges** (9 Credly + 1 emulated Oracle), **Accredible 3 credentials** — both re-checked live on 23 Dec 2026. Training badges, course completions and internships are deliberately separated from professional certifications. The site does not claim any certification is "proctored" except where the issuer states it.

## 6. Skills (verified only)

- **Résumé:** Python, Java, C, C++, SQL; Machine Learning, Predictive Analytics, Data Analytics, Pandas, NumPy, Scikit-learn, Excel, Power BI, Tableau; Flask, Streamlit, HTML, CSS; UiPath, n8n, Snowflake, MySQL, Oracle, Azure, AWS, GCP; VS Code, IntelliJ IDEA, Jupyter Notebook, Git, GitHub, AI-assisted development tools.
- **Confirmed by public project repos:** React, Chart.js, FastAPI, SQLAlchemy, SQLite, Docker, Gunicorn.
- No proficiency percentages, ratings, years-of-experience claims, or "expert" labels are shown.

## 7. Missing / unverified information

| Item | Handling in the build |
|---|---|
| MLSA Core Lead dates | Not shown; only verified role and contribution are displayed. |
| RANE responsibilities beyond "trainee internship" | Only the verified summary is shown. |
| DataCamp public verification URL | Card shows the issuer-issued credential ID from the certificate; no unverified link added. |
| Insurance live demo credentials | Not published. The demo link opens the login screen and copy says to ask Ajay for credentials. |
| Other public GitHub repositories | `Chat-Bot`, `Email-Automation`, `UniversityAdmissionProcessingCenter`, `hospital-readmission-risk-predictor` are not described on the site; add only with verified details if the owner asks. |
| Résumé PDF contents | `assets/docs/Ajay_Pujari_Resume.pdf` is the owner's existing résumé. It still lists SSC (ZP High School) and the older project names (Resume Screening, Anti-Sleep Alarm, Fire Fighting Robot, Pen Flow, Placement Eligibility Tracker, KisanVoice as Concept), and does not list spoken languages. Not edited in this pass — replace the PDF to align it with the page. |
| Awards, outcomes, publications | Participation in the two events above is verified; no awards or outcomes are claimed. No awards/publications section is present. |
| Phone number | Present in the résumé PDF, not displayed on the public page. |
| Insurance model metrics | Omitted from the public card; repo README reports 78% test accuracy and 0.75 ROC-AUC on synthetic data, so the site describes the pipeline and its synthetic-data limitation instead. |
| Canonical production URL | `https://ajay-pujari.github.io/` — GitHub Pages user site served from `github.com/Ajay-Pujari/Ajay-Pujari.github.io`; mirrored in canonical, OG/Twitter, JSON-LD, `robots.txt`, `sitemap.xml` and `/assets/…` paths in `404.html`. |
| Contact form delivery | `mailto:` only; no backend. |

## 8. Design direction (this pass)

**Before:** editorial dark/light identity — warm ink background, volt-lime accent, Instrument Serif display, Manrope body, JetBrains Mono metadata, arch portrait, real screenshots, restrained motion.

**What changed in the refresh (without changing the brand palette):**

- **Hero:** outlined pill eyebrow with live dot, gradient-clipped display title, slow rotating spark, conic aura behind the arched portrait, gradient primary button with lift glow, frosted-glass ghost button for **View résumé**, and the "Currently" card spaced clear of the portrait caption.
- **Sections:** gradient-clipped italic headline accents, hover top hairline and spotlight on cards, subtle lift + glow shadows on skill, project, education, credential and mini cards.
- **About:** shorter bio plus a dedicated 4-card **Languages** panel (2 columns on mobile).
- **Projects:** 2 featured cards + 2-column "More on GitHub" grid (single column on mobile); pill-styled "More repositories on GitHub" link.
- **Education:** balanced 2-card layout (B.Tech + Diploma).
- **Contact/footer:** trimmed copy; no structural change.
- **Brand mark:** "A/" now renders inline inside the lime square (was wrapping in the original grid).

The palette (dark ink + volt lime + light paper), type stack, self-hosted fonts, dark-default theme and all interactions are unchanged. `overflow: clip` on the hero keeps the portrait aura from causing horizontal scroll on mobile.

## 9. Editable content map

| What to change | Where |
|---|---|
| Any text, project, link, education entry, language level, credential card | `index.html` (sections are labelled with comments) |
| Colours, gradients, type, spacing, radii | `assets/css/styles.css` → `:root` and `[data-theme="light"]` tokens |
| Portrait | Replace `assets/img/ajay-pujari-portrait-*.webp` + `.jpg` |
| Résumé (opened by **View résumé**) | Replace `assets/docs/Ajay_Pujari_Resume.pdf` |
| Project screenshots | Replace files in `assets/img/projects/` |
| Modal details | `<template>` directly inside each project card |
| Filter tags / counts | `data-tags` on each `.project-item`, `data-count` on each `.filter-btn`, and `filterLabels` in `assets/js/app.js` |
| Featured credentials | `.cred-grid` cards inside `#certifications` (update the JSON-LD `hasCredential` list too) |
| Certification ledger | `.cred-ledger` inside `#certifications` |
| Canonical / social URLs | `<head>` metadata + `robots.txt` + `sitemap.xml` |
