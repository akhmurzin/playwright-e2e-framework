# Playwright end-to-end tests for mb.io

[![Playwright tests](https://github.com/akhmurzin/playwright-e2e-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/akhmurzin/playwright-e2e-framework/actions/workflows/playwright.yml)

UI test framework for [mb.io](https://mb.io/en), the public site of the MultiBank crypto exchange. It is written in Playwright and TypeScript and checks navigation, the spot market table, page content and a set of failure cases, on three browser engines and an emulated phone.

## Run it

```bash
npm ci && npm test
```

Node 20 or newer is required. `npm test` downloads the Playwright browsers on the first run, runs every test on every project and writes an HTML report. `npm run report` opens the report.

| Command                 | What it does                                             |
| ----------------------- | -------------------------------------------------------- |
| `npm test`              | Full run: Chromium, Firefox, WebKit, emulated phone, API |
| `npm run test:chromium` | Quicker run: Chromium, emulated phone and API only       |
| `npm run test:smoke`    | The four tests tagged `@smoke`, on every desktop browser |
| `npm run report`        | Opens the HTML report of the last run                    |
| `npm run typecheck`     | Type check without running tests                         |
| `npm run format:check`  | Prettier check                                           |

The suite reads the site address from `BASE_URL` and defaults to `https://mb.io`.

## Sample run

Every push runs the full suite on GitHub Actions. The run recorded here is for commit `9367522` on 11 December 2026: 72 passed, 1 skipped, no retries, 3.3 minutes.

| Project                   | Passed | Skipped |
| ------------------------- | ------ | ------- |
| chromium                  | 22     | 0       |
| firefox                   | 22     | 0       |
| webkit                    | 21     | 1       |
| mobile (emulated Pixel 7) | 3      | 0       |
| api                       | 4      | 0       |

![HTML report of the CI run, with results per browser](docs/evidence/ci-report.png)

- [Screenshot of the full list of results](docs/evidence/ci-report-full.png)
- [The HTML report file](docs/evidence/playwright-report.html). Download it and open it in a browser.
- Each run in the [Actions tab](https://github.com/akhmurzin/playwright-e2e-framework/actions/workflows/playwright.yml) also attaches its report as the `playwright-report` artifact.

The skipped test is explained under Known limits.

## What is covered

| Area                  | Check                                                                                                   | File                              |
| --------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------- |
| Navigation and layout | Logo, seven navigation items, Sign in and Sign up are visible                                           | `tests/navigation.spec.ts`        |
|                       | Every item has the right address; external ones open in a new tab                                       | `tests/navigation.spec.ts`        |
|                       | Each of the six internal items opens its page (address and H1)                                          | `tests/navigation.spec.ts`        |
|                       | The bar stays on one line with no horizontal scroll at 1920, 1366, 1280 and 1024 px                     | `tests/navigation.spec.ts`        |
| Trading               | The spot market section shows its headings, category tabs and a table of pairs                          | `tests/spot-market.spec.ts`       |
|                       | Hot, Gainers and Losers each list the coins the market API assigns to them, in order                    | `tests/spot-market.spec.ts`       |
|                       | Every row has icon, symbol, name, price, 24h change, chart and a link to the coin                       | `tests/spot-market.spec.ts`       |
| Content and links     | The three promotional banners sit between the page heading and the spot market                          | `tests/content.spec.ts`           |
|                       | "Download the app" points to the store link                                                             | `tests/content.spec.ts`           |
|                       | The store link sends an iPhone to the App Store and an Android phone to Google Play                     | `tests/app-links.api.spec.ts`     |
|                       | The Company page shows its title, heading, statistics, sections and strength cards                      | `tests/content.spec.ts`           |
| Edge cases            | An unknown address returns 404, shows "Page not found" and links back to the home page                  | `tests/edge-cases.spec.ts`        |
|                       | Every header and footer link answers with a status below 400                                            | `tests/edge-cases.spec.ts`        |
|                       | On a phone the bar becomes a menu that lists every item, and a menu item opens its page                 | `tests/navigation.mobile.spec.ts` |
|                       | While the market API is slow the page stays usable, and the table fills in once it answers              | `tests/edge-cases.spec.ts`        |
|                       | When the market API cannot be reached the table shows "Please try again" and the rest of the page stays | `tests/edge-cases.spec.ts`        |
| API                   | The category and price endpoints return the data the table needs                                        | `tests/market.api.spec.ts`        |

A full run is 73 test executions: 22 on each desktop browser, 3 on the phone and 4 API checks. One of them is skipped on WebKit, see Known limits.

## Project structure

```
playwright.config.ts     projects, timeouts, reporters
src/
  data/                  expected content as typed data: navigation items, viewports, banners, company page text
  pages/                 page objects: one class per page, plus the shared header and mobile menu
  fixtures/test.ts       hands page objects to tests as Playwright fixtures
  support/               small helpers: locale-independent addresses, market API, element position
tests/
  *.spec.ts              desktop browser tests, one file per area
  *.mobile.spec.ts       tests for the emulated phone
  *.api.spec.ts          HTTP checks that need no browser
.github/workflows/       CI run on every push to main
```

## Design decisions

**Page objects hold locators, tests hold assertions.** A page object says where things are on a page. A test says what should be true. When the site's markup changes, the fix is in one page object and the tests stay as they are.

**Expected content lives in data files.** Navigation items, viewports, banners and the Company page text are typed lists in `src/data`. Tests loop over them, so adding a navigation item or a viewport is one line of data and no new test code.

**Locators use roles and visible names.** The site has no test ids. I locate elements the way a user or a screen reader finds them, for example `getByRole('navigation', { name: 'Main' })`. Page sections and the spot market table are the places where I fall back to tag names such as `table tbody tr`, because they carry no names.

**Live data is checked by format and against its source.** Prices and percentages change every few seconds, so the row test checks that a price looks like `$47,704.96` and never checks the number. For categories I compare the table with the answer of the market API that feeds it. The page asks the API again every few seconds and the order of the coins can change between two calls, so the test keeps the most recent answer and repeats the comparison until the table matches it. The row test reads the whole table in one step for the same reason.

**Addresses are compared without the region.** The site redirects `/en` to a regional address such as `/en-AE`, chosen by the visitor's country. Tests open `/en/...` and compare with a pattern that accepts any region, so the result is the same from my machine and from a CI runner in another country.

**No waiting for a quiet network.** Because the page polls its API, "network idle" never reliably arrives. Pages are opened with `domcontentloaded` and each assertion waits for the element it needs.

**The file name decides where a test runs.** `*.spec.ts` runs on the three desktop browsers, `*.mobile.spec.ts` on the emulated phone, `*.api.spec.ts` once without a browser. HTTP checks give the same answer on every browser, so running them three times would only add load.

**The suite is light on the site.** The target is a live production site. The run uses two parallel workers, the link check sends its requests one after another, and no test submits a form or creates an account.

**Failure cases are produced by the test.** For the slow API case the test holds the API response, checks the page, then releases the response and checks the table. For the unreachable case it blocks the request. Nothing depends on how slow or broken the real network happens to be.

**Soft assertions where a full list helps.** The link, navigation address and table row tests use `expect.soft`, so one run reports every broken link or malformed row.

**Retries only in CI.** Locally a failing test fails at once. In CI a test is retried once and the retry records a trace for debugging.

## Assumptions

- `https://trade.multibank.io/` redirects to a login page, so nothing behind it can be tested without an account. The suite targets `https://mb.io/en`, the public site of the same exchange, where every scenario is reachable without logging in.
- "About Us > Why MultiBank" is the Company page. Its heading is "Why MultiBank Group?".
- "Trading pairs" are the rows of the spot market table on the Explore page, and their "categories" are the Hot, Gainers and Losers tabs.
- The site has no separate App Store and Google Play links. It has one "Download the app" link that redirects by device, so I test that link once as an iPhone and once as an Android phone.
- The App Store listing is checked in the UAE store, because the app is not listed in every country.
- The test plan, release readiness checklist and risk matrix are written for the mobile app release described in the QA strategy notes below, since that is the release they would be used for.

## QA strategy notes

Separate from the framework: how I would approach a mobile trading app for iOS and Android that is two weeks from its first public release, with real user funds and no existing tests or QA documentation.

- [Answers to five strategy questions](docs/qa-strategy.md): where I start, how I approach testing, QA inside a sprint, my ideal regression suite, and what would worry me about the release
- [Test plan](docs/test-plan.md)
- [Risk matrix](docs/risk-matrix.md)
- [Release readiness checklist](docs/release-readiness-checklist.md)

## Findings on the live site

Problems I noticed while building the suite. None of them is hidden by a test.

1. **"Download the app" leads desktop visitors to an App Store error page.** On a desktop browser the link redirects to `https://apps.apple.com/app/id1592119946`, which answers 404 with "The page you're looking for can't be found". The address has no country and the app is not in the default (US) store. The same listing under `/ae/` loads.
2. **One failed API response takes down the whole Explore page.** If the market category API answers with HTTP 500 or an empty list, the entire page, navigation included, is replaced by "Oops, something went wrong!". When the same request fails at network level, only the table shows "Please try again" and the rest of the page keeps working.
3. **Gainers and Losers do not match the percentages next to them.** The Gainers tab can list coins that are falling, and the rows are not ordered by the change shown. The list order and the live prices come from two different API endpoints.
4. **The 404 page has an empty `<title>`.**
5. **Accessibility gaps.** The category tabs do not expose which one is selected, and the language and download icons in the header have no accessible name.

## Known limits

- The suite passes from the UAE and from GitHub's hosted runners. I have not seen a cookie consent banner or a bot check from either place. Another region may show one, and the suite does not handle it yet.
- Two external sites linked from the header and footer (`token.multibankgroup.com` and `hacken.io`) answer automated requests with a 403 security challenge. The link test lists them in the report and does not request them.
- The unreachable API test is skipped on WebKit. The page repeats the failed request, and Playwright's WebKit build blocks only the first one or two attempts and lets the later ones through, so the failure cannot be held there. The test runs on Chromium and Firefox.
- There are no visual regression checks. The layout scales with the window width and most content is live data, so image baselines would fail for reasons unrelated to defects.
