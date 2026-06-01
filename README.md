# Raza Hamid — Portfolio

A fast, static personal portfolio (Home · About · Work · Contact) built with plain HTML, CSS and a little vanilla JavaScript. No build step, no frameworks — it deploys to GitHub Pages as-is.

## Structure

```
.
├── index.html        # Home / hero
├── about.html        # Bio, experience, education, skills, certifications
├── projects.html     # Selected work + publications
├── contact.html      # Contact methods + compose form
├── .nojekyll         # Tells GitHub Pages to serve files as-is
└── assets/
    ├── css/styles.css
    └── js/main.js
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub.
   - For a site at `https://<username>.github.io`, name the repo **`<username>.github.io`**.
   - For a project site at `https://<username>.github.io/<repo>/`, name it anything (e.g. `portfolio`).
2. Put these files in the **root** of the repo and push:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment**.
   - Source: **Deploy from a branch**
   - Branch: **main** · Folder: **/ (root)** → **Save**
4. Wait a minute, then visit the URL GitHub shows on that page.

All links are relative, so the site works both at the root domain and under a `/<repo>/` subpath without any changes.

## Customising

- **Text & content:** edit the `.html` files directly.
- **Colours, fonts, spacing:** all tokens live at the top of `assets/css/styles.css` under `:root`.
- **Fonts:** Geist + Geist Mono, loaded from Google Fonts. Swap the `<link>` in each page's `<head>` to change them.
- **Contact form:** it opens the visitor's email app with a pre-filled message (no backend needed). To collect submissions on a server instead, point the form at a service like Formspree and replace the `data-mailform` handler in `main.js`.

## Notes

- Accessible: semantic landmarks, keyboard focus styles, `prefers-reduced-motion` support.
- Animations are progressive enhancements — content remains fully visible if JavaScript is disabled.
