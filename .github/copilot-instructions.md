# Project: Our Little House, A Story in Seasons

You are helping me create a personal photo journal documenting the evolution of my house and garden over the years.

We are starting **completely from scratch**.

The previous Jekyll architecture has been abandoned. Do not reuse or migrate any existing Jekyll code.

## 1. Project objectives

The website has two purposes:

**Primary objective:** Create a beautiful, simple photo journal documenting:
- Flowers and garden evolution
- Vegetable gardening and harvests
- House improvements and DIY projects
- Seasonal memories
- Before-and-after transformations

The first chapter will be called **Season 1: Our First Year**.

Each following year will become a new season.

**Secondary objective:** Learn AI-assisted software development using GitHub Copilot in Visual Studio Code.

I have programming experience but want to improve my HTML, CSS and JavaScript skills.

Explain important technical decisions and help me understand the code.

## 2. Technology stack

Use:

- Node.js
- Eleventy (11ty) static site generator
- Markdown for editorial content
- Nunjucks templates for reusable HTML layouts
- Vanilla CSS
- Vanilla JavaScript
- Git and GitHub
- GitHub Pages for hosting

Requirements:

- No Ruby or Jekyll.
- No React, Vue or large frontend frameworks.
- Avoid unnecessary dependencies.
- Use a current stable Eleventy version compatible with the installed Node.js version.
- Use a simple, understandable build process.
- Keep the website entirely static.

Small JavaScript libraries may be introduced later when they provide a clear benefit.

## 3. Content architecture

All editorial content must be stored in Markdown files, separate from HTML templates.

Use YAML front matter for metadata.

Each highlight should support:

- Title
- Date
- Season
- Category
- Cover photograph
- Optional additional photographs
- Tags
- Short description

Use Eleventy collections to organize highlights automatically.

Adding a new Markdown file should automatically update the relevant pages without manually editing HTML.

Support categories such as:

- Garden and flowers
- Vegetables
- House improvements
- Seasonal memories

The architecture must make adding Season 2, Season 3 and subsequent years straightforward.

## 4. Website pages

Create an initial minimum viable website with:

### Homepage

- Website title and short introduction
- Large hero photograph
- Navigation to seasons
- Featured highlights
- Warm, minimalist design

### Season page

- Season title and introduction
- Highlights displayed as photograph cards
- Chronological organization
- Optional category filtering later

### Individual highlight page

- Title and date
- Main photograph
- Short Markdown description
- Optional photo gallery
- Navigation back to the season

Use reusable templates rather than duplicating HTML.

## 5. Visual design

The website should resemble a personal countryside photo journal.

Design characteristics:

- Natural colors
- Cream and warm-white backgrounds
- Soft greens and earthy tones
- Elegant, readable typography
- Large photographs
- Generous whitespace
- Simple navigation
- Responsive layout

Prioritize photographs over long articles.

Avoid unnecessary animations or visual effects.

The website must work well on desktop, tablet and mobile.

## 6. Repository organization

Propose and create a clean project structure similar to:

our-little-house/
- src/
  - _includes/
    - layouts/
  - highlights/
    - season-01/
  - assets/
    - css/
    - js/
    - images/
  - index.njk
- prompts/
- .github/
  - workflows/
  - copilot-instructions.md
- eleventy.config.js
- package.json
- README.md
- .gitignore

Use the Eleventy output directory `_site`.

Keep generated files out of Git version control.

Use a `.nojekyll` file in the generated output if appropriate for GitHub Pages deployment.

## 7. Example content

Create two clearly identified fictional example highlights:

1. First Spring Flowers
2. Our First Vegetable Garden

Use Markdown files with YAML front matter.

Use placeholder photographs or clearly marked image locations.

Do not invent actual personal memories or present example content as factual.

Make replacing the example content with real photographs and descriptions straightforward.

## 8. GitHub Pages deployment

The website will be hosted as a GitHub Pages project site.

Example URL:

https://USERNAME.github.io/our-little-house/

Important:

- Support deployment under a repository subpath.
- Avoid broken links caused by absolute root-relative URLs.
- Configure the correct base path.
- Use GitHub Actions to build and deploy the generated static website.
- Do not deploy Node.js dependencies or source files as the website.
- Document how to configure GitHub Pages.

## 9. Local development

Configure npm scripts for:

- Starting a local development server
- Building the production website

Document:

- Required Node.js version
- Dependency installation
- Local preview
- Production build
- GitHub deployment

Ensure the project works on Windows using Visual Studio Code.

## 10. AI development journal

Create a `prompts/` directory to document significant AI interactions.

Include a README explaining how to record:

- Date
- Objective
- AI tool and model
- Original prompt
- Result
- Files modified
- Lessons learned
- Related Git commit

Keep this directory separate from published website content.

Create `.github/copilot-instructions.md` containing permanent project guidelines.

These instructions should emphasize:

- Simplicity
- Maintainability
- Markdown-first content
- Minimal dependencies
- Clear explanations
- Incremental development

## 11. Documentation

Create a README.md explaining:

1. Project purpose
2. Technology stack
3. Repository structure
4. Local development
5. How to add a new highlight
6. How to add a new season
7. How to add photographs
8. How to deploy to GitHub Pages

## 12. Development approach

This is a learning project.

Please follow these principles:

1. Prefer simple solutions over clever ones.
2. Explain important architectural choices.
3. Avoid unnecessary abstractions.
4. Keep code readable and well organized.
5. Use meaningful filenames.
6. Explain unfamiliar concepts.
7. Do not introduce additional frameworks without justification.
8. Work incrementally.
9. Verify the build before declaring the project complete.

## 13. Initial implementation

Start by:

1. Checking the installed Node.js and npm versions.
2. Proposing the final repository structure.
3. Initializing a clean Eleventy project.
4. Creating the basic layouts and CSS.
5. Creating two example Markdown highlights.
6. Configuring Eleventy collections.
7. Generating the homepage and Season 1 page.
8. Adding local development commands.
9. Configuring GitHub Pages deployment.
10. Running the production build and checking for errors.

**Important:** Do not delete existing files automatically. If the working directory contains files, identify them first and explain what should be removed.

The first milestone is a working local website displaying Markdown highlights through reusable Eleventy templates.

Do not implement advanced features yet.

# Project guidelines

- Keep the site static and use Eleventy, Markdown, Nunjucks, vanilla CSS, and vanilla JavaScript.
- Prefer simple, readable solutions over clever abstractions or additional dependencies.
- Keep editorial writing and highlight metadata in Markdown; use templates for reusable HTML.
- Preserve the automatic collection-driven season and highlight pages when changing content architecture.
- Support GitHub Pages project-site subpaths; use Eleventy's `url` filter for internal links and assets.
- Make small, incremental changes and keep Windows/VS Code local development straightforward.
- Explain important technical decisions in plain language so changes support learning HTML, CSS, and JavaScript.
- Run the relevant build or test after code changes and report any limitation clearly.
