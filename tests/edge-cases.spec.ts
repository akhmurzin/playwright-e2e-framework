import { botProtectedHosts } from '../src/data/links';
import { expect, test } from '../src/fixtures/test';
import { localizedPath } from '../src/support/locale';
import { holdMarketCategories, marketApi } from '../src/support/market-api';

test.describe('Invalid route', () => {
  test(
    'an unknown address returns 404 and offers a way back',
    { tag: '@smoke' },
    async ({ notFoundPage, page }) => {
      const response = await notFoundPage.open();

      // The status matters as much as the text: a "not found" page served with 200
      // would be indexed by search engines and hidden from monitoring.
      expect(response?.status()).toBe(404);
      await expect(notFoundPage.mainHeading).toHaveText('Page not found');
      await expect(notFoundPage.message).toBeVisible();

      // The visitor is not stranded: the navigation is still there and the link leads home.
      await expect(notFoundPage.header.navigation).toBeVisible();
      await notFoundPage.homeLink.click();
      await expect(page).toHaveURL(localizedPath(''));
    },
  );
});

test.describe('Broken links', () => {
  test('every header and footer link answers without an error', async ({ homePage, page }) => {
    // One request per link, one after another, to stay light on the site.
    test.setTimeout(90_000);

    await homePage.open();
    await expect(homePage.footerNavigation).toBeVisible();

    const headerUrls = await homePage.header.root
      .getByRole('link')
      .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
    const footerUrls = await homePage.footerNavigation
      .getByRole('link')
      .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
    const urls = [...new Set([...headerUrls, ...footerUrls])];

    // Guards against the test passing because it found nothing to check.
    expect(urls.length, 'number of links found').toBeGreaterThan(10);

    for (const url of urls) {
      if (botProtectedHosts.includes(new URL(url).hostname)) {
        test.info().annotations.push({ type: 'not requested, bot protection', description: url });
        continue;
      }

      const response = await page.request.get(url);
      expect.soft(response.status(), `status of ${url}`).toBeLessThan(400);
    }
  });
});

test.describe('Market data loading', () => {
  test('a slow market API leaves the page usable and the table fills in once it answers', async ({
    explorePage,
    page,
  }) => {
    const release = await holdMarketCategories(page);
    await explorePage.open();

    // The API has not answered yet: the rest of the page is there and the table has no rows.
    await expect(explorePage.header.navigation).toBeVisible();
    await expect(explorePage.mainHeading).toBeVisible();
    await expect(explorePage.spotMarketHeading).toBeVisible();
    await expect(explorePage.rows).toHaveCount(0);

    release();
    await expect(explorePage.rows.first()).toBeVisible();
  });

  test('an unreachable market API shows "Please try again" and keeps the rest of the page', async ({
    explorePage,
    page,
    browserName,
  }) => {
    // The page repeats this request. Playwright's WebKit blocks only the first one or two
    // and lets the later ones through, so the failure cannot be held there.
    test.skip(browserName === 'webkit', 'WebKit does not keep a repeated request blocked');

    await page.route(marketApi.categories, (route) => route.abort());
    await explorePage.open();

    // The page repeats the request a few times before it gives up, so the message takes
    // several seconds to appear.
    await expect(explorePage.loadErrorMessage).toBeVisible({ timeout: 20_000 });
    await expect(explorePage.rows).toHaveCount(0);

    await expect(explorePage.header.navigation).toBeVisible();
    await expect(explorePage.mainHeading).toBeVisible();
    await expect(explorePage.spotMarketHeading).toBeVisible();
  });
});
