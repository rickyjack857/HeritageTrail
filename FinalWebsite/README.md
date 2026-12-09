# HeritageTrail

HeritageTrail is a static, browser-based prototype for discovering heritage
destinations in India and planning responsible visits. It is built with HTML,
CSS, and JavaScript; there is no backend or dependency installation step.

## What you can do

- Browse destination histories, images, categories, and responsible-visit tips.
- Search and filter heritage sites, view location links, and save favourites.
- Explore the gallery and, when online, search Wikimedia Commons for additional
  place photos.
- Try the visit planner, dashboard, demo sign-in, contact form, and visitor
  feedback flows.

This is a demonstration, not a ticketing or payment service. Visit plans,
account details, favourites, and other demo data are stored in the browser's
local storage and are not sent to a HeritageTrail server.

## Run locally

No build or package installation is required. From this directory, start a
local static server:

```powershell
py -m http.server 8000
```

Then open <http://localhost:8000/html-website/index.html>. Keep the directory
structure intact so the pages can load their stylesheets, scripts, and images.
An internet connection is needed for web fonts and Wikimedia Commons photo
search.

## Project layout

- `html-website/index.html` — primary site entry point, using `style.css` and
  `script.js`.
- `html-website/style.css` and `html-website/script.js` — styling and app logic
  for the primary site.
- `html-website/home.html`, `explore.html`, `gallery.html`, `visit.html`,
  `dashboard.html`, `responsible-tourism.html`, and `about.html` — entry points
  for the shared module demo.
- `html-website/module-shared.css` and `module-shared.js` — shared styles and
  app logic for those module pages.
- `html-website/finalwebsite.html` — single-page version with inline styles and
  JavaScript.
- `src/assets/` — destination photographs, logo, and favicon used by the pages.

The main site and module demo share the same heritage-travel theme and are both
served as static files.
