# Football Through Time

An interactive website about the history of football, created for HCIV102. It covers the game's evolution from early ball games to modern global football: a timeline, football around the world, football and society (including women's football), technology, a quiz and a full source list.

Built with React, Vite, Tailwind CSS, React Router and Lucide React.

## Run locally

Requires Node.js 20.19 or newer (or 22.12+).

```bash
npm install
npm run dev
```

## Scripts

| Command              | Purpose                                                               |
| -------------------- | --------------------------------------------------------------------- |
| `npm run dev`        | Start the development server                                          |
| `npm run build`      | Create the production build in `dist`                                 |
| `npm run preview`    | Preview the production build locally                                  |
| `npm run lint`       | Check the code for problems                                           |
| `npm run check:data` | Validate the content data (sources, quiz answers, images, timeline)   |

Run `npm run lint`, `npm run check:data` and `npm run build` before every deployment.

## Project structure

```
src/
  components/   Reusable UI, layout and section components
  data/         All site content (timeline, countries, society, technology, quiz, sources, image credits)
  hooks/        Shared hooks (page titles)
  pages/        One file per route
  assets/images/historic/   Credited historical images
public/         favicon.svg and og-image.png (served as-is)
scripts/        Data validation
vercel.json     Vercel configuration
```

Content lives in `src/data`, so facts, quiz questions and image credits can be edited without touching components. `CONTENT-NOTES.md` records open research notes and the status of images and sources.

## Deploy to Vercel (through GitHub)

The site is a static single-page app. It needs no server, database or environment variables. `vercel.json` already contains the build settings and the rewrite that lets direct links and page refreshes (for example `/timeline` or `/sources`) work.

1. **Push the project to GitHub.** Create an empty repository on GitHub, then:

   ```bash
   git remote add origin https://github.com/<your-username>/<repository>.git
   git push -u origin main
   ```

2. **Import the repository in Vercel.** Sign in at [vercel.com](https://vercel.com) with GitHub, choose **Add New → Project**, and select the repository.
3. **Check the settings.** Vercel should detect Vite automatically. The values should be:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: default (`npm install`)
4. **Deploy.** Every later push to `main` redeploys the site. Pushes to other branches and pull requests get their own preview URLs.

You can also deploy from the terminal with the Vercel CLI (`npx vercel`, then `npx vercel --prod`), which asks you to log in the first time.

### Optional environment variable

| Name       | Purpose                                                                                      |
| ---------- | -------------------------------------------------------------------------------------------- |
| `SITE_URL` | Public address, for example `https://football-through-time.vercel.app` (no trailing slash). |

If this is set at build time, the build adds `og:url`, `og:image`, `twitter:image` and a canonical link to the page head. On Vercel, the production domain is picked up automatically from `VERCEL_PROJECT_PRODUCTION_URL`, so you only need `SITE_URL` for a custom domain that is not set as the project's primary domain. Without either, those tags are left out and the site works normally.

### Custom domain

In the Vercel project, open **Settings → Domains** and add the domain, then follow the DNS instructions shown.

## Before publishing: checklist

- [ ] `npm run lint`, `npm run check:data` and `npm run build` all pass.
- [ ] Open every external link on the Sources page in a browser and confirm it works (some publishers block automated checks).
- [ ] Fill in any "n.d." dates and check book page numbers against your own copies. See `CONTENT-NOTES.md`.
- [ ] Review image credits on the Sources page. Licences come from Wikimedia Commons metadata, which is community-reviewed, not legal advice.
- [ ] After the first deploy, open `/timeline`, `/world`, `/society`, `/technology`, `/quiz` and `/sources` directly and refresh each one.
- [ ] Paste the live address into a link-preview tool or chat app to check the social sharing card.

## Notes

- Unknown addresses show the site's own "Page not found" page (with HTTP status 200, which is normal for a single-page app).
- The `/style-guide` design reference page exists in development only and is not part of the production build.
- Fonts (Gloock and Libre Franklin, SIL OFL 1.1) are bundled through Fontsource, so no external font service is used.
