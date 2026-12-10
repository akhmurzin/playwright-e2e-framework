import { expect, type Locator, type Page } from '@playwright/test';

// The full screen menu that replaces the navigation bar on narrow screens.
export class MobileMenu {
  readonly openButton: Locator;
  readonly panel: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.openButton = page.getByRole('button', { name: 'Open menu' });
    this.panel = page.getByRole('dialog');
    this.closeButton = this.panel.getByRole('button', { name: 'Close' });
  }

  link(name: string): Locator {
    return this.panel.getByRole('link', { name, exact: true });
  }

  // The button only reacts once the page's scripts have started. A tap before that does
  // nothing, so the tap is repeated until the menu shows.
  async open(): Promise<void> {
    await expect(async () => {
      await this.openButton.click();
      await expect(this.panel).toBeVisible({ timeout: 2_000 });
    }).toPass({ timeout: 15_000 });
  }

  async close(): Promise<void> {
    await this.closeButton.click();
    await expect(this.panel).toBeHidden();
  }
}
