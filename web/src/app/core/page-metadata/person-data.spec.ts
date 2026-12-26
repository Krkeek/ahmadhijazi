import { EN_CONTENT } from '@core/content/en.content';

import { personData } from './person-data';

describe('personData', () => {
  it('describes the person with the current employer, the schools and the public profiles', () => {
    expect(personData(EN_CONTENT)).toMatchObject({
      '@type': 'Person',
      name: 'Ahmad Hijazi',
      jobTitle: 'Full Stack Engineer',
      url: 'https://www.ahmadhijazi.de/',
      worksFor: { name: 'domeba GmbH' },
      alumniOf: [{ name: 'Chemnitz University of Technology' }, { name: 'Lebanese International University' }],
    });
  });

  it('leaves out the email address', () => {
    expect(JSON.stringify(personData(EN_CONTENT))).not.toContain('@hotmail');
  });

  it('leaves out the employer when there is no job', () => {
    expect(personData({ ...EN_CONTENT, experience: { title: '', jobs: [] } })).not.toHaveProperty('worksFor');
  });
});
