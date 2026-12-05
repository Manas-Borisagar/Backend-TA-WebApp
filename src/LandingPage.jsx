import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ArrowDownRight,
  BookOpen,
  Check,
  Code2,
  Compass,
  Layers,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { labs } from './labs.js';
import { useScrollReveal } from './useScrollReveal.js';
import {
  AUTHOR_NAME,
  COURSE_CODE,
  COURSE_NAME,
  UNIVERSITY_NAME,
  UNIVERSITY_SHORT,
  courseFaqs,
  getLabPath,
} from './courseMeta.js';

const HERO_SNIPPETS = [
  {
    id: 'node',
    label: 'Node.js',
    file: 'server.js',
    labId: 7,
    code: `import http from 'node:http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ course: '2501CS402', status: 'ready' }));
});

server.listen(3000);`,
  },
  {
    id: 'express',
    label: 'Express + JWT',
    file: 'auth.middleware.js',
    labId: 12,
    code: `app.get('/api/profile', verifyBearerToken, async (req, res) => {
  const student = await Student.findById(req.user.id)
    .select('name semester branch')
    .lean();
  res.json({ student });
});`,
  },
  {
    id: 'nestjs',
    label: 'NestJS',
    file: 'students.controller.ts',
    labId: 13,
    code: `@Controller('students')
export class StudentsController {
  constructor(private readonly service: StudentsService) {}

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
}`,
  },
  {
    id: 'prisma',
    label: 'Next.js + Prisma',
    file: 'actions.ts',
    labId: 28,
    code: `'use server';
export async function createTask(formData: FormData) {
  const title = String(formData.get('title') ?? '').trim();
  if (title.length < 2) return { error: 'Invalid title' };
  return prisma.task.create({ data: { title } });
}`,
  },
];

const STACK_PILLS = [
  'JavaScript ES6',
  'Node.js Core',
  'Express.js',
  'MongoDB & Mongoose',
  'JWT Authentication',
  'MERN Stack',
  'NestJS & TypeORM',
  'MySQL & PostgreSQL',
  'Next.js App Router',
  'Prisma ORM',
  'Jest · Vitest · Playwright',
];

const CURRICULUM_FILTERS = [
  { id: 'all', label: 'All 30 Labs' },
  { id: 'foundations', label: 'JS & Node.js', groups: ['JavaScript foundations', 'Node.js essentials'] },
  { id: 'servers', label: 'Express & Auth', groups: ['Web servers', 'Authentication', 'Full-stack applications'] },
  { id: 'databases', label: 'Databases & Prisma', groups: ['Databases'] },
  { id: 'nestjs', label: 'NestJS', groups: ['NestJS'] },
  { id: 'nextjs', label: 'Next.js & Testing', groups: ['Next.js', 'Testing'] },
];

