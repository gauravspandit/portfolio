# Gaurav Pandit — Cloud Support Portfolio

A complete responsive static website using plain HTML, CSS and JavaScript. No npm, frameworks, server, paid hosting, API key or CDN needed. The profile information comes from the supplied resume. The three proposed AWS labs remain clearly labelled as planned, and the architecture is illustrative, not live infrastructure.

## Run locally
Extract the ZIP. Open `index.html` in Chrome, Edge or Firefox. For a local HTTP preview, open a terminal in this folder and run:

```sh
python -m http.server 8000
```

Visit http://localhost:8000. The clipboard feature may require a secure context (localhost or HTTPS); a manual copy fallback is provided.

## Publish free with GitHub Pages (no command line)
1. Sign in to https://github.com and create a new **public** repository named `YOUR_USERNAME.github.io` (replace `YOUR_USERNAME` with your real GitHub username). Alternatively, use a repository named `portfolio`.
2. On the repository page, select **Add file → Upload files** (or the upload link in an empty repository).
3. Upload the extracted files and the `assets` directory at the repository root. `index.html` must be at the root, not inside a nested `gaurav-portfolio` folder. Include `style.css`, `script.js`, `assets/favicon.svg`, `assets/resume.pdf`, `README.md`, and `.nojekyll` if visible. The `.nojekyll` file is optional for this plain static site; create it separately with Add file → Create new file if needed.
4. Commit the changes to `main`.
5. Open repository **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then **Save**.
6. After GitHub completes deployment, open **Settings → Pages → Visit site**. A user-site repository has URL `https://YOUR_USERNAME.github.io/`; a repository named `portfolio` has URL `https://YOUR_USERNAME.github.io/portfolio/`.
7. If a 404 appears, check the repository is public, the Pages source is correct, `index.html` is at the root, and the deployment in Actions completed successfully.

Official guide: https://docs.github.com/en/pages/quickstart

## File structure

```text
index.html           All resume content and page sections
style.css            Design tokens, responsive layout, animations, print styles
script.js            Theme, navigation, typing, canvas, filters, project modal, clipboard
assets/favicon.svg   Original GP monogram favicon
assets/resume.pdf    Original uploaded resume (unchanged)
.nojekyll            Optional: serve static files without Jekyll processing
README.md            This guide
```

## Customize before publishing
- **Privacy:** This site and the included original PDF show the candidate's email, phone and location. Confirm the candidate wants these details to be public before uploading. To remove them, edit the contact markup in `index.html`, and replace `assets/resume.pdf` with an approved public version. The copy-email button reads the mailto link automatically; remove it and its JS handler if removing email entirely.
- **Photo:** The site uses a GP initials avatar because no portrait was provided. Replace the `.avatar` markup with an authorized photo if desired.
- **Social and repository links:** Add genuine GitHub/LinkedIn or project URLs only after confirming them. No fake links are present.
- **Project updates:** When a lab is actually complete, update its description, status, technologies, and corresponding project details in `script.js`. Change `data-status`, badges, and hero counts accordingly.
- **Colors:** Adjust the CSS custom properties in `:root` and `:root[data-theme=light]`.
- **Resume:** Replace `assets/resume.pdf` with an updated resume of the same filename.
- **Accessibility:** Keyboard controls, responsive navigation, native modal, reduced-motion preference, and print styles are included.

This is a static site: the contact links open the user's email/phone application. There is no form submission server, live AWS monitoring, analytics, or tracking.
