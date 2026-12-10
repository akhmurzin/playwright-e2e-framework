// Expected content of the top navigation.
// Paths are written without the locale prefix; see src/support/locale.ts.

export interface InternalNavItem {
  name: string;
  path: string;
  // The H1 a visitor sees after following the link.
  heading: string;
}

export interface ExternalLink {
  name: string;
  url: string;
}

export const internalNavItems: InternalNavItem[] = [
  { name: 'Explore', path: '/explore', heading: 'Markets at your fingertips' },
  { name: 'Features', path: '/features', heading: 'The power of crypto is yours' },
  {
    name: 'OTC Desk',
    path: '/features/otc-desk',
    heading: 'Large trades. Zero slippage. Full discretion.',
  },
  { name: 'Company', path: '/company', heading: 'Why MultiBank Group?' },
  { name: 'Support', path: '/support', heading: "Got questions? We're always here!" },
  { name: 'Blog', path: '/blog', heading: 'Blog and news' },
];

export const externalNavItems: ExternalLink[] = [
  { name: '$MBG', url: 'https://token.multibankgroup.com/en' },
];

export const accountLinks: ExternalLink[] = [
  { name: 'Sign in', url: 'https://trade.mb.io/login' },
  { name: 'Sign up', url: 'https://trade.mb.io/register' },
];

// Link texts in the order they appear in the navigation bar.
export const navItemNames: string[] = [
  ...internalNavItems.map((item) => item.name),
  ...externalNavItems.map((item) => item.name),
];
