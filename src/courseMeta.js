import { labs } from './labs.js';

export const SITE_URL = 'https://bewt-ta.pages.dev';
export const SITE_NAME = 'Backend Web Technology (2501CS402) — Manas Borisagar';
export const COURSE_CODE = '2501CS402';
export const COURSE_NAME = 'Backend Web Technology';
export const AUTHOR_NAME = 'Manas Borisagar';
export const UNIVERSITY_NAME = 'Darshan University';
export const UNIVERSITY_SHORT = 'DU';

/**
 * Generates a deterministic, URL-safe slug for a lab.
 * @param {{ id: number, title: string }} lab
 * @returns {string}
 */
export function getLabSlug(lab) {
  const cleanTitle = String(lab.title || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${String(lab.id).padStart(2, '0')}-${cleanTitle}`;
}

/**
 * Returns the canonical pathname for a lab.
 * @param {{ id: number, title: string }} lab
 * @returns {string}
 */
export function getLabPath(lab) {
  return `/labs/${getLabSlug(lab)}/`;
}

/**
 * Strictly parses a lab ID from pathname, search params, or hash.
 * Returns null for the Course Overview root ("/") or unrecognized routes.
 * @param {string} pathname
 * @param {string} [search]
 * @param {string} [hash]
 * @returns {number | null}
 */
export function parseLabIdFromLocation(pathname = '/', search = '', hash = '') {
  const normalizedPath = String(pathname || '/').replace(/\/+$/, '') || '/';

  if (normalizedPath.startsWith('/labs/')) {
    const slug = normalizedPath.slice('/labs/'.length).split('/')[0];
    const matched = labs.find((item) => getLabSlug(item) === slug);
    if (matched) return matched.id;

    const numericPrefix = Number(slug.split('-')[0]);
    if (Number.isInteger(numericPrefix) && numericPrefix >= 1 && numericPrefix <= labs.length) {
      return numericPrefix;
    }
  }

  if (search) {
    const params = new URLSearchParams(search);
    const rawLab = params.get('lab');
    if (rawLab !== null) {
      const parsed = Number(rawLab);
      if (Number.isInteger(parsed) && parsed >= 1 && parsed <= labs.length) {
        return parsed;
      }
    }
  }

  if (hash && /^#lab-\d+$/.test(hash)) {
    const parsed = Number(hash.slice('#lab-'.length));
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= labs.length) {
      return parsed;
    }
  }

  return null;
}

export const courseFaqs = [
  {
    question: 'What does the Backend Web Technology (2501CS402) course at Darshan University cover?',
    answer:
      'The 2501CS402 Backend Web Technology curriculum at Darshan University (DU) spans 30 hands-on labs: JavaScript & ES6 foundations, Node.js core modules (fs, path, os, events, http), Express.js routing & middleware, MongoDB & Mongoose CRUD, JWT authentication, MERN stack integration, NestJS controllers/providers/TypeORM/testing, Next.js App Router, Prisma ORM with MySQL/PostgreSQL, Server Actions, and automated testing with Jest, Vitest, and Playwright.',
  },
  {
    question: 'Who created this Backend Web Technology lab guide?',
    answer:
      'This complete 30-lab course guide, teaching notes, code walkthroughs, and exercise solutions were prepared by Manas Borisagar for students studying Backend Web Technology (2501CS402) at Darshan University and developers learning modern backend engineering.',
  },
  {
    question: 'How can I revise the entire Backend Web Course in one shot?',
    answer:
      'Use the One-Shot Course Roadmap on the home page to scan every module in sequence, read the "01 — Understand" mental model and worked code snippet in each lab, and open the "Step-by-step guide" tab for setup commands and exercise-by-exercise solution hints.',
  },
  {
    question: 'Which backend frameworks and databases are included in these 30 labs?',
    answer:
      'You practice vanilla Node.js HTTP servers, Express.js, MongoDB with Mongoose, JWT authentication, NestJS with TypeScript and TypeORM, Next.js App Router (Route Handlers, Proxy/Middleware, Server Actions, Client Components), MySQL, PostgreSQL, Prisma ORM, and testing with Jest, Vitest, and Playwright.',
  },
];

/**
 * Returns SEO metadata and JSON-LD structured data for the Course Overview root ("/").
 */
export function buildHomeSeo() {
  const title = 'Backend Web Technology (2501CS402) — Complete Course & One-Shot Guide | Manas Borisagar · DU';
  const description =
    'Complete Backend Web Course & one-shot guide for Backend Web Technology (2501CS402) at Darshan University (DU), prepared by Manas Borisagar. Master all 30 labs: JavaScript, Node.js, Express, MongoDB, JWT Auth, NestJS, Next.js, Prisma, and Jest/Playwright testing.';
  const canonicalUrl = `${SITE_URL}/`;
  const keywords = [
    'Backend Web Technology',
    'Backend Web Course',
    'Backend Web Technology DU',
    'Backend Web Technology Darshan University',
    '2501CS402',
    'Manas Borisagar',
    'Backend Web by Manas Borisagar',
    'Backend Course One Shot',
    'Node.js Express MongoDB Lab Guide',
    'NestJS Next.js Prisma Course',
    'Darshan University Backend Labs',
  ].join(', ');

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      alternateName: ['Backend Web by Manas Borisagar', 'BEWT 2501CS402 DU', 'Backend Course One Shot'],
      url: canonicalUrl,
      author: {
        '@type': 'Person',
        name: AUTHOR_NAME,
        url: canonicalUrl,
      },
      inLanguage: 'en',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: `${COURSE_NAME} (${COURSE_CODE}) — Complete Lab Course & One-Shot Guide`,
      description,
      courseCode: COURSE_CODE,
      url: canonicalUrl,
      inLanguage: 'en',
      educationalLevel: 'Undergraduate / Intermediate',
      teaches: [
        'JavaScript & ES6',
        'Node.js Core Modules',
        'Express.js REST APIs & Middleware',
        'MongoDB & Mongoose',
        'JWT Authentication',
        'MERN Stack',
        'NestJS & TypeORM',
        'Next.js App Router & Server Actions',
        'Prisma ORM with MySQL & PostgreSQL',
        'Automated Testing with Jest, Vitest, and Playwright',
      ],
      provider: {
        '@type': 'CollegeOrUniversity',
        name: UNIVERSITY_NAME,
        alternateName: UNIVERSITY_SHORT,
      },
      creator: {
        '@type': 'Person',
        name: AUTHOR_NAME,
      },
      author: {
        '@type': 'Person',
        name: AUTHOR_NAME,
      },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'online',
        instructor: {
          '@type': 'Person',
          name: AUTHOR_NAME,
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Backend Web Technology (2501CS402) — All 30 Practical Labs',
      numberOfItems: labs.length,
      itemListElement: labs.map((lab, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `Lab ${String(lab.id).padStart(2, '0')}: ${lab.title}`,
        url: `${SITE_URL}${getLabPath(lab)}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: courseFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return { title, description, canonicalUrl, keywords, jsonLd };
}

/**
 * Returns SEO metadata and JSON-LD structured data for an individual lab page.
 * @param {typeof labs[number]} lab
 */
export function buildLabSeo(lab) {
  const labNum = String(lab.id).padStart(2, '0');
  const title = `Lab ${labNum}: ${lab.title} — Backend Web Technology (2501CS402) | Manas Borisagar`;
  const description = `Lab ${labNum} (${lab.group} · ${lab.level}): ${lab.summary} Complete teaching guide, ${lab.exercises.length} practical exercises, and step-by-step solutions by Manas Borisagar for Darshan University (DU) 2501CS402.`;
  const canonicalUrl = `${SITE_URL}${getLabPath(lab)}`;
  const keywords = [
    `Lab ${labNum} ${lab.title}`,
    lab.title,
    lab.group,
    lab.topic,
    lab.language,
    'Backend Web Technology',
    '2501CS402',
    'Darshan University',
    'DU',
    'Manas Borisagar',
    'Backend Web Course',
  ].join(', ');

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: `Lab ${labNum}: ${lab.title}`,
      description,
      url: canonicalUrl,
      learningResourceType: 'Lab Guide & Worked Examples',
      educationalLevel: lab.level,
      inLanguage: 'en',
      keywords: lab.topic,
      author: {
        '@type': 'Person',
        name: AUTHOR_NAME,
      },
      isPartOf: {
        '@type': 'Course',
        name: `${COURSE_NAME} (${COURSE_CODE})`,
        url: `${SITE_URL}/`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Backend Web Course',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: lab.group,
          item: `${SITE_URL}/#module-${lab.group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: `Lab ${labNum}: ${lab.title}`,
          item: canonicalUrl,
        },
      ],
    },
  ];

  return { title, description, canonicalUrl, keywords, jsonLd };
}
