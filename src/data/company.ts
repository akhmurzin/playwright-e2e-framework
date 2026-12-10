// Expected content of the Company page ("Why MultiBank Group?").

export const companyPageTitle = 'About mb.io | MultiBank Group Exchange Since 2005';

export const companyHeading = 'Why MultiBank Group?';

// Part of the introduction under the heading.
export const companyIntro =
  'With a foundation rooted in regulation, transparency, and technological excellence';

export interface Stat {
  value: string;
  label: string;
}

export const companyStats: Stat[] = [
  { value: '$2 trillion', label: 'Annual turnover' },
  { value: '4,000,000+', label: 'Customers worldwide' },
  { value: '25+', label: 'Offices globally' },
];

export interface TextSection {
  heading: string;
  // Opening words of the paragraph under the heading.
  text: string;
}

export const companySections: TextSection[] = [
  {
    heading: 'A tradition of global leadership',
    text: 'Founded in 2005, MultiBank has grown into one of the largest financial groups worldwide',
  },
  {
    heading: 'Innovation with purpose',
    text: 'We believe technology should simplify finance.',
  },
  {
    heading: 'Integrity built into every decision',
    text: 'Trust is earned through consistent action.',
  },
];

export const strengthsHeading = 'The strength behind MultiBank Group';

export const strengthCards: TextSection[] = [
  {
    heading: 'Regulation at our core',
    text: 'MultiBank operates under strict global oversight',
  },
  {
    heading: 'Proven track record',
    text: 'With years of global experience',
  },
  {
    heading: 'Secure & trusted',
    text: 'Institution-grade infrastructure and strong risk controls',
  },
];

export const contactLink = { name: 'Get in touch', path: '/support/contact-us' };
