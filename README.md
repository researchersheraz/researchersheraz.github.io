# Ahmad Sheraz — modular academic portfolio

A lightweight GitHub Pages website. Jekyll assembles independent HTML sections at build time. No external frameworks, runtime fetches or npm packages are needed. Do **not** add a `.nojekyll` file: it disables the includes.

## Edit one section at a time

| What to change | File |
| --- | --- |
| Homepage name, headline, photo | `_includes/sections/home.html` |
| Biography | `_includes/sections/about.html` |
| Research interests | `_includes/sections/interests.html` |
| Thesis and manuscripts | `_includes/sections/research.html` |
| Projects | `_includes/sections/projects.html` |
| Skills | `_includes/sections/skills.html` |
| Experience | `_includes/sections/experience.html` |
| Education | `_includes/sections/education.html` |
| Awards | `_includes/sections/awards.html` |
| Conference contributions | `_includes/sections/conferences.html` |
| Contact | `_includes/sections/contact.html` |
| Navigation | `_includes/header.html` |
| SEO and page title | `_includes/head.html` |
| Footer | `_includes/footer.html` |
| Section order | `index.html` |
| Theme colors, fonts | `assets/css/base.css` |
| Shared layout and mobile navigation | `assets/css/layout.css` |
| Section styles | `assets/css/sections.css` |
| Theme/menu behavior | `assets/js/site.js` |
| Photographs | `assets/photos/` |

## Publish on GitHub Pages

1. Download/extract the ZIP. Upload its **contents** (not the enclosing folder) to a new `portfolio-redesign` branch of `researchersheraz/researchersheraz.github.io`. Replace existing `index.html`, `cv.html` and `README.md`; preserve any unrelated files until reviewed.
2. Remove `.nojekyll` if present, since this design relies on native Jekyll includes. Do not upload any public CV PDF. The new `cv.html` simply redirects old links back to the homepage.
3. Review the branch and merge into `main` after approval. In Settings > Pages choose Deploy from a branch, `main`, `/ (root)`, if that is not already the configuration.
4. GitHub Pages builds the site automatically. Old `site.css` and `site.js` are unused and may be deleted after review; old assets can be cleaned up once you confirm no other pages need them.

## Preview

Open the separately supplied standalone preview HTML in a browser. It includes photos, CSS and JavaScript inline for local review. The preview is **not** a source file; edit the corresponding section in `_includes/sections` instead. For a Jekyll local build, install Jekyll and run `jekyll serve` from the source root.

## Content and image notes

The latest user-approved AI-assisted professional headshot is used. Thesis and GeoBridge photographs are the supplied originals; the presentation award image is a square crop of the original with modest contrast and sharpening, rather than an AI recreation of the award. Award title follows the user's latest wording (Best Presentation Award); verify the official English title against the certificate before publishing. Manuscripts are identified as in preparation. The education card lists master's studies, institution, specialization and GPA without claiming the degree has been conferred. No public CV is included; earlier versions may remain in Git history. The about text reflects the user's edited version (student researcher).
