import { accountLinks, internalNavItems, navItemNames } from '../src/data/navigation';
import { expect, test } from '../src/fixtures/test';
import { localizedPath } from '../src/support/locale';

// Runs in the "mobile" project only: an emulated Pixel 7 with a touch screen.
test.describe('Navigation on a phone', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('the navigation bar gives way to a menu button and the page fits the screen', async ({
    homePage,
  }) => {
    await expect(homePage.header.logo).toBeVisible();
    await expect(homePage.header.menuButton).toBeVisible();
    await expect(homePage.header.navigation).toBeHidden();

    expect(await homePage.hasHorizontalScroll(), 'page has a horizontal scrollbar').toBe(false);
  });

  test('the menu lists every navigation item and the account links', async ({ homePage }) => {
    await homePage.mobileMenu.open();

    for (const name of navItemNames) {
      await expect(homePage.mobileMenu.link(name)).toBeVisible();
    }
    for (const link of accountLinks) {
      await expect(homePage.mobileMenu.link(link.name)).toBeVisible();
    }

    await homePage.mobileMenu.close();
  });

  test('a menu item opens its page', async ({ homePage, page }) => {
    const item = internalNavItems[0];

    await homePage.mobileMenu.open();
    await homePage.mobileMenu.link(item.name).click();

    await expect(page).toHaveURL(localizedPath(item.path));
    await expect(homePage.mainHeading).toHaveText(item.heading);
  });
});
