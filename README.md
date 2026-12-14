# Jody Beggs: CV and portfolio site

Static personal site for Jody Beggs, a full-stack engineer (Next.js, Django, AI-built websites). Live at **https://jodybeggs-cv.vercel.app**.

## Pages

| Page | File | What it is |
|---|---|---|
| `/` | `index.html` | Portfolio landing page, "The Mercenary Engineer" (Tailwind via CDN). |
| `/cv` | `cv.html` | The printable CV: header with photo, job timeline, template screenshots, print stylesheet (A4). Styles in `assets/cv/cv.css`. |
| `/Jody_Beggs_CV.pdf` | `Jody_Beggs_CV.pdf` | PDF printed from `cv.html`. |

`cleanUrls` is on in `vercel.json`, so `/cv` serves `cv.html`.

The JSON files in the root (`work_histories.json`, `projects.json`, `profile.json` and so on) hold profile data (work history, projects, education).  The pages above are hand-written HTML and do not read them.

## Run locally

```bash
npm install
npm run dev        # serves the folder on http://localhost:3000
```

Open http://localhost:3000 and http://localhost:3000/cv.

## Regenerate the PDF

`cv.html` has a print stylesheet. To rebuild `Jody_Beggs_CV.pdf` from it with Puppeteer:

```bash
npm run dev            # in one terminal, so web fonts load
node generate-pdf.js   # in another; set CV_URL to point at a different URL if needed
```

## Notes

- `npm run build:css` builds `output.css` from `input.css` (Tailwind). `output.css` is git-ignored; the pages do not need it today.
- Large original images (`*_original.png`) are git-ignored. Use the resized copies already in the repo.
- Deployed on Vercel as a static site (no build step).
