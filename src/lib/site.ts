export const SITE = {
  name: 'Avorria',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://avorria.com',
  /** Approved by Pete on 2026-12-17. */
  platform: 'Avorria Works',
  demoPath: '/demo',
} as const;

export const NAV = [
  { href: '/platform', label: 'Platform' },
  { href: '/ai', label: 'AI' },
  { href: '/websites', label: 'Websites' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
] as const;
