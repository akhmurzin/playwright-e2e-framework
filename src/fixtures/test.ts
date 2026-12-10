import { test as base } from '@playwright/test';
import { CompanyPage } from '../pages/company.page';
import { ExplorePage } from '../pages/explore.page';
import { HomePage } from '../pages/home.page';
import { NotFoundPage } from '../pages/not-found.page';

// Page objects offered to tests as fixtures. A test names the pages it needs in its
// arguments and Playwright creates them for that test only.
interface PageObjects {
  homePage: HomePage;
  explorePage: ExplorePage;
  companyPage: CompanyPage;
  notFoundPage: NotFoundPage;
}

export const test = base.extend<PageObjects>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  explorePage: async ({ page }, use) => {
    await use(new ExplorePage(page));
  },
  companyPage: async ({ page }, use) => {
    await use(new CompanyPage(page));
  },
  notFoundPage: async ({ page }, use) => {
    await use(new NotFoundPage(page));
  },
});

export { expect } from '@playwright/test';
