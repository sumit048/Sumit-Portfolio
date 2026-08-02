<h2 align="center">Sumit Maradi — Portfolio</h2>

<p align="center">
Personal portfolio website for Sumit Maradi, a Computer Science graduate
specializing in Python, Machine Learning, Data Science, and Generative AI.
</p>

## Built With

- React.js
- React Router
- React-Bootstrap & CSS3
- react-pdf (in-page resume viewer)

## Getting Started

You'll need `Node.js` and `git` installed.

1. Install dependencies:
   ```
   npm install
   ```
2. Run locally:
   ```
   npm start
   ```
   Opens at `http://localhost:3000`.
3. Build for production:
   ```
   npm run build
   ```

## Deployment

This is a standard Create React App project, so it deploys as-is to any
static host:

- **Vercel**: import the repo, framework preset "Create React App", no
  extra config needed.
- **Netlify**: build command `npm run build`, publish directory `build`.
- **GitHub Pages**: add a `homepage` field to `package.json` and use the
  `gh-pages` package, or serve the `build/` output from your pages branch.

## Before you deploy — update these

A few placeholders still need your real links (search for `TODO` in the
code to find every spot):

- `src/components/Home/Home.js`, `src/components/Footer.js` — GitHub and
  LinkedIn URLs are set to `#`.
- `src/components/About/Github.js` — set your real GitHub username to
  show a contribution calendar, then re-enable it in
  `src/components/About/About.js`.
- `src/components/Projects/Projects.js` — add `ghLink` / `demoLink` for
  each project once the repos/demos are public.
- `public/index.html` — set `og:url` to your deployed site URL.

## Credits

Built on the open-source [Portfolio template by Soumyajit4419](https://github.com/soumyajit4419/Portfolio),
customized with Sumit's own information, skills, and projects.
