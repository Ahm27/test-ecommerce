# Project Zero Store

Project Zero Store is a university CI/CD lab built around a working storefront. Students can add four tech products to a cart, apply the automatic 10% first-order offer, and simulate checkout. All prices use EGP. The cart resets on refresh and the demo collects no customer or payment information.

The stack is HTML5, CSS3, vanilla JavaScript, Vite, Vitest, GitHub Actions, and Vercel CLI. Product data and generated product photos are included locally.

## Start locally

Install Git and Node.js 24 LTS with npm. GitHub and Vercel accounts are needed for the remote portions of the lab.

```bash
npm ci
npm run dev
```

Open the localhost URL printed by Vite, normally http://localhost:5173.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server with live updates |
| `npm run build` | Build static files into `dist/` |
| `npm run preview` | Serve the current `dist/` build locally |
| `npm test` | Run all unit tests once |
| `npm run test:watch` | Re-run tests when files change |

## Pricing and testing

`src/pricing.js` accepts finite, non-negative numeric prices and numeric discounts from 0 through 100 inclusive. Cart quantities must be positive integers. Invalid inputs throw `RangeError`. The pricing formula is independent of the DOM. Displayed prices and the cart use payable amounts rounded to the nearest piastre per item and floored at zero. Vitest covers discount percentages, invalid input, rounding, and cart totals. The [lecture guide](docs/DEMO_GUIDE.md) shows the exact one-line bug and the expected test failures.

## Deploy manually

Run these commands once from the project directory. Link a dedicated Vercel project for the lecture.

```bash
npm install -g vercel
vercel login
vercel link
```

After linking, run `vercel` for Preview or `vercel --prod` for Production. Open the URL Vercel prints. The footer shows the build environment and the version from `package.json` by default. Optional public overrides and the Vercel environment setup are described in the [deployment guide](docs/DEPLOYMENT.md#environments).

## GitHub Actions

CI runs `npm ci`, `npm test`, and `npm run build` for pull requests targeting `main` and pushes to `main`. Require the **Test and build** job in the `main` ruleset to block merges when validation fails.

CD validates pushes to `main` in its own job. After the manual portion of the lecture, configure the GitHub `production` environment with `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID`. Set `PRODUCTION_URL` and explicitly enable deployment with the repository variable `ENABLE_PRODUCTION_DEPLOY=true`. The [deployment guide](docs/DEPLOYMENT.md#github-actions-setup) gives the full setup. The [ten workflow examples](docs/workflow-examples) are lecture materials outside GitHub's active workflow directory.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| `npm ci` fails with an engine error | Check `node --version` and switch to Node.js 24 LTS. |
| The localhost port is busy | Use the address Vite prints or pass `npm run dev -- --port 5174`. |
| `npm run preview` cannot find `dist/` | Run `npm run build` first. |
| A product shows 0 EGP | Run `npm test` and check the division by 100 in the pricing formula. |
| Vercel authentication or linking fails | Run `vercel login` and `vercel link` and confirm the account and project. |
| The production job is skipped | Check the validation job and the repository-level `ENABLE_PRODUCTION_DEPLOY` variable. |
| The verification step fails | Open `PRODUCTION_URL` in a private window and check that it is the public production domain for this project. |
# test-ecommerce
