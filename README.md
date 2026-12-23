# Personal Website

**Author:** Emil Nichita

My personal website: experience, education and projects. Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/), hosted on GitHub Pages.

**Live:** [emilnichita.github.io/personal-website](https://emilnichita.github.io/personal-website)

## Development

```sh
npm install
npm run dev      # dev server at http://localhost:5173/personal-website/
npm run lint     # ESLint
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Content

All page content (greeting, skills, degrees, experience, projects) lives in [`src/portfolio.jsx`](src/portfolio.jsx). Logos are served from `public/assets/images/`.

## Project layout

- `src/pages/` - one folder per route (home, education, experience, projects, splash). Pages are lazy-loaded.
- `src/containers/` - larger page sections; `src/components/` - reusable pieces.
- `src/components/layout/` - shared header and footer wrapped around every page.
- `src/theme.js` - light and dark themes. Each value becomes a CSS variable (`--accent-color`, `--text`, ...). The first visit follows the system preference.
- Routing uses `HashRouter`, so unknown URLs redirect to the start page.

## Branches and deployment

- `dev` - work in progress; nothing is deployed.
- `prod` - every push runs lint and build, then publishes to GitHub Pages ([deploy.yml](.github/workflows/deploy.yml)).

## Tech stack

React 18, React Router 5, Vite, plain CSS with CSS variables, react-awesome-reveal for animations, Iconify and Font Awesome for icons.

## Credits

Originally based on the template from [harikanani/harikanani.github.io](https://github.com/harikanani/harikanani.github.io).
