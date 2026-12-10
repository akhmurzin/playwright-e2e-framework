import { expect, test } from '@playwright/test';
import { marketCategoryNames } from '../src/data/explore';
import { marketApi, type MarketCategory, type MarketPrice } from '../src/support/market-api';

// Runs in the "api" project: plain HTTP requests, no browser.
test.describe('Market data API', () => {
  test('category endpoint returns Hot, Gainers and Losers with coins in each', async ({
    request,
  }) => {
    const response = await request.get(marketApi.categories);
    await expect(response).toBeOK();

    const categories: MarketCategory[] = await response.json();
    expect(categories.map((category) => category.name)).toEqual(marketCategoryNames);

    for (const category of categories) {
      expect(category.items.length, `${category.name}: number of coins`).toBeGreaterThan(0);
      expect(new Set(category.items).size, `${category.name}: no coin listed twice`).toBe(
        category.items.length,
      );
      expect(category.items, `${category.name}: highlighted coins are in the list`).toEqual(
        expect.arrayContaining(category.highlighted),
      );
    }
  });

  test('price endpoint has a positive price and a numeric change for every listed coin', async ({
    request,
  }) => {
    const categoriesResponse = await request.get(marketApi.categories);
    const pricesResponse = await request.get(marketApi.prices);
    await expect(categoriesResponse).toBeOK();
    await expect(pricesResponse).toBeOK();

    const categories: MarketCategory[] = await categoriesResponse.json();
    const prices: MarketPrice[] = await pricesResponse.json();
    const priceBySymbol = new Map(prices.map((price) => [price.base, price]));

    // Every category holds the same coins in a different order, so the first one covers them all.
    for (const symbol of categories[0].items) {
      const price = priceBySymbol.get(symbol);

      expect.soft(price, `${symbol} has a price entry`).toBeDefined();
      expect.soft(price?.close, `${symbol} price`).toBeGreaterThan(0);
      expect.soft(typeof price?.changePercent, `${symbol} 24h change type`).toBe('number');
    }
  });
});
