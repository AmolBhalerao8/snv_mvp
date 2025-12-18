export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

export const navItems: NavItem[] = [
  { href: '/', label: 'Home', description: 'Overview' },
  { href: '/about', label: 'About', description: 'Mission & leadership' },
  { href: '/find-a-realtor', label: 'Find a REALTOR®', description: 'Agent / office search' },
  { href: '/member-services', label: 'Member Services', description: 'Resources' },
  { href: '/industry-partners', label: 'Industry Partners', description: 'Local businesses' },
  { href: '/consumer-info', label: 'Consumer Info', description: 'Helpful info' },
  { href: '/contact', label: 'Contact', description: 'Get in touch' }
];
