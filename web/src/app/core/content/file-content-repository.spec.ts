import { FileContentRepository } from './file-content-repository';

describe('FileContentRepository', () => {
  const repository = new FileContentRepository();

  it('returns the texts in the requested language', async () => {
    expect((await repository.getContent('de')).about.title).toBe('Über mich');
    expect((await repository.getContent('en')).about.title).toBe('About me');
  });
});
