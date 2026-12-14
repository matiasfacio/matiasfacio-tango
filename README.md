# Matias Facio – Tango Argentino

Website for Matias Facio, built with React 18 and [Vite](https://vite.dev).

## Requirements

- Node.js 26 (the exact version is in `.nvmrc`; with nvm, run `nvm install && nvm use`)
- Yarn 1. Node 25+ no longer ships Corepack, so install it once per Node version:

  ```sh
  npm install -g yarn@1
  ```

## Setup

```sh
yarn install
```

Create a `.env` file in the project root for the weather widget:

```sh
REACT_APP_APP_ID=your-openweathermap-api-key
```

Only variables starting with `REACT_APP_` are exposed to the app (see `envPrefix` in `vite.config.js`). Read them with `import.meta.env.REACT_APP_...`.

## Scripts

| Command        | What it does                                                    |
| -------------- | --------------------------------------------------------------- |
| `yarn start`   | Starts the dev server at http://localhost:3000 with hot reload  |
| `yarn dev`     | Same as `yarn start`                                            |
| `yarn build`   | Builds the production site into `build/`                        |
| `yarn preview` | Serves the contents of `build/` locally to check the production build |

## Project structure

- `index.html` – the HTML entry point (Vite keeps it in the project root, not in `public/`)
- `src/` – React components; files containing JSX use the `.jsx` extension
- `public/` – static files copied as-is into `build/` (favicons, `impressum.html`, `robots.txt`, …)
- `vite.config.js` – Vite configuration

## Deployment (Netlify)

- Build command: `yarn build`
- Publish directory: `build`
- Node version: read from `.nvmrc`. A `NODE_VERSION` environment variable in the Netlify dashboard overrides it.
- Set `REACT_APP_APP_ID` in Netlify's environment variables, because `.env` is not committed.

The site uses `HashRouter`, so no redirect rules are needed.
