Deploying to Vercel

This project is a Vite + React app. To deploy to Vercel there are two simple options:

1) Git Integration (recommended)
- Push your repository to GitHub/GitLab/Bitbucket.
- In Vercel, import the project from your Git provider.
- The `vercel.json` already instructs Vercel to use `@vercel/static-build` with `dist` as the output.
- Set the Build Command to `npm run build` and the Output Directory to `dist` (Vercel often auto-detects this).

2) Vercel CLI
- Install the Vercel CLI: `npm i -g vercel`.
- Run `vercel` from the project root and follow the prompts.

Notes
- The `vercel.json` routes rewrite ensures SPA routing works (all routes serve `index.html`).
- If you previously uploaded a ZIP to Netlify, prefer a Git-based flow: it keeps automatic rebuilds on push.

