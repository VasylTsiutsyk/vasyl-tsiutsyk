# Vasyl Tsiutsyk Portfolio

Nuxt portfolio aimed at agencies, design studios, and product teams looking for HTML/CSS and Vue/Nuxt frontend development.

## Local development

Requires Node 20. Copy `.env.example` to `.env` and provide the three Squidex values. Then run:

```bash
npm ci
npm run dev
```

The site is built for GitHub Pages under `/vasyl-tsiutsyk/`. `npm run generate` creates the static site in `.output/public`. The deployment workflow supplies the same Squidex values through GitHub Actions secrets.

## Portfolio content

Projects are loaded server-side from Squidex during static generation. The homepage displays the six lowest `priority` values first and offers a button to reveal all projects. Each CMS project can provide:

| Field | Purpose |
| --- | --- |
| `title`, `img`, `link`, `technologies`, `priority` | Existing project card data |
| `summary` | One sentence describing the project and task |
| `role` | What Vasyl personally implemented |
| `outcome` | A verified result or deliverable |

The last three fields are optional. Add them to the Squidex schema and fill them for selected projects to turn the cards into short case studies. Do not add outcomes that cannot be verified. The server API accepts only HTTP and HTTPS project links.

The build fails if Squidex is unavailable so a deployment cannot silently replace the portfolio with an empty project section. Contact text and claims on the homepage should be reviewed whenever availability or services change.
