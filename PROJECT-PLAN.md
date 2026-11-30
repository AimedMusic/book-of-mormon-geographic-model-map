# Project plan

## Mission

Build an independent, educational, source-led directory and comparison atlas for published and proposed Book of Mormon geography models. The project does not endorse a model or claim that a particular real-world location has been confirmed.

## Working principles

1. Attribute every claim to the individual author and publication that makes it.
2. Distinguish model families from author-specific maps and versions.
3. Keep documented proposals separate from unverified research leads.
4. Separate proponents' arguments, independent research, published criticism, and responses.
5. Do not create exact map pins or borders from vague textual descriptions.
6. Record copyright and reuse permission for maps and images before republishing them.
7. Prefer free, open, and locally stored technologies; do not add paid APIs or subscriptions without explicit project approval.

## Current prototype — Version 0.3.1

- [x] Responsive single-page static website.
- [x] Searchable model catalog with cataloged / research-lead distinction.
- [x] Author-specific profiles with proponents, dates, principal works, north/south lands, geographic claims, source basis, and review date.
- [x] Two- or three-model comparison table.
- [x] Map workspace that intentionally contains no proposed coordinates.
- [x] Research guide, source register, and project roadmap.
- [x] Simplify navigation to four primary destinations.
- [x] Redesign homepage with clear next steps and project facts.
- [x] Increase typography, spacing, contrast, and mobile layout.
- [x] Organize model profiles into four tabs.
- [x] Redesign profile header, quick-reference panel, geography cards, source cards, and profile footer.
- [x] Add Close and Back to atlas controls, Escape-key dismissal, and click-outside dismissal.
- [x] Replace the decorative contour ellipses with a self-contained SVG globe illustration.
- [x] Replace the long comparison checkbox list with two model selectors.
- [x] No JavaScript framework, build step, external font, map tile service, API key, or backend.
- [x] Add six author-specific profiles: Sorenson 1955/1985, Meldrum / Heartland 2003–2007, Ferguson–Hunter 1950, Pate 2002, Poulsen 2004, and Sudweeks 2013.

## Roadmap\n\n### Phase 0 — Usability and visual hierarchy\n- [x] Reduce visible navigation and competing calls to action.\n- [x] Increase body text size and whitespace.\n- [x] Keep detailed information available but reveal it progressively.\n- [ ] Conduct owner-led desktop and mobile usability review after the 0.3.1 repair.

### Phase 1 — Foundation
- [x] Create repository and static-site structure.
- [x] Add homepage, model library, comparison, map workspace, and research guide.
- [x] Add starter discovery records and transparent uncertainty labels.
- [x] Test JavaScript syntax, model/source references, and required files.
- [ ] Complete desktop and mobile browser testing with project owner.
- [x] Enable GitHub Pages (owner completed setting).

### Phase 2 — Source verification
- [x] Add author-specific publication histories and source links for the first six profiles.
- [x] Record key proposed land northward / land southward and geographic identifications where a source summary supplies them.
- [x] Flag the Poulsen 2004 table / narrative discrepancy rather than silently resolving it.
- [ ] Inspect the original 1950 Ferguson–Hunter maps directly.
- [ ] Compare Sorenson's published map editions and sourcebook summaries.
- [ ] Review the complete Meldrum map sequence and separate later revisions.
- [ ] Obtain and check Pate's 2002 book and map in full.
- [ ] Locate Sudweeks's original publication; it remains a research lead.
- [ ] Collect published responses / critiques for each named proposal.
- [ ] Verify the primary source and map edition for every remaining model-directory entry.

### Phase 3 — Model profiles
- [x] Add consistent profile fields for proponents, date, publications, scope, neck, Sidon, Cumorah, landing, evidence, critiques, and map status.
- [ ] Add explicit page / figure / map citations to every individual geographic claim.
- [ ] Add bibliographies and researcher profiles.
- [ ] Add a change log and editorial review date to every completed profile.

### Phase 4 — Interactive maps
- [ ] Decide on a free, local-data mapping approach.
- [ ] Gather original map images with rights and source information.
- [ ] Digitize only sufficiently documented locations and boundaries.
- [ ] Mark uncertain and reconstructed placements visibly.
- [ ] Add layer toggles and comparison controls.

### Phase 5 — Public research resource
- [ ] Add a timeline of proposal publications.
- [ ] Add a scripture reference index.
- [ ] Add a correction and contribution process that does not require paid services.
- [ ] Add accessibility, mobile, and cross-browser checks.

## Standard profile fields

- Model name and author(s)
- Model family / version
- Publication title, date, edition, and page references
- Proposed geographic scope
- Land northward and land southward
- Lehi's landing location
- Land of Nephi and land of Zarahemla
- River Sidon
- Land Bountiful and land Desolation
- Narrow neck of land
- Hill Cumorah
- Seas, directions, distances, and travel routes
- Archaeological / historical arguments cited by proponents
- Independent contextual research
- Published critiques and proponent responses
- Original map and map-reuse status
- Unresolved questions
- Research status and last-reviewed date

## Current catalog cautions

The catalog is a discovery starting point, not a complete or authoritative census of every model. Broad labels can cover multiple distinct proposals. “Cataloged” means a traceable listing and a starting source record exist; it does not mean that all details have been verified against the original publication, or that the geography has been established. “Research lead” indicates that a named suggestion or secondary catalog record has not yet been tied to a sufficiently verified primary publication.

The Heartland and Mesoamerican entries are family overviews; individual variants are separate records. The Meldrum profile reflects one early cataloged formulation and notes that proponents have adjusted maps over time. The Idaho entry remains an unverified research lead because the intended proposal has not yet been identified.

## How to contribute research

For each source, save:
- Full bibliographic citation
- Stable URL or library catalog record
- Exact page / figure / map number
- Short neutral summary of the claim
- Whether the source is primary, secondary, advocacy, critique, or reference material
- Any reuse restrictions for maps and figures

A discovery index can point us toward a claim, but the claim should not be treated as verified until the original source is checked.
