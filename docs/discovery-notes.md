# Portfolio – Discovery Notes (Stage 1)

Last updated: 2026-12-04. Source of truth for verified content and decisions. Nothing here may be embellished on the site.

## Identity & contact
- Name on site: **Kishakya Gayathri** (legal: Makawita Gamage Kishakya Gayathri — do not show the legal name)
- Title: AI Undergraduate | Aspiring AI/ML Engineer
- Location shown: Colombo, Sri Lanka
- Email shown: mg.kishakya@gmail.com
- LinkedIn: https://www.linkedin.com/in/kishakya-gayathri-7b137339a/ (blocks automated fetch; user may upload PDF export)
- GitHub: https://github.com/Kishakya
- Phone: NOT shown on site (recommended; it stays in the downloadable CV). User said "if needed" — revisit only if asked.
- Contact: links only (Gmail, LinkedIn, GitHub), no form — assumed, user did not object.
- Photo: `_source-assets/profile-photo-original.jpg` (3024×4032, green bokeh bg, light-blue top) — crop to portrait, export WebP.

## Education & achievements
- **Bachelor of Science Honours in Information Technology Specialized in Artificial Intelligence**, SLIIT Malabe, 2024 – 2028 (expected). Currently Y3S1.
- CGPA 3.86. Dean's List ×3 consecutive semesters: Y1S2, Y2S1, Y2S2 (confirmed; no certificates).
- MiniAlgothon 26 – Finalist (SLIIT CS dept with CSSC & FCSC).
- NASA Space Apps Challenge 2026 (14–15 Nov 2026) – **Team Leader**, Team Nova5, project FieldVerse, challenge "Field Shift: Adapting Farms with NASA Data". Certificate exists.
- Leadership: Team Leader R.A.S.K Mavericks (IEEE Innovation Nation SL 2026 proposal); Leo Club Secretary 2016–17; English Literary Assoc. Treasurer 2020–21; SLIIT Women in FOSS member.

## Experience
- AI/ML Engineer Intern (Machine Learning), SYNTECXHUB, 6 Jun – 6 Jul 2026 — include (approved). 5 projects: Spam detection, House price, Salary, Customer segmentation, Movie recommendation. Reported: salary R²=0.8991, house R²=0.6681.

## Projects (verified contributions from GitHub commits/READMEs)
Featured (alternating rows, case-study pages):
- **AegisMar** (NipunaBhanuka18/Project-AegisMar) — maritime AIS anomaly detection research; Kishakya = **Track B lead** (ML anomaly detection): ML-01 profiling + lit review, ML-02 feature spec, ML-03 eval protocol, ML-04 trajectory features. Ongoing. Not on CV; approved to include.
- **GrainWise** (AmalkiFernando/GrainWise) — team of 4; Kishakya (M1): data loading, EDA, feature eng, shared harness `rice_shared.py`, Logistic Regression = final selected model. 92.65% test acc, ROC-AUC 0.978.
- **AgriLink Sri Lanka** (Razni-Ahamed/AgriLink_SriLanka) — Crop Issue & AI Advisory domain/endpoints, rule-based crop knowledge base + crop analysis engine with tests, profile-change approval, Security tab, password reset, paging.
- **AgriLink Mobile** (Razni-Ahamed/AgriLink_Mobile) — Flutter farm/field/crop screens, issue reporting w/ photos, advisory screens, tests.
- **FieldVerse** (HansanaGayathmika/Nova-05 ML; Field-Verse web) — Kishakya: mainly all ML parts + UI/UX. NASA Space Apps.
- **TravelGenie** (Kishakya/Travel_Genie, Travel_Genie_App) — student ID IT24100853 = Kishakya. Web: User Account Management. Mobile: Transportation & Transit Management. Live demo OK: https://travel-genie-da1t.vercel.app
- **Leaf Guard** (Kishakya/AI-Powered-Plant-Disease-Detection) — MobileNetV2, 6 classes, Streamlit. **NO accuracy figure.**
- **Pac-Man Search** (Razni-Ahamed/pacman-search-group-04) — DFS + BFS (Q1–Q2).

"More projects" grid (compact): CleanLanka (report submission + Cloudinary upload), Syntecxhub projects (SMS Spam 97.94% acc / F1 0.9209, Movie Rec, etc.), Student-Event-Club-Hub, campuseats-task-tracker.

