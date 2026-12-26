import { SiteContent } from '@core/models/site-content';

import { DE_LEGAL_NOTICE } from './de.legal-notice';
import { DE_PRIVACY } from './de.privacy';

export const DE_CONTENT: SiteContent = {
  descriptions: {
    home: 'Ahmad Hijazi ist Full Stack Engineer in Chemnitz und entwickelt Webanwendungen mit Angular und ASP.NET Core. Erfahrung, Ausbildung und Projekte im Überblick.',
    legalNotice: 'Impressum der Website von Ahmad Hijazi: Verantwortlicher und Kontakt.',
    privacy:
      'Welche Daten beim Besuch der Website von Ahmad Hijazi verarbeitet werden, wofür, und welche Rechte betroffene Personen haben.',
  },
  navigation: {
    label: 'Abschnitte',
    otherLanguage: 'English',
    home: 'Zur Startseite',
    legal: 'Rechtliches',
  },
  profile: {
    name: 'Ahmad Hijazi',
    role: 'Full Stack Engineer',
    location: 'Chemnitz',
    summary: 'Ich entwickle Webanwendungen mit Angular und ASP.NET Core.',
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmadhijazii/', logo: '/logos/linkedin.png' },
      { label: 'GitHub', url: 'https://github.com/Krkeek', logo: '/logos/github.svg' },
      { label: 'Instagram', url: 'https://www.instagram.com/ahmad_hijazii_/', logo: '/logos/instagram.svg' },
      { label: 'E-Mail', url: 'mailto:ahmadhijazi_me@hotmail.com', logo: '/logos/email.svg' },
    ],
  },
  about: {
    title: 'Über mich',
    paragraphs: [
      'Ich bin Full Stack Engineer bei domeba in Chemnitz und habe mehrere Jahre Berufserfahrung. In einem agilen Team arbeite ich an iManSys, einer Lösung für Compliance-Management, mit Angular, Angular Material, ASP.NET Core (C#, Clean Architecture), SQL Server und Azure DevOps.',
      'Nach meinem Bachelor in Computer and Communication Engineering an der Lebanese International University habe ich an der TU Chemnitz den Master in Automotive Software Engineering gemacht und dort den Diagramm-Editor WAMflow entwickelt. Der Artikel dazu ist im Januar 2026 bei IEEE erschienen.',
      'Darüber hinaus habe ich jahrelange Erfahrung mit dem MERN-Stack (MongoDB, Express.js, React und Node.js) sowie mit Next.js, GSAP, jQuery, Figma, PHP und Bootstrap.',
      'Inzwischen programmiere ich auch mit KI-Agenten und nutze dafür OpenCode.',
    ],
  },
  experience: {
    title: 'Erfahrung',
    jobs: [
      {
        company: 'domeba GmbH',
        website: 'https://www.domeba.com/',
        logo: '/logos/domeba.svg',
        location: 'Chemnitz',
        positions: [
          {
            title: 'Full Stack Engineer',
            period: 'Jan. 2026 – heute',
            employmentType: 'Vollzeit',
            description:
              'Arbeit an iManSys, einer Lösung für Compliance-Management, in einem agilen Team: Ich entwickle neue Funktionen, behebe Fehler und führe Code-Reviews durch.',
            technologies: [
              'C#',
              'ASP.NET Core',
              'Entity Framework Core',
              'Angular',
              'TypeScript',
              'SQL Server',
              'Azure DevOps',
            ],
          },
          {
            title: 'Full Stack Developer',
            period: 'Nov. 2024 – Dez. 2025',
            employmentType: 'Werkstudent',
            description: '',
            technologies: [],
          },
        ],
      },
      {
        company: 'Technische Universität Chemnitz',
        website: 'https://www.tu-chemnitz.de/',
        logo: '/logos/tu-chemnitz.svg',
        location: 'Chemnitz',
        positions: [
          {
            title: 'Full Stack Engineer',
            period: 'März 2024 – Nov. 2024',
            employmentType: 'Werkstudent',
            description:
              'Konzeption, Gestaltung und Entwicklung von WAMflow, einem webbasierten Editor für WAM-Diagramme, mit denen sich die Architektur von Websystemen entwerfen und vermitteln lässt.',
            technologies: ['React', 'Next.js', 'JointJS', 'MongoDB'],
          },
        ],
      },
      {
        company: 'AI-SSISTANT',
        website: null,
        logo: null,
        location: 'Bayern',
        positions: [
          {
            title: 'Full Stack Engineer',
            period: 'Sept. 2023 – Feb. 2024',
            employmentType: 'Werkstudent',
            description:
              'Mitarbeit an der Website von AI-SSISTANT: Oberflächen mit React umgesetzt, an ein LoopBack-4-Backend angebunden und in Code-Reviews mitgewirkt.',
            technologies: ['React', 'JavaScript', 'LoopBack 4', 'MongoDB', 'GSAP', 'Figma', 'Docker'],
          },
        ],
      },
    ],
  },
  education: {
    title: 'Ausbildung',
    degrees: [
      {
        title: 'Master of Science, Automotive Software Engineering',
        school: 'Technische Universität Chemnitz',
        website: 'https://www.tu-chemnitz.de/',
        logo: '/logos/tu-chemnitz.svg',
        location: 'Chemnitz',
        period: 'Okt. 2021 – Dez. 2025',
        description:
          'Schwerpunkte: Entwicklung von Hardware- und Softwaresystemen, Multicore-Programmierung, Optimierung im Compilerbau, Bildverarbeitung und Mobilfunknetze.',
      },
      {
        title: 'Bachelor of Science, Computer and Communication Engineering',
        school: 'Lebanese International University',
        website: 'https://liu.edu.lb/',
        logo: '/logos/liu.png',
        location: 'Libanon',
        period: 'Okt. 2018 – Juni 2021',
        description:
          'Schwerpunkte: Web- und Android-Entwicklung, objektorientierte Programmierung mit Java, Rechnernetze, Rechnerarchitektur und Mikrocontroller.',
      },
    ],
  },
  spokenLanguages: {
    title: 'Sprachen',
    items: [
      { name: 'Arabisch', level: 'Muttersprache' },
      { name: 'Englisch', level: 'Verhandlungssicher' },
      { name: 'Deutsch', level: 'B1' },
    ],
  },
  projects: {
    title: 'Projekte',
    items: [
      {
        name: 'WAMflow',
        description:
          'Webbasierter Editor, mit dem sich die Architektur von Websystemen als WAM-Diagramm zeichnen lässt.',
        technologies: ['React', 'Next.js', 'JointJS', 'MongoDB'],
        projectLink: { label: 'Editor öffnen', url: 'https://wamflow.netlify.app/editor' },
        links: [{ label: 'Artikel bei IEEE', url: 'https://ieeexplore.ieee.org/document/11315202' }],
      },
      {
        name: 'Auto-Damm',
        description:
          'Website für einen Autoteilehandel mit zertifizierter Altautoverwertung in Frankenberg/Sachsen, ein Familienbetrieb in dritter Generation.',
        technologies: ['Angular', 'Cloudflare'],
        projectLink: { label: 'Website öffnen', url: 'https://www.auto-damm.de/' },
        links: [],
      },
      {
        name: 'HabitLine',
        description:
          'iPhone-App, mit der sich Gewohnheiten täglich festhalten und als Serien und Diagramme auswerten lassen.',
        technologies: ['Swift', 'SwiftUI', 'SwiftData', 'Swift Charts'],
        projectLink: null,
        links: [],
      },
    ],
  },
  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Unter dieser Adresse gibt es keine Seite.',
  },
  legalNotice: DE_LEGAL_NOTICE,
  privacy: DE_PRIVACY,
};
