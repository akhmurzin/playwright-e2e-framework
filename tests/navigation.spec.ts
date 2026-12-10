import {
  accountLinks,
  externalNavItems,
  internalNavItems,
  navItemNames,
} from '../src/data/navigation';
import { desktopViewports } from '../src/data/viewports';
import { expect, test } from '../src/fixtures/test';
import { localizedPath } from '../src/support/locale';

test.describe('Top navigation', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test(
    'shows the logo, every navigation item and the account links',
    { tag: '@smoke' },
    async ({ homePage }) => {
      const { header } = homePage;

      await expect(header.logo).toBeVisible();

      // Exact list and order of the items, then each one is checked for visibility.
      await expect(header.navLinks).toHaveText(navItemNames);
      for (const name of navItemNames) {
        await expect(header.navLink(name)).toBeVisible();
      }

      await expect(header.signIn).toBeVisible();
      await expect(header.signUp).toBeVisible();
    },
  );

  test('every item points to its destination', async ({ homePage }) => {
    const { header } = homePage;

    // Soft assertions, so one run reports every wrong link.
    for (const item of internalNavItems) {
      await expect
        .soft(header.navLink(item.name))
        .toHaveAttribute('href', localizedPath(item.path));
    }

    // Links that leave the site carry a full address and open in a new tab.
    for (const item of externalNavItems) {
      await expect.soft(header.navLink(item.name)).toHaveAttribute('href', item.url);
      await expect.soft(header.navLink(item.name)).toHaveAttribute('target', '_blank');
    }

    for (const link of accountLinks) {
      const accountLink = header.root.getByRole('link', { name: link.name });
      await expect.soft(accountLink).toHaveAttribute('href', link.url);
      await expect.soft(accountLink).toHaveAttribute('target', '_blank');
    }
  });

  for (const item of internalNavItems) {
    test(`"${item.name}" opens its page`, async ({ homePage, page }) => {
      await homePage.header.navLink(item.name).click();

      await expect(page).toHaveURL(localizedPath(item.path));
      await expect(homePage.mainHeading).toHaveText(item.heading);
    });
  }
});

for (const viewport of desktopViewports) {
  test.describe(`Top navigation in a ${viewport.width}x${viewport.height} window`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test(`fits the ${viewport.name} width on one line`, async ({ homePage }) => {
      const { header } = homePage;
      await homePage.open();

      await expect(header.navigation).toBeVisible();
      await expect(header.menuButton).toBeHidden();

      // The first and last elements of the header are fully inside the window.
      await expect(header.logo).toBeInViewport({ ratio: 1 });
      await expect(header.signUp).toBeInViewport({ ratio: 1 });

      // All items share one line: their top edges are at the same height.
      const topEdges = await header.navLinks.evaluateAll((links) =>
        links.map((link) => Math.round(link.getBoundingClientRect().top)),
      );
      expect(new Set(topEdges).size, 'number of lines the items take').toBe(1);

      expect(await homePage.hasHorizontalScroll(), 'page has a horizontal scrollbar').toBe(false);
    });
  });
}
