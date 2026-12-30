# Manoj Sharma — Portfolio Website

A clean editorial portfolio built with plain HTML, CSS, and vanilla JavaScript.

## Sections

- **Hero** — Introduction, portrait (`assets/me.jpeg`), and quick actions
- **Selected Work** — Filterable index of real projects (`UniFilm`, `SMS/Email Spam Detector`, `Student Registration Portal`, `Forest Fire EDA & ML Modeling`) with click-to-open detail modals
- **About** — Bio and 3 focus areas
- **Technical Stack** — Languages, backend/data, ML/analytics, and tooling
- **Contact** — One-click copy email, GitHub links, and a `mailto:` message composer

## Run Locally

Open `index.html` directly in your browser, or serve locally:

```bash
python -m http.server 8000
```

## Deploy on Render

Push this folder to a GitHub repository, then go to [dashboard.render.com](https://dashboard.render.com) → **New +** → **Blueprint** and select the repo. `render.yaml` deploys it as a free Static Site with zero build step.

> **Before publishing:** Double-check the email address (`manojsharmaclg123@gmail.com`) in `index.html`, and update the individual GitHub project links inside `app.js` if any project has its own repository URL.
