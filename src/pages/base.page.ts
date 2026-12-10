import type { Locator, Page, Response } from '@playwright/test';
import { localePrefix } from '../support/locale';
import { Header } from './components/header';
import { MobileMenu } from './components/mobile-menu';

// Parts shared by every page of the site.
export abstract class BasePage {
  readonly header: Header;
  readonly mobileMenu: MobileMenu;
  readonly footerNavigation: Locator;
  readonly mainHeading: Locator;

  constructor(
    readonly page: Page,
    // Address of the page without the locale prefix, for example '/explore'.
    private readonly path: string,
  ) {
    this.header = new Header(page);
    this.mobileMenu = new MobileMenu(page);
    this.footerNavigation = page.getByRole('navigation', { name: 'Footer' });
    this.mainHeading = page.getByRole('heading', { level: 1 });
  }

  // Waits for the HTML only. The site loads several analytics scripts that can be slow,
  // and the tests do not depend on them. Each assertion waits for the element it needs.
  async open(): Promise<Response | null> {
    return this.page.goto(`${localePrefix}${this.path}`, { waitUntil: 'domcontentloaded' });
  }

  // True when the page is wider than the window, which shows as a horizontal scrollbar.
  async hasHorizontalScroll(): Promise<boolean> {
    return this.page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
  }
}
