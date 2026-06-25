import {ReactNode} from 'react';

import GithubIcon from './components/Icon/GithubIcon';
import LinkedInIcon from './components/Icon/LinkedInIcon';

export interface SiteMeta {
  title: string;
  description: string;
}

export interface NavItem {
  href: string;
  label: string;
}

export interface SkillCategory {
  label: string;
  accent: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: ReactNode[];
}

export interface EducationItem {
  school: string;
  degree: string;
  location: string;
}

export interface GalleryItem {
  src: string;
  caption: string;
  description: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  Icon: typeof GithubIcon;
}

export const SectionId = {
  Hero: 'home',
  About: 'about',
  Skills: 'skills',
  Experience: 'experience',
  Education: 'education',
  Gallery: 'gallery',
  Contact: 'contact',
} as const;

export const siteMeta: SiteMeta = {
  title: 'Yong Ji Chen — Software Engineer',
  description:
    'Yong Ji Chen is a NYC-based software engineer building native C++ desktop software, full-stack TypeScript/React products, and AI/LLM-powered experiences.',
};

export const navItems: NavItem[] = [
  {href: `#${SectionId.Hero}`, label: 'Home'},
  {href: `#${SectionId.About}`, label: 'About'},
  {href: `#${SectionId.Skills}`, label: 'Skills'},
  {href: `#${SectionId.Experience}`, label: 'Experience'},
  {href: `#${SectionId.Education}`, label: 'Education'},
  {href: `#${SectionId.Gallery}`, label: 'Off the Clock'},
  {href: `#${SectionId.Contact}`, label: 'Contact'},
];

export const hero = {
  name: 'Yong Ji Chen',
  roles: ['Software Engineer', 'Full-Stack Developer', 'Native C++ Engineer', 'AI / LLM Builder'],
  tagline:
    "I'm a New York–based software engineer who ships across the stack — from multithreaded native C++ desktop agents running on tens of thousands of machines to modern React/Next.js products and AI/LLM-powered features.",
  resumeHref: '/assets/resume.pdf',
};