Screenshots: user will upload later; fall back to designed illustrated cards.

## Certifications (verified from files in ~/OneDrive/Documents/Courses-Certificates)
AI/ML: SLIIT CODE AI/ML Engineer Stage 1 (2025-12-29, vl3ehutypb), Stage 2 (2026-01-03, yrrtvrjkyl), Stage 3 (2026-09-10, s3nx8v7xd5); Supervised ML: Regression & Classification, DeepLearning.AI/Stanford, 10 Feb 2026, coursera.org/verify/DMGQRXODVC0A; Neural Networks & Deep Learning, DeepLearning.AI, 26 Jun 2026, coursera.org/verify/SWQ1QJKTYCEM; Data Science Orientation, IBM/Coursera, 22 Jun 2026, https://www.credly.com/badges/7741d939-d794-4298-8f1b-504c4de8ef35
Web: UoM Python for Beginners (27 Dec 2025, 866lu3pbXX), Web Design for Beginners (FBVCg3dFHN, date?), Server-side Web Programming (CLI1cqjg24, date?) — verify at open.uom.lk/verify
Workshop: Introduction to DevOps Workshop, MS Club of SLIIT × Sysco LABS (Oct 2026) — file Makawita-Gamage-Kishakya-Gayathri-be9db5c4.pdf
Unverified (on CV, no file): Generative AI with LLMs; Front End Web Development (UoM).
Show verify links, not PDFs (legal name on them) — proposed, not yet confirmed.

## Skills
- Used: Python, Java, JavaScript, HTML, CSS, SQL, C#, Dart; scikit-learn, TensorFlow/Keras, CNNs, transfer learning, NLP/TF-IDF, clustering; React, React Native, Flutter, Node/Express, ASP.NET Core, FastAPI, Flask, Streamlit; Pandas, NumPy, Matplotlib; PostgreSQL, MySQL, MongoDB; Git/GitHub, Swagger.
- Currently learning: LLM foundations, Agentic AI, Microsoft Foundry (AI agents).
- Interested: deep learning, computer vision, LLMs, practical AI systems.

## Design & tech decisions
- Stack: Vite + React + TypeScript + Tailwind + Motion + Lucide; deploy Vercel (kishakya.vercel.app). Node 25 / npm 11 available.
- **Dark mode is the default** (user, 2026-12-11); light via toggle, choice remembered.
- Palette: white bg, Deep Blue #142D4E, Jade #0F8B72, Pale Green #E8F1EE, lavender #D8C9EE & blush #F5E6EC sparse.
- From reference (kavisha.online): keep numbered section headings + numbered nav + outlined Resume btn, skill tiles linking to projects, alternating featured-project rows. Drop: side rails, marquee, voice guide, chatbot mascot. Own motif: subtle neural-net/graph line pattern; refined display font + mono only for labels/tags.
- Content in centralized data files.
- Fonts (user-chosen 2026-12-11): Instrument Serif for large headings only, Manrope for body and small card titles, JetBrains Mono for small labels/tags.

## Build status (2026-12-11)
- Site built per these notes (user said skip formal Stage 2/3 approval due to time). Certificate dates = dates on certificates (user-confirmed).
- Tested: build, mobile/desktop, dark/light, links (all 200), CV, case pages, 404.
- 2026-12-11: screenshots added for AegisMar, GrainWise, AgriLink, FieldVerse (×2). TravelGenie added (low-res, user will replace later). Still none for Leaf Guard. FieldVerse shots are low-res (656px) — ask for larger.
- About section: original 'exploded view' 3D illustration of a model (src/components/ExplodedModel.tsx) — user asked for a futuristic AI image + exploded effect; used original art instead of their reference stock image (unknown licence).
- Effects (2026-12-11, chosen from user's suggestion list): hero name word-reveal, typed roles (profile.hero.roles), rotating gradient glow behind photo, drifting orbs; cursor ring (desktop only); magnetic hero CTAs; featured-project 3D tilt + per-project accent (projects.ts `accent`); gradient border on More cards; section-heading line draw. All respect prefers-reduced-motion. Skipped: particle network, mesh gradient.
- Not yet: deployed to Vercel; git repo.

## Open items
- Project screenshots (user uploading later)
- Dean's List semesters; UoM web cert dates; GenAI/Front End certs
- LinkedIn PDF export (optional)
- Next: Stage 2 content plan
