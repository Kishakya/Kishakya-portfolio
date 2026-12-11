# Kishakya Gayathri — Portfolio

Personal AI/ML portfolio. React + TypeScript + Vite + Tailwind CSS v4 + Motion, deployed on Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Updating content

All text lives in `src/data/` — you never need to edit components to change content.

| What | File |
|---|---|
| Name, headline, intro, About text, email, links | `src/data/profile.ts` |
| Projects (order, text, links, case studies) | `src/data/projects.ts` |
| Skills, "currently learning", interests | `src/data/skills.ts` |
| Internship & activities | `src/data/experience.ts` |
| Degree, Dean's List, achievements | `src/data/education.ts` |
| Certifications | `src/data/certifications.ts` |
| Section order in the nav | `src/data/navigation.ts` |

### Adding project screenshots

1. Save images (WebP or JPG, ~1600 px wide) in `public/images/projects/`, e.g. `grainwise-1.webp`.
2. In `src/data/projects.ts`, add to that project:
   ```ts
   images: [
     { src: '/images/projects/grainwise-1.webp', alt: 'GrainWise web UI showing a prediction' },
   ],
   ```
   The first image replaces the illustrated cover; extra images appear on the case-study page.

### Replacing the CV

Overwrite `public/cv/Kishakya_Gayathri_CV.pdf` (keep the same file name).

### Replacing the photo

Replace `public/images/kishakya-portrait-480.*` and `-960.*` (4:5 portrait, `.webp` and `.jpg`).

### Colours and fonts

Design tokens are at the top of `src/index.css` (`:root` for light, `.dark` for dark mode).

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com → **Add New → Project** → import the repository. Vercel detects Vite automatically
   (build `npm run build`, output `dist`). Click **Deploy**.
3. Every later push to `main` redeploys automatically.

`vercel.json` makes direct links like `/projects/grainwise` work. If the final URL is not
`https://kishakya.vercel.app`, update it in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
