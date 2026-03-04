# jbook — Interactive JavaScript Notebook

> **Disclaimer:** This project is a personal implementation built while following the Udemy course
> [React and TypeScript: Build a Portfolio Project](https://www.udemy.com/course/react-and-typescript-build-a-portfolio-project/)
> by Stephen Grider. It contains some minor changes, but overall is almost exact implementation of course content.

Interactive notebooks for JavaScript.

---

## Packages

This is a Lerna monorepo containing three packages:

| Package | npm name | Description |
|---|---|---|
| `packages/cli` | `protagonist-jsnote` | CLI entry point — parses commands and starts the app |
| `packages/local-api` | `@protagonist-jsnote/api` | Express server that persists the notebook file and proxies the client in development |
| `packages/local-client` | `@protagonist-jsnote/client` | React/Redux frontend with Monaco editor, esbuild-wasm bundler, and Markdown support |  

Packages are published to npm registry:  
* [protagonist-jsnote](https://www.npmjs.com/package/protagonist-jsnote) - bundled CLI package
* [@protagonist-jsnote/client](https://www.npmjs.com/package/@protagonist-jsnote/client) - client package (frontend)
* [@protagonist-jsnote/api](https://www.npmjs.com/package/@protagonist-jsnote/api) - API package  

---

## Usage

### Install globally and run

```bash
npm install -g protagonist-jsnote

# Open (or create) the default notebook
protagonist-jsnote serve

# Open a specific file
protagonist-jsnote serve my-notes.json

# Run on a custom port (default: 4005)
protagonist-jsnote serve my-notes.json --port 3000
```

### Development (from source)

```bash
# Install dependencies for all packages
npm install

# Start all packages in watch mode (TypeScript + React dev server)
npm start

# Run the CLI directly against the source (no build needed)
cd packages/cli
npm run command -- serve [filename] [--port <port>]
```

---

## How it works

1. The CLI launches an Express server that reads/writes a local JSON file (the notebook).
2. The React app is served from the same server — either proxied from the dev server or from the
   production build baked into `@protagonist-jsnote/client`.
3. Each code cell is bundled in-browser using **esbuild-wasm**, so no server-side execution is
   needed. Output is rendered in a sandboxed `<iframe>`.
4. `show()` is a built-in helper available in every code cell to render any value or React element
   directly into the preview pane.
