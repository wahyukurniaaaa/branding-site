export interface NavItem {
  href: string;
  label: string;
  requiresWriting?: boolean;
}

export const SITE = {
  name: 'Wahyu Kurnia Prambudi',
  shortName: 'Wahyu Kurnia',
  role: 'Senior Software Engineer',
  url: 'https://wahyukurnia.com',
  email: 'me@wahyukurnia.com',
  github: 'https://github.com/wahyukurniaaaa',
  linkedin: 'https://www.linkedin.com/in/wahyukurniaprambudi/',
} as const;

export const NAV_ID: readonly NavItem[] = [
  { href: '/#work', label: 'Proyek' },
  { href: '/#how-i-work', label: 'Cara kerja' },
  { href: '/#services', label: 'Layanan' },
  { href: '/blog/', label: 'Tulisan', requiresWriting: true },
  { href: '/#contact', label: 'Kontak' },
];

export const NAV_EN: readonly NavItem[] = [
  { href: '/en/#work', label: 'Selected work' },
  { href: '/en/#contact', label: 'Contact' },
];
