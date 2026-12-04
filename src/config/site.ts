/**
 * Global site data. Never put phone number or home address here – it is published on the site.
 */
export const site = {
  name: 'Jakub Parczyński',
  email: 'kubaparczynski@gmail.com',
  /** Empty links are not rendered. */
  links: {
    github: 'https://github.com/JakeGitH',
    linkedin: 'https://www.linkedin.com/in/kuba-parczy%C5%84ski-7016813ab/',
    youtube: '',
  },
  stack: ['UE 5.6', 'C++', 'Meta Quest 3'],
  cv: {
    pl: '/cv/cv-pl.pdf',
    en: '/cv/cv-en.pdf',
  },
} as const;
