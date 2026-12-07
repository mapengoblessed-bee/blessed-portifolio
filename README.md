# Mapengo Blessed’s developer portfolio

A React and Vite portfolio for industrial attachment applications. The site is served as a Render Static Site.

## Run locally

Use Node.js 24 LTS. Open this repository in VS Code and run these commands from the folder that contains `package.json`.

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite. To check the production build, run `npm.cmd run build` and then `npm.cmd run preview`.

## Update the site

- Edit the profile, contact details, skills, projects and education in `src/data/portfolioData.js`.
- Replace the CV and photo in `public/`. Update the data file if their filenames change.
- Add authentic project screenshots to `public/` and set an `image` object on the relevant project with `src`, `alt`, `width`, and `height`. Add GitHub and demo links after checking they are public.
- Edit themes and layout in `src/index.css`. Update `index.html` and `public/portfolio-preview.jpg` if the sharing copy or photo changes.
- Certification code and records remain in `src/components/Certifications.jsx` and `src/data/portfolioData.js`. Fill in verified credentials before restoring the section in `src/App.jsx`.

## Redeploy on Render

Push reviewed changes to `main` in the existing GitHub repository. Render builds automatically from the repository root with `npm ci && npm run build` and publishes `dist`. Follow the deploy in the service dashboard and check the public page when it goes live.

The build uses Render’s public service URL for canonical and sharing metadata. Set `SITE_URL` in Render if you move to a custom domain. The repository’s `render.yaml` records the deployment settings.