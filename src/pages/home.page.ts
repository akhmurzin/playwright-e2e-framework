import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly downloadAppLink: Locator;

  constructor(page: Page) {
    super(page, '');
    this.downloadAppLink = page.getByRole('link', { name: 'Download the app' });
  }
}
