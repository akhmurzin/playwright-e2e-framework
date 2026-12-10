import { expect, test } from '@playwright/test';
import { downloadAppLink, storeTargets } from '../src/data/app-links';

// Runs in the "api" project: plain HTTP requests, no browser.
// The site's "Download the app" link redirects by device, so each request names its device
// in the User-Agent header and stops at the first redirect to read where it points.
test.describe('App download link', () => {
  for (const target of storeTargets) {
    test(`sends an ${target.device} to ${target.store}`, async ({ request }) => {
      const redirect = await request.get(downloadAppLink, {
        headers: { 'User-Agent': target.userAgent },
        maxRedirects: 0,
      });

      expect(redirect.status()).toBe(302);
      const destination = decodeURIComponent(redirect.headers()['location']);
      expect(destination).toContain(target.redirectContains);

      const listing = await request.get(target.listingUrl);
      await expect(listing, `${target.store} page of the app`).toBeOK();
    });
  }
});
