# Our Little House

A personal photo journal about the changing house and garden, told one season at a time. The first chapter is **Season 1: Our First Year**. The two included highlights are explicitly fictional examples, ready to replace with real photographs and writing.

## Technology

- Node.js and Eleventy 3 (11ty) build a static site from Markdown and Nunjucks.
- Vanilla CSS and JavaScript keep the site lightweight.
- GitHub Actions builds and deploys the static output to GitHub Pages.
- No Ruby, Jekyll, frontend framework, or runtime server is required.

## Project structure

```text
src/
  _data/                 Shared site details
  _includes/
    layouts/             Reusable page layouts
    components/          Reusable page components
  assets/
    css/                 Styles
    images/              Placeholder and journal photographs
  highlights/
    season-01/           Markdown entries for Season 1
  seasons/               Markdown season introductions
  index.md               Markdown homepage content
prompts/                 Private-to-the-site AI development journal
.github/
  workflows/             GitHub Pages deployment
  copilot-instructions.md
eleventy.config.js
package.json
```

Eleventy writes the generated site to `_site/`. That directory and `node_modules/` are ignored by Git.

## Local development

Install Node.js 18 or newer and npm. Node.js 22 LTS is a good choice for a new setup; this project was also checked with Node.js 26 and npm 11.

From the project directory in the VS Code terminal:

```powershell
npm install
npm start
```

Open the local address printed by Eleventy (usually `http://localhost:8080/`). The development server rebuilds the site when files change.

Create a production build with:

```powershell
npm run build
```

The result is in `_site/`. To preview the exact project-site subpath locally, set `ELEVENTY_PATH_PREFIX` before building, for example in PowerShell:

```powershell
$env:ELEVENTY_PATH_PREFIX = "/house-blog/"
npm run build
Remove-Item Env:ELEVENTY_PATH_PREFIX
```

The default prefix is `/`, which is convenient for local development. GitHub Actions sets the prefix from the repository name during deployment.

## Add a highlight

1. Add a Markdown file under `src/highlights/season-01/`, for example `summer-roses.md`.
2. Copy the front matter shape from either example. Set `title`, `date`, `season`, `category`, `cover`, `coverAlt`, `description`, and `tags`. Set `featured: true` if it should also appear on the homepage.
3. Write the entry in Markdown below the front matter. The `layout` and `highlights` collection tag connect it to the reusable highlight page and season list.
4. Build or run the development server. The new entry automatically appears in its season and, if featured, on the homepage.

The available categories include **Garden and flowers**, **Vegetables**, **House improvements**, and **Seasonal memories**. `tags` includes the Eleventy collection tag `highlights` as well as descriptive tags; the page template omits the collection tag from the visible tag list.

## Add a season

1. Create a Markdown introduction under `src/seasons/`, following `season-01.md`.
2. Give it a unique `season` value (for example `season-02`), the next `seasonOrder`, a title, a `seasons` collection tag, and the `layouts/season.njk` layout.
3. Add its highlights under `src/highlights/season-02/` and set each highlight's `season` to the same value.

Season navigation and highlight lists are generated from the collections, so no HTML navigation needs to be maintained by hand.

## Add photographs

Copy image files into `src/assets/images/` and refer to them from front matter with a site path such as `/assets/images/summer-roses.jpg`. Include descriptive `coverAlt` text. The build applies the correct base path to these links for GitHub Pages.

An optional `gallery` can be added to highlight front matter as a list:

```yaml
gallery:
  - src: /assets/images/rose-close-up.jpg
    alt: A close-up of the first rose
```

The included SVG illustrations are marked placeholders, not personal photographs. Replace them and update the matching front matter paths and alt text.

## GitHub Pages deployment

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. Push to the `main` branch (or run the workflow manually from **Actions**). The workflow builds `_site/` and deploys only that generated static site.
4. GitHub Pages shows the published URL under **Settings → Pages**.

The workflow sets Eleventy's `pathPrefix` to `/<repository-name>/`, as required for a GitHub Pages project site. Source files and Node dependencies are not published. A `.nojekyll` file is included in the generated output to prevent GitHub Pages from treating the site as Jekyll.
