# Ian Njau Mbugua — Portfolio

A static portfolio site built with plain HTML5, CSS3 and vanilla JavaScript. No build step, no dependencies — open `index.html` in a browser or serve the folder with any static host.

## Structure

```
/index.html
/css/style.css
/js/script.js
/assets/images/      ← add real photos/screenshots here (see below)
/assets/icons/        favicon.svg
/projects/             reserved for future standalone project pages
```

## Running locally

Just open `index.html` in a browser, or serve it so relative paths and lazy-loading behave exactly as in production:

```bash
cd portfolio
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Assets you should add

The site is fully functional without these — it falls back to clean placeholders — but for the strongest result, add:

| File | Purpose |
|---|---|
| `assets/images/profile.jpg` | Your portrait, used in the About section |
| `assets/images/project-blitztech.jpg` | Screenshot of the Blitz-Tech Solutions site |
| `assets/images/project-boma.jpg` | Screenshot of the Classical Boma Interiors site |
| `assets/images/project-crescent.jpg` | Screenshot of the Crescent Interior Solutions site |
| `assets/Ian_Njau_Mbugua_CV.pdf` | Your CV, linked from the "Download CV" button |

If a file is missing, the page shows a designed placeholder instead of a broken image — nothing breaks.

## Contact form

The form validates on the client but is **not connected to a backend or email service**. To make it actually send messages, open `js/script.js` and replace the block marked `NOTE:` inside the `submit` handler with a real request to a service like Formspree, EmailJS, Getform, or your own server endpoint.

## Customizing colors

All colors, fonts and radii are defined as CSS custom properties at the top of `css/style.css` under `:root`. Change `--accent` to restyle the whole site's accent color in one place.
