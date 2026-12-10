import { devices } from '@playwright/test';

// The site has one "Download the app" link. It is a smart link that redirects each visitor
// to the store that matches their device, so the tests request it once as an iPhone and once
// as an Android phone.
export const downloadAppLink = 'https://mbio.go.link/6OW91';

export interface StoreTarget {
  store: string;
  device: string;
  userAgent: string;
  // Text the redirect address must contain.
  redirectContains: string;
  // Public store page of the app.
  listingUrl: string;
}

export const storeTargets: StoreTarget[] = [
  {
    store: 'the App Store',
    device: 'iPhone',
    userAgent: devices['iPhone 14'].userAgent,
    redirectContains: 'apps.apple.com/app/id1592119946',
    // The app is listed in regional App Stores, so the listing is checked in the UAE store.
    listingUrl: 'https://apps.apple.com/ae/app/id1592119946',
  },
  {
    store: 'Google Play',
    device: 'Android phone',
    userAgent: devices['Pixel 7'].userAgent,
    redirectContains: 'play.google.com/store/apps/details?id=com.multibank.app',
    listingUrl: 'https://play.google.com/store/apps/details?id=com.multibank.app',
  },
];
