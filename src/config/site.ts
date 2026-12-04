/**
 * Global site data. Everything marked TODO must be filled in before going live.
 * Never put phone number or home address here – it is published on the site.
 */
export const site = {
  name: 'Jakub Parczyński',
  // TODO: public e-mail address shown in the contact section
  email: '',
  links: {
    // TODO: profile URLs
    github: 'https://github.com/JakeGitH',
    linkedin: '',
    youtube: '',
  },
  stack: ['UE 5.6', 'C++', 'Meta Quest 3'],
  cv: {
    pl: '/cv/cv-pl.pdf',
    en: '/cv/cv-en.pdf',
  },
} as const;
