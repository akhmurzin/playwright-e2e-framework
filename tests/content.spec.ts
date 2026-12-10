import { downloadAppLink } from '../src/data/app-links';
import {
  companyHeading,
  companyIntro,
  companyPageTitle,
  companySections,
  companyStats,
  contactLink,
  strengthCards,
} from '../src/data/company';
import { promoBanners } from '../src/data/explore';
import { expect, test } from '../src/fixtures/test';
import { boundingBoxOf } from '../src/support/layout';
import { localizedPath } from '../src/support/locale';

test.describe('Promotional banners', () => {
  test('sit between the page heading and the spot market', async ({ explorePage }) => {
    await explorePage.open();
    await expect(explorePage.spotMarketHeading).toBeVisible();

    const pageHeading = await boundingBoxOf(explorePage.mainHeading);
    const spotMarket = await boundingBoxOf(explorePage.spotMarketHeading);

    for (const banner of promoBanners) {
      const title = explorePage.bannerTitle(banner.title);
      const image = explorePage.bannerImage(banner.imageAlt);

      await expect(title).toBeVisible();
      await expect(image).toBeVisible();

      // A broken image still takes up space. Its natural width is 0 until the file has loaded.
      await expect
        .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth), {
          message: `image "${banner.imageAlt}" loaded`,
        })
        .toBeGreaterThan(0);

      // Expected region: below the H1 and above the "Spot market" heading.
      const position = await boundingBoxOf(title);
      expect(position.y, `"${banner.title}" is below the page heading`).toBeGreaterThan(
        pageHeading.y + pageHeading.height,
      );
      expect(position.y, `"${banner.title}" is above the spot market`).toBeLessThan(spotMarket.y);
    }
  });
});

test.describe('App download link', () => {
  // Where the link sends an iPhone or an Android phone is checked in app-links.api.spec.ts.
  test('"Download the app" opens the store link in a new tab', async ({ homePage }) => {
    await homePage.open();

    await expect(homePage.downloadAppLink).toBeVisible();
    await expect(homePage.downloadAppLink).toHaveAttribute('href', downloadAppLink);
    await expect(homePage.downloadAppLink).toHaveAttribute('target', '_blank');
  });
});

test.describe('Company page', () => {
  test(
    'renders every component with its heading and text',
    { tag: '@smoke' },
    async ({ companyPage, page }) => {
      await companyPage.open();

      await test.step('title, heading and introduction', async () => {
        await expect(page).toHaveTitle(companyPageTitle);
        await expect(companyPage.mainHeading).toHaveText(companyHeading);
        await expect(companyPage.heroSection).toContainText(companyIntro);
      });

      await test.step('company statistics', async () => {
        for (const stat of companyStats) {
          await expect(
            companyPage.heroSection.getByText(stat.value, { exact: true }),
          ).toBeVisible();
          await expect(
            companyPage.heroSection.getByText(stat.label, { exact: true }),
          ).toBeVisible();
        }
      });

      await test.step('text sections', async () => {
        for (const section of companySections) {
          await expect(companyPage.sectionHeading(section.heading)).toBeVisible();
          await expect(page.getByText(section.text)).toBeVisible();
        }
      });

      await test.step('strengths section', async () => {
        await expect(companyPage.strengthsHeading).toBeVisible();

        for (const card of strengthCards) {
          const section = companyPage.strengthsSection;
          await expect(section.getByText(card.heading, { exact: true })).toBeVisible();
          await expect(section.getByText(card.text)).toBeVisible();
        }

        const contact = companyPage.strengthsSection.getByRole('link', { name: contactLink.name });
        await expect(contact).toHaveAttribute('href', localizedPath(contactLink.path));
      });
    },
  );
});