export const about = {
  paragraphs: [
    "I'm a software engineer at Here Enterprise, where I help build a modern enterprise browser and design AI/LLM-powered tooling. Over the past several years I've worked across the full spectrum — native C++ desktop software at scale, full-stack web applications, and most recently multi-model LLM integrations.",
    'I care about reliability, clean abstractions, and making complex systems usable. I enjoy owning features end-to-end, mentoring teammates, and turning messy problems into maintainable solutions.',
  ],
  facts: [
    {label: 'Location', value: 'New York, NY'},
    {label: 'Current', value: 'Software Engineer @ Here Enterprise'},
    {label: 'Education', value: 'B.S. Computer Science, University at Buffalo'},
    {label: 'Focus', value: 'C++ · TypeScript · React · AI/LLM'},
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    label: 'Languages',
    accent: 'from-cyan-400 to-sky-500',
    skills: ['C++', 'TypeScript', 'JavaScript', 'HTML / CSS'],
  },
  {
    label: 'Frameworks & Databases',
    accent: 'from-violet-400 to-fuchsia-500',
    skills: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Elasticsearch', 'Win32 API'],
  },
  {
    label: 'DevOps',
    accent: 'from-emerald-400 to-teal-500',
    skills: ['Docker', 'GitHub CI/CD', 'Grafana'],
  },
  {
    label: 'AI / LLM',
    accent: 'from-amber-400 to-orange-500',
    skills: ['Multi-LLM integration', 'Context management', 'Token optimization', 'Chat UX'],
  },
  {
    label: 'GRC & Compliance',
    accent: 'from-rose-400 to-pink-500',
    skills: ['NIST CSF', 'HIPAA', 'BCP / BIA', 'Third Party Risk Management'],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: 'Here Enterprise',
    role: 'Software Engineer',
    location: 'New York, NY',
    period: 'Sep 2023 – Present',
    current: true,
    highlights: [
      'Led the design and implementation of an internal AI Prompt Library within the AI Center while mentoring two interns — delivering a reusable, structured prompt system with dynamic inputs and production integration that improved prompt consistency, scalability, and cross-team adoption of LLM-powered workflows.',
      'Designed and implemented a multi-model LLM feature supporting flexible routing across providers, enabling dynamic model selection based on use case and constraints.',
      'Engineered token-aware Azure OpenAI integration for a production AI assistant with intelligent context truncation and chat-history compression.',
      'Implemented base64 image handling and TPM budgeting, enabling rich multi-turn conversations with dynamic context and screenshots.',
      'Owned and shipped core features for the Here Browser, improving usability and system flexibility for users.',
      'Enhanced logging infrastructure to support larger log volumes and improve stability during long-running production sessions, enabling easier diagnosis and quicker support turnaround.',
    ],
  },
  {
    company: 'Haven Technologies',
    role: 'Full Stack Developer',
    location: 'New York, NY',
    period: 'Oct 2022 – Sep 2023',
    highlights: [
      'Drove product and risk decisions by building data visualizations (DBeaver) over 100k+ in-force policies, enabling the team to prioritize coverage and new client integration.',
      'Implemented underwriting workflows and rules that increased SaaS coverage and flexibility for new client onboarding.',
      'Shipped an end-to-end feature — government ID fetch, new DB schema, and Angular/RxJS frontend integration — and built APIs to parse application fields and improve ACORD standardization coverage.',
    ],
  },
  {
    company: 'OpenFin',
    role: 'Software Engineer',
    location: 'New York, NY',
    period: 'Jun 2019 – Oct 2022',
    highlights: [
      'Owned a multithreaded desktop agent (C++11) running on 45k+ desktops at banks and financial institutions; reduced latency and removed bottlenecks to improve startup and reliability.',
      'Led a "self-installing" feature set used by 85% of clients, enabling custom deployments; owned rollout via auto-update to 10,000+ desktops.',
      'Built Grafana dashboards for installation, feature usage, and health — reducing support load and making product usage visible for decisions.',
      'Designed a fallback mechanism for unmanaged environments to keep deployments evergreen; migrated legacy tests to Mocha/JS and GitLab CI/CD for better coverage and visibility.',
    ],
  },
  {
    company: 'Blue Cross Blue Shield',
    role: 'QA Engineer (Intern)',
    location: 'Buffalo, NY',
    period: 'May 2018 – Dec 2018',
    highlights: [
      'Created automation (Robot Framework) in a custom CI pipeline; built and maintained test suites that cut manual toil for the QA team.',
    ],
  },
  {
    company: 'Code Nation',
    role: 'Coding Instructor (Lead)',
    location: 'New York, NY',
    period: 'Jun 2017 – Aug 2017',
    highlights: ['Served as instructor lead, teaching kids from introductory to advanced JavaScript.'],
  },
  {
    company: 'Hudson Guild',
    role: 'Coding Instructor',
    location: 'New York, NY',
    period: 'Jun 2016 – Aug 2016',
    highlights: ['Taught a class on introductory HTML, CSS, and JavaScript.'],
  },
  {
    company: 'American Express',
    role: 'Software Developer Intern',
    location: 'New York, NY',
    period: 'Jun 2015 – Aug 2015',
    highlights: ['Worked on the disputes team, improving end-to-end testing using Angular.'],
  },
  {
    company: 'Thrillist',
    role: 'Software Developer Intern',
    location: 'New York, NY',
    period: 'Jun 2014 – Aug 2014',
    highlights: ["Worked with the design team to improve the company's contact page."],
  },
];

export const education: EducationItem[] = [
  {
    school: 'University at Buffalo',
    degree: 'B.S. in Computer Science',
    location: 'Buffalo, NY',
  },
];

export const gallery: GalleryItem[] = [
  {
    src: '/assets/gallery/snowboarding.png',
    caption: 'Snowboarding',
    description: 'Chasing fresh runs in the mountains every winter.',
  },
  {
    src: '/assets/gallery/motorcycle.png',
    caption: 'Riding my Grom',
    description: 'Coastal cruises on the Honda Grom when the weather is right.',
  },
  {
    src: '/assets/gallery/fishing.png',
    caption: 'Surf fishing',
    description: 'Long days on the beach, reeling in whatever bites.',
  },
];

export const contactLinks: ContactLink[] = [
  {label: 'Email', value: 'yongjichen97@gmail.com', href: 'mailto:yongjichen97@gmail.com'},
  {label: 'LinkedIn', value: 'linkedin.com/in/yongjichen', href: 'https://www.linkedin.com/in/yongjichen/'},
];

export const socialLinks: SocialLink[] = [
  {label: 'GitHub', href: 'https://github.com/YongJi97', Icon: GithubIcon},
  {label: 'LinkedIn', href: 'https://www.linkedin.com/in/yongjichen/', Icon: LinkedInIcon},
];
