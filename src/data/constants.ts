// ──────────────────────────────────────
// Single source of truth for all profile data
// ──────────────────────────────────────

export const PROFILE = {
  name: 'Ashwini Yadav',
  shortName: 'Ashwini Yadav',
  alias: 'Ashwini',
  title: 'Academic Associate & MERN Stack Developer',
  email: 'ashwiniaapat0@gmail.com',
  phone: '+918839252675',
  website: 'github.com/Ashwiniyadav23',
  blogHost: '',
  formspreeId: '', // Set your Formspree Form ID here to enable emails (or configure via VITE_FORMSPREE_ID in .env)
} as const;
  
export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Ashwiniyadav23/',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ashwini-yadav-6008a9394/',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:ashwiniaapat0@gmail.com',
  },
] as const;

export type SocialLinkId = (typeof SOCIAL_LINKS)[number]['id'];

/** Helper to get a social link by id */
export const getSocialLink = (id: SocialLinkId) =>
  SOCIAL_LINKS.find((link) => link.id === id)!;
