# Deploy Project Zero Store

Use a dedicated Vercel project and its public production domain for the recorded lab. Run all CLI commands from the repository root.

## One-time CLI setup

```bash
npm install -g vercel
vercel login
vercel link
```

Create or select the dedicated project when prompted. The link is stored under `.vercel/`, which Git ignores. `vercel.json` sets the Vite framework preset, `npm run build`, and the `dist` output directory.

### Disable Vercel Git deployments

The repository sets `git.deploymentEnabled` to `false` in `vercel.json`. Keep it false. For a CLI-only project, leave its Git repository disconnected. If an existing project already has a Git integration, open the Vercel project's **Settings → Git** and disconnect it to stop Git-triggered deployments before starting the lecture. CLI deployments remain available. [Vercel Git configuration](https://vercel.com/docs/project-configuration/git-configuration)

## Recurring manual deployments

| Target | Command | What to open |
| --- | --- | --- |
| Preview | `vercel` | The unique Preview deployment URL printed by the CLI |
| Production | `vercel --prod` | The project's stable production domain printed as the alias or listed in Vercel |

Both commands build the current directory. Local edits can be deployed before they are committed, which is useful for the manual bug demonstration. The build runs Vite and manual deployment does not invoke Vitest. Check the production domain in a private browser window before the recording. A protected preview can be opened in a browser signed into the linked Vercel account.

## Environments

| Environment | How the label is set |
| --- | --- |
| Development | `npm run dev` sets Vite's development mode. |
| Preview | Vercel sets `VERCEL_ENV=preview` for a CLI preview deployment. |
| Production | Vercel sets `VERCEL_ENV=production` for a CLI production deployment. The CD workflow also passes `VITE_APP_ENV=Production` to the prebuild. |
| Local build | `npm run build` without a platform environment produces a local build. `npm run preview` serves that existing bundle. |

Vite reads the Vercel system value through `VERCEL_ENV` or `VITE_VERCEL_ENV`. Vercel exposes system environment variables by default. If automatic exposure is disabled, set `VITE_APP_ENV=Preview` in the project's Preview environment and `VITE_APP_ENV=Production` in its Production environment. These public build-time values override the automatic label. The version defaults to the root `package.json` version and can be overridden with `VITE_APP_VERSION`. [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables)

For local overrides, copy `.env.example` to `.env.development.local`, uncomment the desired variables, and restart Vite. Rebuild or redeploy to change a deployed label or version. Variables prefixed with `VITE_` can reach the browser. Keep credentials in GitHub Secrets.

## GitHub Actions setup

### Publish the repository and require CI

1. Publish the initial commit on `main` to an empty GitHub repository and allow GitHub Actions. Confirm **Test and build** runs at least once so the check is available when editing rules.
2. Open **Settings → Rules → Rulesets** and create an active branch ruleset targeting `main`. Turn on **Require a pull request before merging** and **Require status checks to pass**.
3. Add **Test and build**, reported by the **Continuous Integration** workflow. For the lecture, keep the bypass list empty so a failing check blocks merges. Repository plan and permissions determine the availability of rulesets. [GitHub branch ruleset setup](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)

### Enable CD after the manual demonstration

1. Create a Vercel access token scoped to the team or account that owns the demo project. After `vercel link`, open the local `.vercel/project.json` to find `orgId` and `projectId`.
2. In **Settings → Environments**, create `production`. Add these environment secrets.

   | Secret | Value |
   | --- | --- |
   | `VERCEL_TOKEN` | Vercel access token |
   | `VERCEL_ORG_ID` | `orgId` from the link file |
   | `VERCEL_PROJECT_ID` | `projectId` from the link file |

3. Under **Settings → Secrets and variables → Actions → Variables**, create `PRODUCTION_URL` with the stable public HTTPS production address. Use the production alias, since Vercel can protect generated deployment URLs even for production builds. [Vercel deployment protection](https://vercel.com/docs/deployment-protection)
4. When the manual demonstration is complete and the corrected store is back in production, set the repository variable `ENABLE_PRODUCTION_DEPLOY` to the string `true`. An unset variable or any other value keeps the deployment job skipped. The next push to `main`, including a PR merge, starts the workflow.
5. Open **Actions → Continuous Deployment**. The workflow tests and builds first. The deployment job then pulls Vercel's production configuration, builds the Vercel output, deploys it with `--prebuilt --prod`, and verifies that the public production URL responds with storefront HTML. A failed deploy command or verification fails the job. [Vercel's GitHub Actions guide](https://vercel.com/kb/guide/how-can-i-use-github-actions-with-vercel)

To return to manual-only operation for another class, set `ENABLE_PRODUCTION_DEPLOY` to `false` before pushing a new commit. If authentication fails, confirm the token's scope and the project identifiers. If verification returns an authentication page, check that the stable production domain is public and belongs to the linked project.
