import type { Page, Response } from '@playwright/test';

export const marketApi = {
  // Lists of coin symbols for the Hot, Gainers and Losers tabs.
  categories: 'https://core-api.mb.io/api/io/v1/market/widget',
  // Latest price and 24 hour change for every coin.
  prices: 'https://mbg-market-data-service.mb.io/api/io/v1/marketdata/prices?quote=USDT',
};

export interface MarketCategory {
  id: string;
  name: string;
  highlighted: string[];
  items: string[];
}

export interface MarketPrice {
  base: string;
  quote: string;
  close: number;
  changePercent: number;
}

// The page asks for the category lists again every few seconds, and the order of the coins
// can change between two calls. This keeps hold of the most recent answer, so a test can
// compare the table with what the page last received.
// Call it before opening the page. It returns a function that reads the latest lists.
export function trackMarketCategories(page: Page): () => Promise<MarketCategory[]> {
  let latestResponse: Response | undefined;

  page.on('response', (response) => {
    if (response.url() === marketApi.categories && response.ok()) {
      latestResponse = response;
    }
  });

  return async () => (latestResponse ? latestResponse.json() : []);
}

// Holds the request for the category lists until the returned function is called.
// A test uses it to look at the page while the API has not answered yet, without
// depending on how slow the network really is.
export async function holdMarketCategories(page: Page): Promise<() => void> {
  let release = () => {};
  const released = new Promise<void>((resolve) => {
    release = resolve;
  });

  await page.route(marketApi.categories, async (route) => {
    await released;
    await route.continue();
  });

  return release;
}
