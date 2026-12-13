# GitHub Pages

The public repository is [akaKimAnh/learn_ba](https://github.com/akaKimAnh/learn_ba). The full application is configured for deployment through the **GitHub Pages** workflow in `.github/workflows/pages.yml`. The workflow installs the lockfile, validates content, runs lint, formatting, type and unit checks, builds the app, checks the offline artifact and runs Chromium tests before uploading `dist/`. The first public version was a standalone catalog. Its Git history preserves that release.

The build uses relative asset URLs and hash routing so Pages can serve it at the `/learn_ba/` subpath. The PWA manifest and service worker use the directory containing the application as their scope. IndexedDB data is scoped to the origin and browser profile. To keep progress when moving between localhost and Pages, export a JSON backup from Settings on the old site and import it on the new site.

## Update the site

Use Node.js 22. Edit the lesson and its matching translation, then run the checks.

```sh
npm ci
npm run content:check
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
npm run test:artifact
npx playwright install chromium
npm run test:e2e
```

Review the staged paths, commit the changes and push to `main`. GitHub Pages uses **Settings → Pages → Source → GitHub Actions**. After the workflow succeeds, open the reported URL and run the published smoke test.

```sh
gh run list --repo akaKimAnh/learn_ba --workflow pages.yml --limit 1
gh api repos/akaKimAnh/learn_ba/pages --jq .html_url
node tests/pages-smoke.mjs https://akakimanh.github.io/learn_ba/
```

The smoke test opens the roadmap, selects its first lesson, switches languages and verifies the saved section after refresh and during offline use. Use it alongside the full test suite.
