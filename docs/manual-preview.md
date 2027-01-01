# AgentOS manual preview

This repository can build the current AgentOS prototype and, only after an explicit manual confirmation, publish it as a public GitHub Pages preview.

## Safety and scope

- The preview is public. Do not put secrets, API keys, personal data, or private test data into the application.
- A push to the preview setup branch runs tests and builds the site but does not publish it.
- After this workflow is merged into the default branch, a manual workflow run is required to publish.
- The publication input defaults to `false`. The deploy job runs only when the operator deliberately changes it to `true`.
- The source branch is restricted to `docs/roastme-first-mvp-workflow`; this keeps the preview on the reviewed development branch.
- This is a static frontend demo. It does not add authentication, a backend, durable storage, or real model/API calls.
- GitHub Pages is suitable for a public static preview in this public repository; it is not a private staging environment.

## One-time repository setting

After the workflow PR is merged, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**. Do not start a publishing run until you are ready for the preview to become publicly accessible.

GitHub documents this setting here: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Verify without publishing

The setup branch automatically runs `npm ci`, `npm test`, and a Vite production build with the repository path `/AgentOS/`. This validates the build path without creating a public website.

## Publish after explicit approval

Once the workflow is on the default branch and the Pages source is set to GitHub Actions:

1. Open **Actions → AgentOS Manual Preview → Run workflow**.
2. Keep the source branch set to `docs/roastme-first-mvp-workflow`.
3. Leave **I explicitly approve publishing this build publicly on GitHub Pages** set to `false` for a build-only run.
4. To publish, deliberately set that input to `true` and start the workflow.

A successful deployment will expose the public site URL in the workflow run and in **Settings → Pages**. Publishing is not triggered by ordinary pushes or pull requests.
