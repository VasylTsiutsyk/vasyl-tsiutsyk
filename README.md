# Vasyl Tsiutsyk Portfolio

## Squidex projects

Copy `.env.example` to `.env` and set `SQUIDEX_CLIENT_ID`, `SQUIDEX_CLIENT_SECRET`, and `SQUIDEX_APP_NAME` to the credentials for your Squidex app. A 401 from the token endpoint means Squidex rejected the client ID or secret. The homepage still renders, but its project sections need a successful Squidex request.

The GitHub Pages workflow reads the same three values from repository Actions secrets when generating the static site.

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
