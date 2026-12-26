import { LegalText } from '@core/models/legal-text';

export const EN_PRIVACY: LegalText = {
  title: 'Privacy',
  sections: [
    {
      title: 'Controller',
      paragraphs: ['Ahmad Hijazi'],
      links: [{ label: 'ahmadhijazi_me@hotmail.com', url: 'mailto:ahmadhijazi_me@hotmail.com' }],
    },
    {
      title: 'In short',
      paragraphs: [
        'This website sets no cookies and uses no analytics or advertising services. Fonts and images are stored on the website itself and are not loaded from other providers. Personal data is only processed as far as needed to deliver the website or to answer a message.',
      ],
      links: [],
    },
    {
      title: 'Hosting by Cloudflare',
      paragraphs: [
        'This website is delivered by Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA. When a page is opened, Cloudflare processes technically necessary connection data: IP address, date and time, the address opened, the page visited before, if the browser sends it, and details of the browser and operating system.',
        'Without this data the website cannot be shown or protected against attacks. The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is the secure and reliable operation of the website. I do not store any access logs myself. Cloudflare stores the data only for as long as these purposes require.',
        'Cloudflare processes the data on my behalf under a data processing agreement according to Art. 28 GDPR. Data may be transferred to the USA in the process. Cloudflare is certified under the EU-U.S. Data Privacy Framework, which is covered by an adequacy decision of the European Commission (Art. 45 GDPR). The standard contractual clauses of the European Commission apply in addition.',
      ],
      links: [
        { label: "Cloudflare's privacy policy", url: 'https://www.cloudflare.com/privacypolicy/' },
        {
          label: "Cloudflare's data processing agreement",
          url: 'https://www.cloudflare.com/cloudflare-customer-dpa/',
        },
      ],
    },
    {
      title: 'Reports of connection errors',
      paragraphs: [
        'Cloudflare uses “Network Error Logging”. For this, some browsers remember a reporting address for up to seven days and send Cloudflare a short technical report when the website cannot be reached. It contains, for example, the address opened and the type of error. According to Cloudflare, the IP address is only used to determine the network and approximate region, and is not stored. The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is to detect outages.',
      ],
      links: [
        {
          label: 'Network Error Logging at Cloudflare',
          url: 'https://developers.cloudflare.com/network-error-logging/',
        },
      ],
    },
    {
      title: 'Contact by email',
      paragraphs: [
        'Anyone who writes me an email sends me their email address and the content of the message. I use this data only to deal with the request, and delete it once it is no longer needed for that and no statutory retention duties apply. The legal basis is Art. 6(1)(f) GDPR, or Art. 6(1)(b) GDPR for requests about a contract.',
        'My mailbox is hosted by Outlook.com, a Microsoft service. Microsoft therefore also processes the messages, possibly in the USA as well.',
      ],
      links: [
        { label: "Microsoft's privacy statement", url: 'https://www.microsoft.com/en-us/privacy/privacystatement' },
      ],
    },
    {
      title: 'Links to other websites',
      paragraphs: [
        'The links to other websites, for example LinkedIn, GitHub and Instagram, are plain links. Data is only sent to the provider in question when a link is clicked, and is then subject to that provider’s privacy policy.',
      ],
      links: [],
    },
    {
      title: 'Rights of data subjects',
      paragraphs: [
        'Data subjects have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18) and data portability (Art. 20). A message to the email address above is enough.',
      ],
      links: [],
    },
    {
      title: 'Right to object',
      paragraphs: [
        'Data subjects may object at any time, on grounds relating to their particular situation, to the processing of their data based on Art. 6(1)(f) GDPR (Art. 21 GDPR).',
      ],
      links: [],
    },
    {
      title: 'Complaint to the supervisory authority',
      paragraphs: [
        'Data subjects may lodge a complaint with a data protection supervisory authority (Art. 77 GDPR). The authority responsible for Saxony is:',
        'Sächsische Datenschutz- und Transparenzbeauftragte\nMaternistraße 17\n01067 Dresden\nGermany',
      ],
      links: [{ label: 'www.datenschutz.sachsen.de', url: 'https://www.datenschutz.sachsen.de/' }],
    },
    {
      title: 'Last updated',
      paragraphs: ['December 2026'],
      links: [],
    },
  ],
};
