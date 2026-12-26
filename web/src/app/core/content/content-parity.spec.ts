import { LegalText } from '@core/models/legal-text';
import { SiteContent } from '@core/models/site-content';

import { DE_CONTENT } from './de.content';
import { EN_CONTENT } from './en.content';

function legalParts({ sections }: LegalText) {
  return sections.map(({ paragraphs, links }) => ({ paragraphs: paragraphs.length, links: links.length }));
}

/** What must be the same in every language. The types cannot see a list entry that exists in only one of them. */
function languageNeutralParts(content: SiteContent) {
  const { profile, about, experience, education, spokenLanguages, projects, legalNotice, privacy } = content;
  return {
    profileUrls: profile.links.map((link) => link.url),
    paragraphs: about.paragraphs.length,
    jobs: experience.jobs.map(({ website, logo, positions }) => ({
      website,
      logo,
      technologiesPerPosition: positions.map(({ technologies }) => technologies),
    })),
    degrees: education.degrees.map(({ website, logo }) => ({ website, logo })),
    spokenLanguages: spokenLanguages.items.length,
    projects: projects.items.map(({ name, technologies, projectLink, links }) => ({
      name,
      technologies,
      projectUrl: projectLink?.url,
      urls: links.map((link) => link.url),
    })),
    legalNotice: legalParts(legalNotice),
    privacy: legalParts(privacy),
  };
}

describe('German and English content', () => {
  it('has the same entries in both languages', () => {
    expect(languageNeutralParts(EN_CONTENT)).toEqual(languageNeutralParts(DE_CONTENT));
  });
});
