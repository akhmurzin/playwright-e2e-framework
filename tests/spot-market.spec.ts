import {
  changeFormat,
  marketCategoryNames,
  minimumRows,
  priceFormat,
  symbolFormat,
} from '../src/data/explore';
import { expect, test } from '../src/fixtures/test';
import { trackMarketCategories } from '../src/support/market-api';

test.describe('Spot market', () => {
  test('section shows a table of trading pairs', { tag: '@smoke' }, async ({ explorePage }) => {
    await explorePage.open();

    await expect(explorePage.spotMarketHeading).toBeVisible();
    await expect(explorePage.pricesHeading).toBeVisible();
    for (const name of marketCategoryNames) {
      await expect(explorePage.categoryTab(name)).toBeVisible();
    }

    await expect(explorePage.rows.first()).toBeVisible();
    await expect.poll(() => explorePage.rows.count()).toBeGreaterThanOrEqual(minimumRows);
  });

  test('each category tab lists the coins the market API assigns to it', async ({
    explorePage,
    page,
  }) => {
    const latestCategories = trackMarketCategories(page);
    await explorePage.open();

    for (const name of marketCategoryNames) {
      await explorePage.categoryTab(name).click();

      // The table shows the first coins of the category, in the order the API gives them.
      // Rows appear over a moment and the API is asked again every few seconds, so the
      // comparison is repeated until the table matches the latest answer.
      await expect(async () => {
        const categories = await latestCategories();
        const category = categories.find((item) => item.name === name);
        const shown = await explorePage.rowSymbols();

        expect(category, `${name} is in the API answer`).toBeDefined();
        expect(shown.length).toBeGreaterThanOrEqual(minimumRows);
        expect(shown).toEqual(category?.items.slice(0, shown.length));
      }, `rows under the ${name} tab`).toPass({ timeout: 15_000 });
    }
  });

  test('every row shows icon, symbol, name, price, 24h change and chart', async ({
    explorePage,
  }) => {
    await explorePage.open();
    await expect.poll(() => explorePage.rows.count()).toBeGreaterThanOrEqual(minimumRows);

    // Charts are drawn a moment after the rows.
    await expect
      .poll(async () => (await explorePage.readRows()).filter((row) => !row.hasChart).length, {
        message: 'rows still without a chart',
      })
      .toBe(0);

    // Soft assertions, so one run reports every malformed row.
    for (const row of await explorePage.readRows()) {
      expect.soft(row.symbol, 'symbol').toMatch(symbolFormat);
      expect.soft(row.name, `${row.symbol} name`).not.toBe('');
      expect.soft(row.iconAlt, `${row.symbol} icon`).toBe(row.symbol);
      expect.soft(row.price, `${row.symbol} price`).toMatch(priceFormat);
      expect.soft(row.change, `${row.symbol} 24h change`).toMatch(changeFormat);
      expect.soft(row.link, `${row.symbol} link`).toBe(`/explore/${row.symbol}`);
    }
  });
});
