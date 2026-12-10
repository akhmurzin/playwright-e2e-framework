import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

// The Company page, reached from the navigation bar. Its H1 is "Why MultiBank Group?".
export class CompanyPage extends BasePage {
  readonly heroSection: Locator;
  readonly strengthsSection: Locator;
  readonly strengthsHeading: Locator;

  constructor(page: Page) {
    super(page, '/company');
    this.heroSection = page.locator('section').filter({ has: this.mainHeading });
    this.strengthsHeading = page.getByRole('heading', {
      name: 'The strength behind MultiBank Group',
    });
    this.strengthsSection = page.locator('section').filter({ has: this.strengthsHeading });
  }

  sectionHeading(name: string): Locator {
    return this.page.getByRole('heading', { name, level: 2 });
  }
}
