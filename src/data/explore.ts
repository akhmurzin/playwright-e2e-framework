export interface PromoBanner {
  title: string;
  imageAlt: string;
}

// Promotional cards at the top of the Explore page, in display order.
export const promoBanners: PromoBanner[] = [
  { title: 'Earn interest on your assets', imageAlt: 'Earn rewards' },
  { title: 'Get crypto with your card', imageAlt: 'Instant buy crypto' },
  { title: 'Deposits using card or wire transfer', imageAlt: 'Deposit funds' },
];

// Category tabs above the spot market table, in display order.
export const marketCategoryNames: string[] = ['Hot', 'Gainers', 'Losers'];

// The table shows up to 15 coins and fills in during the first seconds after the page loads.
// Tests wait for this many rows before reading the table.
export const minimumRows = 10;

// Prices and percentages are live, so tests check their format and never their value.
export const priceFormat = /^\$\d{1,3}(,\d{3})*\.\d{2}$/; // $0.79 or $47,704.96
export const changeFormat = /^\d+\.\d{2}%$/; // 5.56%
export const symbolFormat = /^[A-Z0-9]{2,10}$/; // BTC
