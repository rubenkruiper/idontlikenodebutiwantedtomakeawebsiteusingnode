# Personal Portfolio Website

Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Deployed as a static site on GitHub Pages.

## Development

```bash
npm install       # Install dependencies
npm run dev       # Start dev server at http://localhost:3000
npm run lint      # Lint with ESLint
```

## Generating the Static Site

The site uses Next.js's static export (`output: "export"`), which compiles all pages to plain HTML/CSS/JS.

```bash
npm run build
```

Output is written to the `out/` directory. You can preview it locally with any static file server, e.g.:

```bash
npx serve out
```

## Deploying to GitHub Pages

### One-time setup (do this once per repo)

1. Go to **Settings → Pages** in your GitHub repository.
2. Under **Source**, select **GitHub Actions**.

### Automatic deployment

Every push to the `master` branch triggers the [deploy workflow](.github/workflows/deploy.yml), which:

1. Installs dependencies (`npm ci`)
2. Builds the static site (`npm run build`)
3. Publishes the `out/` directory to GitHub Pages

### Manual deployment

You can also trigger the workflow manually from the **Actions** tab in GitHub — select **Deploy Website to GitHub Pages** and click **Run workflow**.
