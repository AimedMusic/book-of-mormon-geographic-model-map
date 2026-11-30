# Book of Mormon Geographic Model Map

An independent, source-led educational project for exploring and comparing proposed Book of Mormon geography models.

## Project status: Version 0.3.1 — profile and layout repair

The current static site includes:

- 22 catalog records: broad model-family overviews, author-specific model records, and clearly marked research leads.
- 23 source-register entries linking to scholarly overviews, original or proponent publications, library records, and secondary model catalogs.
- Searchable model library and status filter.
- Model detail profiles organized into four readable sections: Overview, Geography, Arguments & questions, and Sources.
- Redesigned profile header, clearer publication and geography panels, and larger reading areas.
- Profiles close from the Close button, Back to atlas button, Escape key, or clicking outside the panel.
- Larger typography, clearer hierarchy, more whitespace, simplified navigation, and a mobile-friendly layout.
- Two-model comparison using straightforward selectors instead of a long checkbox list.
- Two- or three-model comparison table.
- Map workspace that deliberately avoids unsupported coordinates or reconstructed boundaries.
- Research guide and project roadmap.

The six author-specific profiles added in Version 0.2 are Sorenson (1955/1985), Meldrum / Heartland (2003–2007), Ferguson–Hunter (1950), Pate (2002), Poulsen (2004), and Sudweeks (2013).

## Important catalog distinction

“Model family” and “author-specific model” are not interchangeable. For example, Heartland and Mesoamerican are broad families containing multiple proponents and changing map versions. A specific location claim should be attached to the author, publication, and map edition that actually makes it.

A “Cataloged” label means that a traceable catalog record and source trail have been identified. It does not mean the geographic identification is historically confirmed. “Research lead” indicates that a secondary listing or suggestion exists but the original proponent publication has not yet been identified or checked.

Inclusion is not endorsement. Claims by proponents, scholarly discussion, critiques, and responses are attributed separately. The project does not claim that any proposed New World geography has been confirmed.

## Run locally

1. Download or clone this repository.
2. Open the repository folder.
3. Double-click `index.html` to open the site in a modern browser.

The starter site uses plain HTML, CSS, and JavaScript. It does not require Node.js, a build step, a hosted database, API keys, paid services, or third-party JavaScript libraries.

## Publish with GitHub Pages

For a public repository on GitHub Free:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`.
4. Save and wait for the deployment.
5. GitHub will show the published address in the Pages settings.

The website's entry file, `index.html`, must remain at the repository root.

## Version 0.3 design changes\n\nThe visitor interface was simplified after usability feedback. A follow-up repair pass added a more deliberate atlas illustration, redesigned the profile header and content panels, and explicit close/back controls with backdrop dismissal. The visitor interface changes include: the primary navigation now has four destinations; the homepage presents three clear starting models and a short explanation of how to use the atlas; the catalog uses researcher/region search and family/type filters; the comparison page selects exactly two proposals; and long model details are divided into tabs. The map workspace remains available from the Research page instead of occupying a primary navigation slot.\n\n## Project structure

- `index.html` — page structure and content sections.
- `assets/css/styles.css` — responsive layout and visual design.
- `assets/js/app.js` — navigation, search, filters, detail panels, and comparison behavior.
- `assets/js/data.js` — model and source records.
- `PROJECT-PLAN.md` — development roadmap and research standards.
- `RESEARCH-LOG.md` — source notes and Version 0.2 research decisions.

## Research and accuracy policy

For every significant claim, record the original author, publication title, date, page or map reference, and a source that supports the exact claim. Discovery catalogs are useful for identifying proposals, but they are not substitutes for original publications.

Distinguish:

- a model family from an individual author's specific version;
- an original publication from a secondary model summary;
- a proponent's claim from independently established archaeological or historical evidence;
- published criticism from the proponent's response;
- an original published map from a modern reconstruction;
- a documented model from an unverified research lead.

The map workspace deliberately avoids invented pins, borders, or coordinates. Add geographic data only after identifying and documenting a sufficiently precise original source.

## No-cost design

The site is static and does not depend on subscriptions, paid APIs, a hosted database, or an external JavaScript package. GitHub Pages availability and usage remain subject to GitHub's current plan limits and terms.

GitHub Pages does not provide server-side accounts, comments, or form processing. Any future interactive feature that requires a server will be evaluated for a genuinely free and sustainable option before adoption.

## Licensing

No project-wide reuse license has been selected. Third-party maps, photographs, articles, and other material must retain their own copyright and licensing terms. Do not assume that material found online is free to republish. The project links to copyrighted publications rather than copying their maps or text.