export default function LandingPage({
  theme,
  onToggleTheme,
  done,
  nextIncompleteLab,
  onNavigateLab,
}) {
  const [activeSnippetId, setActiveSnippetId] = useState('node');
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeSnippet =
    HERO_SNIPPETS.find((item) => item.id === activeSnippetId) || HERO_SNIPPETS[0];

  useScrollReveal(`${activeFilter}-${searchQuery}`);

  const visibleLabs = useMemo(() => {
    const filterObj = CURRICULUM_FILTERS.find((f) => f.id === activeFilter);
    const q = searchQuery.trim().toLowerCase();

    return labs.filter((lab) => {
      if (filterObj?.groups && !filterObj.groups.includes(lab.group)) return false;
      if (!q) return true;
      const num = String(lab.id).padStart(2, '0');
      const haystack = `lab ${lab.id} ${num} ${lab.title} ${lab.summary} ${lab.group} ${lab.topic} ${lab.language}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFilter, searchQuery]);

  const groupedVisibleLabs = useMemo(() => {
    const groupOrder = [...new Set(visibleLabs.map((l) => l.group))];
    return groupOrder.map((groupName) => ({
      groupName,
      items: visibleLabs.filter((l) => l.group === groupName),
    }));
  }, [visibleLabs]);

  const startLab = done.length > 0 ? nextIncompleteLab : labs[0];

  return (
    <div className="app landing-app" data-theme={theme}>
      <a className="skip-link" href="#landing-main">
        Skip to main content
      </a>

      <header className="topbar landing-topbar">
        <a
          className="brand"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            b.
          </span>
          <span>
            backend<span className="brand-light">web</span>
            <small>PREPARED BY MANAS BORISAGAR</small>
          </span>
        </a>

        <nav className="landing-nav" aria-label="Landing sections">
          <a href="#features">Highlights</a>
          <a href="#curriculum">30 Labs</a>
          <a href="#author">Author</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="topbar-right">
          <a
            href={getLabPath(startLab)}
            className="nav-cta-btn"
            onClick={(e) => onNavigateLab(startLab.id, e)}
          >
            <span>{done.length > 0 ? `Resume Lab ${String(startLab.id).padStart(2, '0')}` : 'Open Workspace'}</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            className="icon-button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <button
            type="button"
            className="icon-button landing-mobile-toggle"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileNavOpen}
          >
            {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {mobileNavOpen && (
        <div className="landing-mobile-sheet" role="dialog" aria-label="Mobile navigation">
          <a href="#features" onClick={() => setMobileNavOpen(false)}>
            Course Highlights
          </a>
          <a href="#curriculum" onClick={() => setMobileNavOpen(false)}>
            All 30 Labs Syllabus
          </a>
          <a href="#author" onClick={() => setMobileNavOpen(false)}>
            About Manas Borisagar
          </a>
          <a href="#faq" onClick={() => setMobileNavOpen(false)}>
            Course FAQ
          </a>
          <a
            href={getLabPath(startLab)}
            className="sheet-primary-cta"
            onClick={(e) => {
              setMobileNavOpen(false);
              onNavigateLab(startLab.id, e);
            }}
          >
            {done.length > 0
              ? `Resume Lab ${String(startLab.id).padStart(2, '0')}`
              : 'Launch Lab 01 Workspace'}
            <ArrowUpRight size={15} />
          </a>
        </div>
      )}

      <main id="landing-main" className="landing-main">
        {/* Hero */}
        <section className="lp-hero">
          <div className="lp-hero-bg" aria-hidden="true" />
          <div className="lp-container lp-hero-grid">
            <div className="lp-hero-copy">
              <div className="lp-badge-row">
                <span className="lp-live-pill">
                  <span className="art-indicator" />
                  {UNIVERSITY_NAME.toUpperCase()} ({UNIVERSITY_SHORT}) · {COURSE_CODE}
                </span>
                <span className="lp-author-tag">By {AUTHOR_NAME}</span>
              </div>

              <h1 className="lp-h1">
                Master <span>Backend Web Technology</span> — in One Shot.
              </h1>

              <p className="lp-lead">
                The complete 30-lab <strong>Backend Web Course</strong> prepared by{' '}
                <strong>{AUTHOR_NAME}</strong> for{' '}
                <strong>
                  {UNIVERSITY_NAME} ({UNIVERSITY_SHORT})
                </strong>{' '}
                students. Go from JavaScript &amp; Node.js fundamentals to production Express APIs,
                MongoDB, JWT Auth, NestJS, Next.js App Router, Prisma ORM, and Playwright testing.
              </p>

              <div className="lp-cta-row">
                <a
                  href={getLabPath(startLab)}
                  className="lp-btn-primary"
                  onClick={(e) => onNavigateLab(startLab.id, e)}
                >
                  {done.length > 0
                    ? `Continue Lab ${String(startLab.id).padStart(2, '0')}`
                    : 'Start Learning — Lab 01'}
                  <ArrowUpRight size={16} />
                </a>
                <a href="#curriculum" className="lp-btn-secondary">
                  Explore 30-Lab Syllabus
                  <ArrowDownRight size={16} />
                </a>
              </div>

              <div className="lp-metrics" aria-label="Course statistics">
                <div>
                  <b>30</b>
                  <span>Practical Labs</span>
                </div>
                <div>
                  <b>150+</b>
                  <span>Exercises &amp; Hints</span>
                </div>
                <div>
                  <b>9</b>
                  <span>Core Modules</span>
                </div>
                <div>
                  <b>
                    {done.length}/{labs.length}
                  </b>
                  <span>Your Progress</span>
                </div>
              </div>
            </div>

            <div className="lp-ide-card">
              <div className="lp-ide-top">
                <div className="lp-ide-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="lp-ide-tabs" role="tablist" aria-label="Stack code previews">
                  {HERO_SNIPPETS.map((snippet) => (
                    <button
                      type="button"
                      key={snippet.id}
                      role="tab"
                      aria-selected={activeSnippet.id === snippet.id}
                      className={activeSnippet.id === snippet.id ? 'active' : ''}
                      onClick={() => setActiveSnippetId(snippet.id)}
                    >
                      {snippet.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lp-ide-meta">
                <span>
                  <Terminal size={13} /> {activeSnippet.file}
                </span>
                <span>LAB {String(activeSnippet.labId).padStart(2, '0')}</span>
              </div>

              <pre className="lp-ide-code" key={activeSnippet.id}>
                <code>{activeSnippet.code}</code>
              </pre>

              <div className="lp-ide-foot">
                <span>Interactive walkthrough &amp; solution hints inside</span>
                <a
                  href={getLabPath(labs[activeSnippet.labId - 1])}
                  onClick={(e) => onNavigateLab(activeSnippet.labId, e)}
                >
                  Open Lab {String(activeSnippet.labId).padStart(2, '0')} <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Ribbon */}
        <section className="lp-stack-band" aria-label="Technologies covered">
          <div className="lp-container">
            <div className="lp-stack-inner">
              <span className="eyebrow">FULL-STACK COVERAGE · {COURSE_CODE}</span>
              <div className="lp-stack-pills">
                {STACK_PILLS.map((tech) => (
                  <span key={tech} className="lp-tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bento Highlights */}
        <section id="features" className="lp-section">
          <div className="lp-container">
            <div className="lp-section-head">
              <span className="eyebrow">WHY THIS GUIDE WORKS</span>
              <h2>Designed like real engineering docs, built for DU exam &amp; lab prep.</h2>
              <p>
                Every single lab separates concept, real-world purpose, runnable code, and
                step-by-step exercise hints so nothing feels like guesswork.
              </p>
            </div>

            <div className="lp-bento-grid">
              <article className="lp-bento-card lp-bento-wide" data-reveal="visible">
                <span className="lp-bento-icon">
                  <Compass size={18} />
                </span>
                <span className="eyebrow">01 · ONE-SHOT ARCHITECTURE</span>
                <h3>Mental models before syntax</h3>
                <p>
                  Instead of dumping raw boilerplate, every lab starts with the core request/data
                  flow, why it matters in production systems, and what boundary cases to watch for.
                </p>
              </article>

              <article className="lp-bento-card" data-reveal="visible">
                <span className="lp-bento-icon">
                  <Code2 size={18} />
                </span>
                <span className="eyebrow">02 · WORKED EXAMPLES</span>
                <h3>Copy-ready starter code</h3>
                <p>
                  Focused snippets in JavaScript, TypeScript, Express, NestJS, Prisma, and SQL with
                  instant one-click copy.
                </p>
              </article>

              <article className="lp-bento-card" data-reveal="visible">
                <span className="lp-bento-icon">
                  <BookOpen size={18} />
                </span>
                <span className="eyebrow">03 · STEP-BY-STEP SOLUTIONS</span>
                <h3>150+ guided exercise hints</h3>
                <p>
                  Try each task first, then reveal the exact solution strategy and setup commands
                  from the lab README.
                </p>
              </article>

              <article className="lp-bento-card lp-bento-wide" data-reveal="visible">
                <span className="lp-bento-icon">
                  <Zap size={18} />
                </span>
                <span className="eyebrow">04 · RESIZABLE WORKSPACE &amp; PROGRESS</span>
                <h3>Fast desktop workspace, effortless mobile drawer</h3>
                <p>
                  Drag-resize the lab sidebar on desktop, jump anywhere with{' '}
                  <code>⌘K</code> / <code>Ctrl K</code>, switch light/dark themes, and track your
                  30-lab completion right in your browser.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Interactive One-Shot Curriculum Explorer */}
        <section id="curriculum" className="lp-section lp-curriculum-section">
          <div className="lp-container">
            <div className="lp-section-head">
              <span className="eyebrow">COMPLETE 30-LAB CURRICULUM · {COURSE_CODE}</span>
              <h2>Every lab in the Backend Web Technology course</h2>
              <p>
                Filter by track or search any topic (e.g. <code>jwt</code>, <code>prisma</code>,{' '}
                <code>typeorm</code>, <code>middleware</code>) and jump straight into the workspace.
              </p>
            </div>

            <div className="lp-curriculum-controls">
              <div className="lp-filter-pills" role="group" aria-label="Filter syllabus by track">
                {CURRICULUM_FILTERS.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`filter ${activeFilter === item.id ? 'selected' : ''}`}
                    onClick={() => setActiveFilter(item.id)}
                    aria-pressed={activeFilter === item.id}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <label className="search-box lp-curriculum-search">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 30 labs, topics, or tools..."
                  aria-label="Search curriculum labs"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear curriculum search"
                  >
                    <X size={13} />
                  </button>
                )}
              </label>
            </div>

            {groupedVisibleLabs.length === 0 ? (
              <div className="lp-empty-state">
                <p>No labs match "{searchQuery}".</p>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                  }}
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="module-stack" key={`${activeFilter}-${searchQuery}`}>
                {groupedVisibleLabs.map(({ groupName, items }) => (
                  <section
                    className="module-block"
                    key={groupName}
                    id={`module-${groupName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    data-reveal="visible"
                  >
                    <div className="module-head">
                      <h3>{groupName}</h3>
                      <span className="module-count">
                        {items.length} {items.length === 1 ? 'lab' : 'labs'}
                      </span>
                    </div>
                    <div className="roadmap-grid">
                      {items.map((lab) => {
                        const isDone = done.includes(lab.id);
                        return (
                          <a
                            key={lab.id}
                            href={getLabPath(lab)}
                            className={`roadmap-card ${isDone ? 'is-done' : ''}`}
                            onClick={(e) => onNavigateLab(lab.id, e)}
                          >
                            <div className="roadmap-card-top">
                              <span className="pill">LAB {String(lab.id).padStart(2, '0')}</span>
                              <span className="roadmap-level">{lab.level}</span>
                              {isDone && (
                                <span className="roadmap-done" aria-label="Completed">
                                  <Check size={13} />
                                </span>
                              )}
                            </div>
                            <h4>{lab.title}</h4>
                            <p>{lab.summary}</p>
                            <div className="roadmap-card-foot">
                              <span>{lab.language}</span>
                              <span>{lab.exercises.length} exercises</span>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Author & University Spotlight */}
        <section id="author" className="lp-section">
          <div className="lp-container">
            <div className="lp-author-spotlight" data-reveal="visible">
              <div className="lp-author-left">
                <span className="eyebrow">COURSE AUTHOR &amp; CURATOR</span>
                <h2>Prepared by {AUTHOR_NAME}</h2>
                <p>
                  Created for{' '}
                  <strong>
                    {UNIVERSITY_NAME} ({UNIVERSITY_SHORT})
                  </strong>{' '}
                  Computer Science &amp; Engineering students taking{' '}
                  <strong>
                    {COURSE_NAME} ({COURSE_CODE})
                  </strong>
                  . Every lab connects core backend engineering principles — validation, status codes,
                  relational &amp; document modeling, auth, and automated tests — into one coherent
                  one-shot reference.
                </p>
                <div className="lp-author-actions">
                  <a
                    href={getLabPath(labs[0])}
                    className="lp-btn-primary"
                    onClick={(e) => onNavigateLab(1, e)}
                  >
                    Start from Lab 01 <ArrowUpRight size={15} />
                  </a>
                  <a
                    href={getLabPath(labs[11])}
                    className="lp-btn-secondary"
                    onClick={(e) => onNavigateLab(12, e)}
                  >
                    Jump to JWT Auth (Lab 12)
                  </a>
                </div>
              </div>

              <div className="lp-author-card">
                <div className="lp-avatar-row">
                  <span className="lp-avatar" aria-hidden="true">
                    MB
                  </span>
                  <div>
                    <b>{AUTHOR_NAME}</b>
                    <span>
                      {COURSE_NAME} · {COURSE_CODE}
                    </span>
                  </div>
                </div>
                <ul className="lp-check-list">
                  <li>
                    <Check size={14} /> Complete 30-lab DU syllabus walkthroughs
                  </li>
                  <li>
                    <Check size={14} /> Express, MongoDB, NestJS, Next.js &amp; Prisma
                  </li>
                  <li>
                    <Check size={14} /> Security-first validation &amp; auth practices
                  </li>
                  <li>
                    <Check size={14} /> Built for rapid exam &amp; practical revision
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="lp-section lp-faq-wrap">
          <div className="lp-container">
            <div className="lp-section-head">
              <span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span>
              <h2>Everything about {COURSE_CODE} &amp; this guide</h2>
            </div>

            <div className="solution-exercise-list faq-list">
              {courseFaqs.map((item) => (
                <details key={item.question}>
                  <summary>
                    <span>FAQ</span>
                    {item.question}
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="lp-section lp-final-cta-section">
          <div className="lp-container">
            <div className="lp-final-cta" data-reveal="visible">
              <div>
                <span className="eyebrow">READY TO START?</span>
                <h2>Open the interactive 30-lab workspace now.</h2>
                <p>
                  Track your progress locally, copy starter code, and work through every Backend Web
                  Technology practical step by step.
                </p>
              </div>
              <a
                href={getLabPath(startLab)}
                className="lp-btn-primary lp-btn-invert"
                onClick={(e) => onNavigateLab(startLab.id, e)}
              >
                <Sparkles size={15} />
                {done.length > 0
                  ? `Continue Lab ${String(startLab.id).padStart(2, '0')}`
                  : 'Launch Lab 01'}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-container lp-footer-inner">
          <span>
            {COURSE_NAME} · {COURSE_CODE} · {UNIVERSITY_NAME} ({UNIVERSITY_SHORT})
          </span>
          <span className="prepared-by">Prepared by {AUTHOR_NAME}</span>
        </div>
      </footer>
    </div>
  );
}
