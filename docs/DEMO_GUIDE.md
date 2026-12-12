# Live lecture guide

Before recording, complete the one-time CLI link and publish the repository to GitHub following [Deployment](DEPLOYMENT.md). Use a dedicated educational Vercel project with a public production domain. Keep `ENABLE_PRODUCTION_DEPLOY` unset until Scenario 8. Start with a clean working tree and note the stable production URL.

## 1. A working website

Run the local checks and start the development server.

```bash
npm ci
npm test
npm run build
npm run dev
```

Open the printed localhost URL. Localhost points to the machine running Vite. Add headphones to the cart and show the 1,000 EGP original price, the 900 EGP payable price, and the checkout confirmation. Open the production domain in a second tab. If this is the first run, start with a baseline `vercel --prod` from a second terminal. Compare the Development and Production footer labels. Production serves the files built for a published deployment.

## 2. Manual deployment

Change the version in `package.json` and keep the lockfile version in sync with one command.

```bash
npm version 1.0.1 --no-git-tag-version
```

If Vite does not reload its config, restart it. Show `v1.0.1` locally and refresh the production tab to show its earlier version. From the same project in another terminal, run `vercel --prod`. Once it finishes, refresh the production domain and show `v1.0.1` in the footer.

## 3. Breaking production

In [the pricing module](../src/pricing.js), replace this line inside `calculatePrice`.

```js
return price - (price * discount / 100);
```

Use this line for the deliberate bug.

```js
return price - (price * discount);
```

Keep `payableCents` unchanged. Run `vercel --prod` against only the dedicated classroom project. Show the successful deployment, the 0 EGP product prices, and the 0 EGP payable total after adding an item. With the mutated formula, 1,000 EGP at a 10% discount computes to −9,000 EGP before the UI floors it at zero. Vite built and published valid JavaScript, which is different from validating the business rule.

## 4. Local testing

With the mutation still in place, run `npm test`. Open the 10% test output and compare expected `900` to actual `-9000`. The affected discount and cart tests fail even though Vite can build the bundle. Restore the original formula, run `npm test` again, and show the passing results. Redeploy the corrected store with `vercel --prod` and show a 900 EGP headphone price on the production domain.

## 5. Multiple environments

Change the hero heading in `index.html` to `Preview the next store update.` Show it locally, then run `vercel`. Open the unique URL printed by Vercel and point out the changed heading and Preview footer. Refresh the production domain and compare it with the preview. A preview gives the team a shareable place to verify a change before publishing it to the stable production address. Restore the heading. If Scenario 2's version bump was temporary, use `npm version 1.0.0 --no-git-tag-version` to reset it locally.

## 6. GitHub Actions fundamentals

Copy the Hello World example into the active workflow directory on a demo branch and open a PR. Merge it when green so GitHub can expose the manual trigger on the default branch.

```bash
git switch -c lecture/actions-intro
cp docs/workflow-examples/01-hello-world.yml .github/workflows/hello-world.yml
git add .github/workflows/hello-world.yml
git commit -m "Add lecture Hello World workflow"
git push -u origin lecture/actions-intro
```

In **Actions → Hello World**, choose **Run workflow** and open the job log. An event triggers a workflow. A workflow contains jobs, a runner provides the machine for each job, and steps execute in order within the job. `run` executes shell commands, `uses` invokes an action, and `with` passes an action's inputs. Open the [context example](workflow-examples/04-context.yml) to show how an expression such as `${{ github.event_name }}` supplies event data. Use examples 08 and 09 to compare independent jobs with jobs ordered by `needs`. Examples run only after being copied into `.github/workflows/` and receiving their configured event.

## 7. Pull request testing

Confirm the [required check](DEPLOYMENT.md#github-actions-setup) is active. Branch from the updated default branch.

```bash
git switch main
git pull --ff-only
git switch -c lecture/pricing-check
```

Apply the same mutation from Scenario 3. Add a valid visible change alongside it, such as setting the version to `1.0.2` with `npm version 1.0.2 --no-git-tag-version`. This leaves a substantive change in the PR when you fix the bug.

```bash
git add src/pricing.js package.json package-lock.json
git commit -m "Demonstrate a pricing regression"
git push -u origin lecture/pricing-check
```

Open a PR targeting `main`. Wait for the failing **Test and build** check and show the blocked merge. Restore the original formula, then run the following commands.

```bash
npm test
git add src/pricing.js
git commit -m "Restore percentage calculation"
git push
```

Wait for the required check to pass, then merge the PR. The deployment job is still skipped with the flag unset.

## 8. Automated deployment

Configure the `production` environment, three Vercel secrets, and `PRODUCTION_URL` as described in [Deployment](DEPLOYMENT.md#enable-cd-after-the-manual-demonstration). Set `ENABLE_PRODUCTION_DEPLOY=true`. Branch from the latest `main`, make a visible version change, and open a new PR.

```bash
git switch main
git pull --ff-only
git switch -c lecture/production-release
npm version 1.0.3 --no-git-tag-version
git add package.json package-lock.json
git commit -m "Release the lecture storefront update"
git push -u origin lecture/production-release
```

Wait for CI and merge the PR. In **Actions → Continuous Deployment**, follow **Validate production candidate** and then **Deploy and verify production**. Show the test, build, deployment and HTTP verification logs. Finally open the production domain and confirm `Production · v1.0.3` and the correct prices. In the manual demonstration the operator ran a terminal command. In this scenario the push to `main` triggered deployment after the workflow's validation passed.
