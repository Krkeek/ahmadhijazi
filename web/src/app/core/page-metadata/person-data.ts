import { SiteContent } from '@core/models/site-content';

import { SITE_ORIGIN } from './site-origin';

export function personData({ profile, experience, education }: SiteContent) {
  const employer = experience.jobs.at(0);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: `${SITE_ORIGIN}/`,
    homeLocation: { '@type': 'Place', name: profile.location },
    ...(employer && {
      worksFor: { '@type': 'Organization', name: employer.company, url: employer.website ?? undefined },
    }),
    alumniOf: education.degrees.map(({ school, website }) => ({
      '@type': 'CollegeOrUniversity',
      name: school,
      url: website ?? undefined,
    })),
    sameAs: profile.links.map(({ url }) => url).filter((url) => url.startsWith('https:')),
  };
}
