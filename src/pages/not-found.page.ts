import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

// What the site shows for an address that does not exist.
export class NotFoundPage extends BasePage {
  readonly message: Locator;
  readonly homeLink: Locator;

  constructor(page: Page) {
    super(page, '/this-page-does-not-exist');
    this.message = page.getByText("Sorry we can't find the page you're looking for.");
    this.homeLink = page.getByRole('link', { name: 'Back to Homepage' });
  }
}
