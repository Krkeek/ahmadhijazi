import { SiteContent } from '@core/models/site-content';

import { DE_CONTENT } from './de.content';
import { EN_CONTENT } from './en.content';

/** What must be the same in every language. The types cannot see a list entry that exists in only one of them. */
function languageNeutralParts({ profile, about, experience, education, spokenLanguages, projects }: SiteContent) {
  return {
    profileUrls: profile.links.map((link) => link.url),
    paragraphs: about.paragraphs.length,
    technologiesPerJob: experience.jobs.map((job) => job.technologies),
    degrees: education.degrees.length,
    spokenLanguages: spokenLanguages.items.length,
    projects: projects.items.map(({ name, technologies, links }) => ({
      name,
      technologies,
      urls: links.map((link) => link.url),
    })),
  };
}

describe('German and English content', () => {
  it('has the same entries in both languages', () => {
    expect(languageNeutralParts(EN_CONTENT)).toEqual(languageNeutralParts(DE_CONTENT));
  });
});
