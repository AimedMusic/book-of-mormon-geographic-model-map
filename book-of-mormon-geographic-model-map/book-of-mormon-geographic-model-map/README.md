# Book of Mormon Geographic Model Map

A free, static website starter for cataloging and comparing proposed Book of Mormon geography models.

## What is included in this first version?

- Responsive homepage and navigation
- Searchable model library with documentation-status filters
- Individual model detail panels
- Side-by-side comparison builder (two or three models)
- Map workspace that deliberately avoids fabricated pins or borders
- Research methodology and starter bibliography
- No paid APIs, build tools, package manager, or server required

## Run it on your computer

1. Download and unzip the project folder.
2. Open the folder and double-click `index.html`.
3. The site should open in your browser. All starter data is local, so no local web server is needed.

## Publish free with GitHub Pages

GitHub Pages is available for public repositories on GitHub Free. A project repository can be published from its `main` branch and root folder.

1. Sign in to GitHub.
2. Create a **new public repository** named `book-of-mormon-geographic-model-map`.
3. Do not add a README, license, or `.gitignore` during creation (this folder already contains a README).
4. On the new repository page, choose **Add file → Upload files**.
5. Open the unzipped project folder on your computer. Select the contents inside it (including `index.html`, `README.md`, `assets`, and `data`) and drag them into the GitHub upload area. Do not upload only the outer project folder as a nested folder: `index.html` must sit at the repository root.
6. Scroll down and choose **Commit changes**.
7. In the repository, open **Settings → Pages**.
8. Under **Build and deployment**, select **Deploy from a branch**.
9. Select branch `main` and folder `/(root)`, then click **Save**.
10. Wait for the Pages deployment to finish. The site address will be shown in **Settings → Pages** and will usually look like `https://YOUR-USERNAME.github.io/book-of-mormon-geographic-model-map/`.

GitHub may take several minutes to publish the first version. The site repository must be public if you are using GitHub Free for Pages.

## Update the website later

- To change wording, edit `data/site-data.js` for model and source records.
- To change layout, colors, or typography, edit `assets/css/styles.css`.
- To change website behavior, edit `assets/js/app.js`.
- To change page structure, edit `index.html`.
- After editing, upload the changed files to the same repository and commit the changes. GitHub Pages will publish the update.

## Research and accuracy policy

The model entries in `data/site-data.js` are **starter catalog records**, not finished research profiles. Cataloged entries are identified in one or more discovery catalogs, but still need original-publication and page-level verification. A few are intentionally marked as research leads. The broad labels may cover multiple distinct proposals; where that happens, create separate author-specific records rather than implying the proposals are identical.

Do not treat the discovery links attached to an entry as proof of every statement in that entry. Before publishing a detailed claim, record the original author, publication title, date, page or map reference, and a link or bibliographic citation that supports that exact claim.

The map workspace intentionally contains no proposed locations yet. Do not add map points or boundaries until an original map or sufficiently precise location claim is identified and its uncertainty is documented.

## No-cost approach and limitations

This version has no subscription, paid API, hosted database, or external JavaScript dependency. GitHub Pages can host a static public site on GitHub Free, subject to GitHub's published usage limits and terms. The Google Fonts CSS import is decorative only; the site falls back to system fonts when unavailable. To make the site fully independent of remote requests, remove the `@import` line at the top of `assets/css/styles.css`.

GitHub Pages is static hosting. Features that require accounts, comments, user submissions, private data, or server-side processing would need a separate design; we will avoid introducing paid services by default.

## License

No reuse license has been selected yet. Decide on a license before inviting third parties to reuse or contribute code.
