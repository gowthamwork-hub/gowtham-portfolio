# React + Vite Portfolio --- GitHub Pages Deployment

## 1. Project overview

-   Portfolio: Gowtham A --- Senior React Native Developer
-   Repository: https://github.com/gowthamwork-hub/gowtham-portfolio
-   Live site: https://gowthamwork-hub.github.io/gowtham-portfolio/
-   Local project: `D:\gowtham-work`
-   Stack: React 19, Vite 8, TypeScript, Tailwind CSS, TanStack Start/Router
-   Hosting: GitHub Pages (static hosting), GitHub Actions (CI/CD)
-   Status: production build successful; local preview and live site confirmed by the owner.

## 2. Deployment approach

The original application uses TanStack Start and Nitro for server-side rendering and API routes. Initial static prerender attempts failed, including a missing server entry and an HTML input error during SSR compilation. We retained the original architecture and created a separate Vite client-side build for GitHub Pages.

## 3. Separate Vite configuration

Create `vite.github.config.ts` in the project root:

``` ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/gowtham-portfolio/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname,
    },
  },
  build: { outDir: "dist-github" },
});
```

The base path matches the repository name. The separate output folder avoids mixing the static build with the original server build. If the alias causes problems on Windows in future, use `fileURLToPath(new URL("./src", import.meta.url))` from `node:url`.

## 4. HTML and React entry points

The root `index.html` needs a React mount element and the dedicated entry script. Minimal example (retain existing title and metadata):

``` html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Gowtham A | Portfolio</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.github.tsx"></script>
  </body>
</html>
```

Create `src/main.github.tsx`:

``` tsx
import React from "react";
import { createRoot } from "react-dom/client";
import { Portfolio } from "./routes/index";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("Root element not found");

createRoot(root).render(
  <React.StrictMode>
    <Portfolio />
  </React.StrictMode>
);
```

In `src/routes/index.tsx`, export the existing `Portfolio` component. The successful troubleshooting approach was to add the following at module scope, at the bottom of the file:

``` tsx
export { Portfolio };
```

Alternatively, declare it as `export function Portfolio()`. Use only one export approach. Keep the existing TanStack route configuration and component contents unchanged.

## 5. Build and test locally

From the project root:

``` powershell
npm ci
npx vite build --config vite.github.config.ts
npx vite preview --config vite.github.config.ts --port 4174
```

Open http://localhost:4174/gowtham-portfolio/ . The build produces `dist-github/index.html` and compiled JavaScript, CSS and image assets. The local preview confirmed that the portfolio hero, styling, navigation layout and images render correctly.

Stop the preview with `Ctrl+C`.

## 6. Ignore generated output

Add to `.gitignore`:

``` gitignore
# GitHub Pages build output
dist-github/
```

Verify with:

``` powershell
git check-ignore dist-github/
git status --short
```

GitHub Actions generates the output during deployment; generated assets do not need to be committed. Already tracked files are not automatically untracked by `.gitignore`. Keep secrets and private environment files out of Git.

## 7. GitHub Actions workflow

The project uses `.github/workflows/deploy.yml`, named **Deploy Portfolio to GitHub Pages**. Its essential behavior is to install dependencies, build with the dedicated Vite config, upload `dist-github`, and deploy to Pages. The following is a reference implementation, not a verbatim copy of the deployed workflow:

``` yaml
name: Deploy Portfolio to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: false
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: npm
      - run: npm ci
      - run: npx vite build --config vite.github.config.ts
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist-github
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

Use a Node version compatible with the project's dependencies. Preserve the working workflow rather than replacing it unnecessarily.

## 8. Configure GitHub Pages

1.  Open repository **Settings → Pages**.
2.  Under **Build and deployment → Source**, select **GitHub Actions**, not **Deploy from a branch**.
3.  Open the repository **Actions** tab and select the existing deployment workflow.
4.  Choose **Run workflow → main → Run workflow**.
5.  Wait for the green success indicator and open the live URL in a fresh browser window.

The final manual workflow (#4) completed successfully in 43 seconds. The owner confirmed that the live portfolio loaded successfully.

## 9. Troubleshooting history

  ----------------------------------------------------------------------------------------------------------------------------------------------------
  Issue                                                 Resolution
  ----------------------------------------------------- ----------------------------------------------------------------------------------------------
  TanStack/Nitro static build errors                    Separate client-side Vite build

  Missing export / TypeScript local declaration error   Export the existing Portfolio function

  Blank local preview                                   Isolated React rendering with a minimal test, then restored the actual component and CSS

  Hundreds of generated untracked files                 Recommended ignoring `dist-github/`

  Blank live GitHub Pages site                          Changed Pages source from main branch root to GitHub Actions and reran the existing workflow
  ----------------------------------------------------------------------------------------------------------------------------------------------------

## 10. Future updates

``` powershell
git status
git add <changed-files>
git commit -m "Update portfolio"
git push origin main
```

Replace `<changed-files>` with the intended file paths. Check Actions after pushing. Test locally before publishing significant changes.

## 11. Remaining checks and limitations

-   Verify mobile/tablet layout, project dialogs, external links and résumé download.
-   Verify favicon, canonical URL and SEO metadata. TanStack route head metadata is not automatically rendered by the standalone React entry; include necessary static metadata in `index.html`.
-   Use `import.meta.env.BASE_URL` for public assets such as the résumé and favicon when needed.
-   GitHub Pages cannot execute the original server-side `/api/chat` endpoint. The Ask me chatbot needs a separately hosted backend or a static fallback. Never expose private API keys in frontend code.
-   The live homepage was confirmed; these additional features were not independently tested. The exact final repository contents and workflow YAML were not independently retrieved.
