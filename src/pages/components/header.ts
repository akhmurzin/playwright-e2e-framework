import type { Locator, Page } from '@playwright/test';

// The site header: logo, navigation bar, account links and the mobile menu button.
// It is the same on every page, so every page object holds one.
export class Header {
  readonly root: Locator;
  readonly logo: Locator;
  readonly navigation: Locator;
  readonly navLinks: Locator;
  readonly signIn: Locator;
  readonly signUp: Locator;
  readonly menuButton: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('banner');
    this.logo = this.root.getByRole('link', { name: 'Home' });
    this.navigation = this.root.getByRole('navigation', { name: 'Main' });
    this.navLinks = this.navigation.getByRole('link');
    this.signIn = this.root.getByRole('link', { name: 'Sign in' });
    this.signUp = this.root.getByRole('link', { name: 'Sign up' });
    this.menuButton = this.root.getByRole('button', { name: 'Open menu' });
  }

  navLink(name: string): Locator {
    return this.navigation.getByRole('link', { name, exact: true });
  }
}
