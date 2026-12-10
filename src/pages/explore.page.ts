import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

// What one row of the spot market table shows.
export interface MarketRow {
  symbol: string;
  name: string;
  iconAlt: string;
  link: string;
  price: string;
  change: string;
  hasChart: boolean;
}

// The Explore page: promotional banners and the spot market table.
export class ExplorePage extends BasePage {
  // Top section of the page: the H1 and the promotional banners.
  readonly heroSection: Locator;
  readonly spotMarketHeading: Locator;
  readonly pricesHeading: Locator;
  readonly rows: Locator;
  readonly loadErrorMessage: Locator;

  constructor(page: Page) {
    super(page, '/explore');
    this.heroSection = page.locator('section').filter({ has: this.mainHeading });
    this.spotMarketHeading = page.getByRole('heading', { name: 'Spot market', level: 2 });
    this.pricesHeading = page.getByRole('heading', { name: "Today's top crypto prices" });
    this.rows = page.locator('table tbody tr');
    this.loadErrorMessage = page.getByText('Please try again', { exact: true });
  }

  categoryTab(name: string): Locator {
    return this.page.getByRole('button', { name, exact: true });
  }

  bannerTitle(title: string): Locator {
    return this.heroSection.getByText(title, { exact: true });
  }

  bannerImage(altText: string): Locator {
    return this.heroSection.getByRole('img', { name: altText });
  }

  // Reads every row in a single step. The table updates live, and reading it cell by cell
  // could mix values from before and after an update.
  // Row layout: [icon, symbol, name inside a link] [price] [24h change] [7 day chart].
  async readRows(): Promise<MarketRow[]> {
    return this.rows.evaluateAll((rows) =>
      rows.map((row) => {
        const cells = row.querySelectorAll('td');
        const labels = cells[0].querySelectorAll('span');
        return {
          symbol: labels[0]?.textContent?.trim() ?? '',
          name: labels[1]?.textContent?.trim() ?? '',
          iconAlt: cells[0].querySelector('img')?.getAttribute('alt') ?? '',
          link: cells[0].querySelector('a')?.getAttribute('href') ?? '',
          price: cells[1]?.textContent?.trim() ?? '',
          change: cells[2]?.textContent?.trim() ?? '',
          hasChart: cells[3]?.querySelector('svg') != null,
        };
      }),
    );
  }

  // Coin symbols of the visible rows, top to bottom.
  async rowSymbols(): Promise<string[]> {
    const rows = await this.readRows();
    return rows.map((row) => row.symbol);
  }
}
