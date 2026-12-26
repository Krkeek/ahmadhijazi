import { SiteContent } from '@core/models/site-content';

import { EN_LEGAL_NOTICE } from './en.legal-notice';
import { EN_PRIVACY } from './en.privacy';

export const EN_CONTENT: SiteContent = {
  descriptions: {
    home: 'Ahmad Hijazi is a Full Stack Engineer in Chemnitz, Germany, who builds web applications with Angular and ASP.NET Core. See experience, education and projects.',
    legalNotice: 'Legal notice for the website of Ahmad Hijazi: who is responsible and how to get in touch.',
    privacy:
      'Which data is processed when you visit the website of Ahmad Hijazi, what for, and which rights data subjects have.',
  },
  navigation: {
    label: 'Sections',
    otherLanguage: 'Deutsch',
    home: 'Back to the home page',
    legal: 'Legal',
  },
  profile: {
    name: 'Ahmad Hijazi',
    role: 'Full Stack Engineer',
    location: 'Chemnitz, Germany',
    summary: 'I build web applications with Angular and ASP.NET Core.',
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmadhijazii/', logo: '/logos/linkedin.png' },
      { label: 'GitHub', url: 'https://github.com/Krkeek', logo: '/logos/github.svg' },
      { label: 'Instagram', url: 'https://www.instagram.com/ahmad_hijazii_/', logo: '/logos/instagram.svg' },
      { label: 'Email', url: 'mailto:ahmadhijazi_me@hotmail.com', logo: '/logos/email.svg' },
    ],
  },
  about: {
    title: 'About me',
    paragraphs: [
      'I am a Full Stack Engineer at domeba in Chemnitz with several years of professional experience. I work in an agile team on iManSys, a compliance management solution, using Angular, Angular Material, ASP.NET Core (C#, Clean Architecture), SQL Server and Azure DevOps.',
      "After my bachelor's degree in Computer and Communication Engineering at Lebanese International University, I completed my master's in Automotive Software Engineering at Chemnitz University of Technology, where I developed the diagram editor WAMflow. The paper about it was published by IEEE in January 2026.",
      'Beyond that, I have years of experience with the MERN stack (MongoDB, Express.js, React and Node.js), as well as Next.js, GSAP, jQuery, Figma, PHP and Bootstrap.',
      'I now also code with AI agents, using OpenCode.',
    ],
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        company: 'domeba GmbH',
        website: 'https://www.domeba.com/',
        logo: '/logos/domeba.svg',
        location: 'Chemnitz',
        positions: [
          {
            title: 'Full Stack Engineer',
            period: 'Jan 2026 – present',
            employmentType: 'Full-time',
            description:
              'Working on iManSys, a compliance management solution, in an agile team: I develop new features, fix bugs and review code.',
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
            period: 'Nov 2024 – Dec 2025',
            employmentType: 'Working student',
            description: '',
            technologies: [],
          },
        ],
      },
      {
        company: 'Chemnitz University of Technology',
        website: 'https://www.tu-chemnitz.de/',
        logo: '/logos/tu-chemnitz.svg',
        location: 'Chemnitz',
        positions: [
          {
            title: 'Full Stack Engineer',
            period: 'Mar 2024 – Nov 2024',
            employmentType: 'Working student',
            description:
              'Conceived, designed and developed WAMflow, a web-based editor for WAM diagrams, which are used to design and communicate the architecture of web systems.',
            technologies: ['React', 'Next.js', 'JointJS', 'MongoDB'],
          },
        ],
      },
      {
        company: 'AI-SSISTANT',
        website: null,
        logo: null,
        location: 'Bavaria',
        positions: [
          {
            title: 'Full Stack Engineer',
            period: 'Sep 2023 – Feb 2024',
            employmentType: 'Working student',
            description:
              'Contributed to the AI-SSISTANT website: built interfaces with React, connected them to a LoopBack 4 backend and took part in code reviews.',
            technologies: ['React', 'JavaScript', 'LoopBack 4', 'MongoDB', 'GSAP', 'Figma', 'Docker'],
          },
        ],
      },
    ],
  },
  education: {
    title: 'Education',
    degrees: [
      {
        title: 'Master of Science, Automotive Software Engineering',
        school: 'Chemnitz University of Technology',
        website: 'https://www.tu-chemnitz.de/',
        logo: '/logos/tu-chemnitz.svg',
        location: 'Chemnitz',
        period: 'Oct 2021 – Dec 2025',
        description:
          'Focus: development of hardware and software systems, multi-core programming, optimization in compiler construction, image processing and mobile networks.',
      },
      {
        title: 'Bachelor of Science, Computer and Communication Engineering',
        school: 'Lebanese International University',
        website: 'https://liu.edu.lb/',
        logo: '/logos/liu.png',
        location: 'Lebanon',
        period: 'Oct 2018 – Jun 2021',
        description:
          'Focus: web and Android development, object-oriented programming with Java, computer networks, computer architecture and microcontrollers.',
      },
    ],
  },
  spokenLanguages: {
    title: 'Languages',
    items: [
      { name: 'Arabic', level: 'Native' },
      { name: 'English', level: 'C1' },
      { name: 'German', level: 'B1' },
    ],
  },
  projects: {
    title: 'Projects',
    items: [
      {
        name: 'WAMflow',
        description: 'Web-based editor for drawing the architecture of web systems as WAM diagrams.',
        technologies: ['React', 'Next.js', 'JointJS', 'MongoDB'],
        projectLink: { label: 'Open the editor', url: 'https://wamflow.netlify.app/editor' },
        links: [{ label: 'Paper at IEEE', url: 'https://ieeexplore.ieee.org/document/11315202' }],
      },
      {
        name: 'Auto-Damm',
        description:
          'Website for a car parts dealer and certified vehicle dismantler in Frankenberg, Saxony, a third-generation family business.',
        technologies: ['Angular', 'Cloudflare'],
        projectLink: { label: 'Open the website', url: 'https://www.auto-damm.de/' },
        links: [],
      },
      {
        name: 'HabitLine',
        description: 'iPhone app for logging habits every day and reviewing them as streaks and charts.',
        technologies: ['Swift', 'SwiftUI', 'SwiftData', 'Swift Charts'],
        projectLink: null,
        links: [],
      },
    ],
  },
  notFound: {
    title: 'Page not found',
    text: 'There is no page at this address.',
  },
  legalNotice: EN_LEGAL_NOTICE,
  privacy: EN_PRIVACY,
};
