import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Check,
  BookOpen,
  Menu,
  X,
  ChevronRight,
  Copy,
  Layers,
  Compass,
} from 'lucide-react';
import { labs } from './labs.js';
import { solutions } from './solutions.js';
import { labGuides } from './labGuides.js';
import LandingPage from './LandingPage.jsx';
import { useScrollReveal } from './useScrollReveal.js';
import {
  AUTHOR_NAME,
  COURSE_CODE,
  COURSE_NAME,
  UNIVERSITY_NAME,
  UNIVERSITY_SHORT,
  buildHomeSeo,
  buildLabSeo,
  getLabPath,
  parseLabIdFromLocation,
} from './courseMeta.js';

const STORAGE_THEME_KEY = 'bewt-theme';
const STORAGE_DONE_KEY = 'bewt-done';
const STORAGE_SIDEBAR_KEY = 'bewt-sidebar-width';
const DEFAULT_SIDEBAR_WIDTH = 304;
const MIN_SIDEBAR_WIDTH = 240;
const MAX_SIDEBAR_WIDTH = 480;

function clampSidebarWidth(value) {
  if (!Number.isFinite(value)) return DEFAULT_SIDEBAR_WIDTH;
  return Math.min(MAX_SIDEBAR_WIDTH, Math.max(MIN_SIDEBAR_WIDTH, Math.round(value)));
}

function readStoredSidebarWidth() {
  if (typeof window === 'undefined') return DEFAULT_SIDEBAR_WIDTH;
  try {
    const raw = window.localStorage.getItem(STORAGE_SIDEBAR_KEY);
    if (!raw) return DEFAULT_SIDEBAR_WIDTH;
    return clampSidebarWidth(Number(raw));
  } catch {
    return DEFAULT_SIDEBAR_WIDTH;
  }
}

function readStoredDone() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_DONE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((id) => Number.isInteger(id) && id >= 1 && id <= labs.length))];
  } catch {
    return [];
  }
}

function readStoredTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function renderInline(text) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link && /^https?:\/\//i.test(link[2])) {
      return (
        <a key={index} href={link[2]} target="_blank" rel="noopener noreferrer">
          {link[1]}
        </a>
      );
    }
    if (link) {
      return (
        <span key={index}>
          {link[1]} <code>{link[2]}</code>
        </span>
      );
    }
    return part;
  });
}

function CopyButton({ value, label = 'Copy', copiedLabel = 'Copied', className = '' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={`copy-btn ${copied ? 'is-copied' : ''} ${className}`.trim()}
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : label}
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

function CodeCard({ title, language, footerLabel, code }) {
  return (
    <div className="code-card">
      <div className="code-head">
        <span>
          <span className="code-dot" aria-hidden="true" />
          {title}
        </span>
        <CopyButton value={code} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
      <div className="code-foot">
        <span>{footerLabel}</span>
        <span>{language}</span>
      </div>
    </div>
  );
}

function GuideMarkdown({ source }) {
  const lines = source.split('\n');
  const blocks = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    if (line.startsWith('```')) {
      const language = line.slice(3).trim() || 'code';
      index += 1;
      const code = [];
      while (index < lines.length && !lines[index].startsWith('```')) {
        code.push(lines[index++]);
      }
      index += 1;
      const snippet = code.join('\n');
      blocks.push(
        <div className="guide-code-wrap" key={`code-${index}`}>
          <div className="guide-code-bar">
            <span>{language.toUpperCase()}</span>
            <CopyButton value={snippet} />
          </div>
          <pre className="guide-code">
            <code data-language={language}>{snippet}</code>
          </pre>
        </div>
      );
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = Math.min(heading[1].length, 4);
      if (heading[1].length === 1) {
        index += 1;
        continue;
      }
      const Heading = `h${level}`;
      blocks.push(<Heading key={`heading-${index}`}>{renderInline(heading[2])}</Heading>);
      index += 1;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quote.push(lines[index++].replace(/^>\s?/, ''));
      }
      blocks.push(
        <blockquote key={`quote-${index}`}>
          {quote.map((x, qIdx) => (
            <p key={qIdx}>{renderInline(x)}</p>
          ))}
        </blockquote>
      );
      continue;
    }
    if (/^\s*(?:[-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items = [];
      while (index < lines.length && /^\s*(?:[-*]|\d+\.)\s+/.test(lines[index])) {
        items.push(lines[index++].replace(/^\s*(?:[-*]|\d+\.)\s+/, ''));
      }
      const List = ordered ? 'ol' : 'ul';
      blocks.push(
        <List key={`list-${index}`}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </List>
      );
      continue;
    }
    const paragraph = [line];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,4}\s|```|>\s?|\s*(?:[-*]|\d+\.)\s+)/.test(lines[index])
    ) {
      paragraph.push(lines[index++]);
    }
    blocks.push(
      <p key={`paragraph-${index}`}>{renderInline(paragraph.join(' ').replace(/\s{2,}/g, ' '))}</p>
    );
  }
  return <div className="readme-guide">{blocks}</div>;
}

function updateDocumentSeo(activeLab) {
  if (typeof document === 'undefined') return;
  const seo = activeLab ? buildLabSeo(activeLab) : buildHomeSeo();
  document.title = seo.title;

  const setMeta = (selector, attrName, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attrName, value);
  };

  setMeta('meta[name="description"]', 'content', seo.description);
  setMeta('meta[name="keywords"]', 'content', seo.keywords);
  setMeta('link[rel="canonical"]', 'href', seo.canonicalUrl);
  setMeta('meta[property="og:title"]', 'content', seo.title);
  setMeta('meta[property="og:description"]', 'content', seo.description);
  setMeta('meta[property="og:url"]', 'content', seo.canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'content', seo.title);
  setMeta('meta[name="twitter:description"]', 'content', seo.description);
}

export default function App({ initialLabId = null }) {
  const [activeId, setActiveId] = useState(initialLabId);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All labs');
  const [tab, setTab] = useState('Guide');
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [done, setDone] = useState([]);
  const [sidebarWidth, setSidebarWidth] = useState(DEFAULT_SIDEBAR_WIDTH);
  const [isResizing, setIsResizing] = useState(false);
  const [shortcutHint, setShortcutHint] = useState('⌘ K');
  const searchRef = useRef(null);
  const sidebarWidthRef = useRef(DEFAULT_SIDEBAR_WIDTH);

  const active = useMemo(
    () => (activeId !== null ? labs.find((lab) => lab.id === activeId) || labs[0] : null),
    [activeId]
  );

  useScrollReveal(active ? `${active.id}-${tab}` : null);

  const groups = useMemo(() => ['All labs', ...new Set(labs.map((lab) => lab.group))], []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return labs.filter((lab) => {
      if (group !== 'All labs' && lab.group !== group) return false;
      if (!q) return true;
      const labNum = String(lab.id).padStart(2, '0');
      const searchable = [
        `lab ${lab.id}`,
        `lab ${labNum}`,
        labNum,
        lab.title,
        lab.summary,
        lab.topic,
        lab.language,
        lab.group,
        lab.exercises.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [group, query]);

  const nextIncompleteLab = useMemo(() => {
    return labs.find((lab) => !done.includes(lab.id)) || labs[0];
  }, [done]);

  useEffect(() => {
    const storedTheme = readStoredTheme();
    const storedDone = readStoredDone();
    const storedWidth = readStoredSidebarWidth();
    setTheme(storedTheme);
    setDone(storedDone);
    setSidebarWidth(storedWidth);
    sidebarWidthRef.current = storedWidth;
    if (typeof navigator !== 'undefined' && !/Mac|iPhone|iPad|iPod/i.test(navigator.platform || '')) {
      setShortcutHint('Ctrl K');
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#151615' : '#f7f7f5');
    }
  }, [theme]);

  useEffect(() => {
    updateDocumentSeo(active);
  }, [active]);

  useEffect(() => {
    const onShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        if (active !== null) {
          event.preventDefault();
          setMenuOpen(true);
          window.setTimeout(() => searchRef.current?.focus(), 40);
        }
      }
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, [active]);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onPopState = () => {
      const nextId = parseLabIdFromLocation(
        window.location.pathname,
        window.location.search,
        window.location.hash
      );
      setActiveId(nextId);
      setTab('Guide');
      setMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const persistSidebarWidth = (width) => {
    try {
      window.localStorage.setItem(STORAGE_SIDEBAR_KEY, String(width));
    } catch {
      // Ignore storage quota or private mode restrictions.
    }
  };

  const startResizing = (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = sidebarWidthRef.current;
    setIsResizing(true);
    document.body.classList.add('is-resizing-sidebar');

    const onPointerMove = (moveEvent) => {
      const nextWidth = clampSidebarWidth(startWidth + (moveEvent.clientX - startX));
      sidebarWidthRef.current = nextWidth;
      setSidebarWidth(nextWidth);
    };

    const onPointerUp = () => {
      setIsResizing(false);
      document.body.classList.remove('is-resizing-sidebar');
      persistSidebarWidth(sidebarWidthRef.current);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const handleResizerKeyDown = (event) => {
    let nextWidth = null;
    if (event.key === 'ArrowRight') nextWidth = clampSidebarWidth(sidebarWidth + 16);
    else if (event.key === 'ArrowLeft') nextWidth = clampSidebarWidth(sidebarWidth - 16);
    else if (event.key === 'Home') nextWidth = MIN_SIDEBAR_WIDTH;
    else if (event.key === 'End') nextWidth = MAX_SIDEBAR_WIDTH;

    if (nextWidth !== null) {
      event.preventDefault();
      sidebarWidthRef.current = nextWidth;
      setSidebarWidth(nextWidth);
      persistSidebarWidth(nextWidth);
    }
  };

  const resetSidebarWidth = () => {
    sidebarWidthRef.current = DEFAULT_SIDEBAR_WIDTH;
    setSidebarWidth(DEFAULT_SIDEBAR_WIDTH);
    persistSidebarWidth(DEFAULT_SIDEBAR_WIDTH);
  };

  const setColorMode = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, next);
    } catch {
      // Ignore storage quota or private mode restrictions.
    }
  };

  const toggleDone = () => {
    if (!active) return;
    const next = done.includes(active.id)
      ? done.filter((id) => id !== active.id)
      : [...done, active.id];
    setDone(next);
    try {
      window.localStorage.setItem(STORAGE_DONE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private mode restrictions.
    }
  };

  const navigate = (id, event) => {
    if (
      event &&
      (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
    ) {
      return;
    }
    if (event) event.preventDefault();

    const targetLab = id !== null ? labs.find((l) => l.id === id) || null : null;
    const targetUrl = targetLab ? getLabPath(targetLab) : '/';

    if (typeof window !== 'undefined' && window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }

    setActiveId(targetLab ? targetLab.id : null);
    setTab('Guide');
    setMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (active === null) {
    return (
      <LandingPage
        theme={theme}
        onToggleTheme={setColorMode}
        done={done}
        nextIncompleteLab={nextIncompleteLab}
        onNavigateLab={navigate}
      />
    );
  }

  const prevLab = active.id > 1 ? labs[active.id - 2] : null;
  const nextLab = active.id < labs.length ? labs[active.id] : null;

  return (
    <div className="app" data-theme={theme}>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="topbar">
        <a className="brand" href="/" onClick={(e) => navigate(null, e)}>
          <span className="brand-mark" aria-hidden="true">
            b.
          </span>
          <span>
            backend<span className="brand-light">web</span>
            <small>PREPARED BY MANAS BORISAGAR</small>
          </span>
        </a>

        <div className="topbar-right">
          <span className="course-label">
            {COURSE_NAME} · {COURSE_CODE} · {UNIVERSITY_SHORT}
          </span>
          <a href="/" className="overview-pill" onClick={(e) => navigate(null, e)}>
            <Compass size={14} />
            <span>Landing</span>
          </a>
          <button
            type="button"
            className="icon-button"
            onClick={setColorMode}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button
            type="button"
            className="icon-button mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close lab menu' : 'Open lab menu'}
            aria-expanded={menuOpen}
            aria-controls="course-sidebar"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <div
        className={`drawer-backdrop ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <div
        className="layout"
        id="top"
        style={{ '--sidebar-width': `${sidebarWidth}px` }}
      >
        <aside id="course-sidebar" className={`sidebar ${menuOpen ? 'open' : ''}`}>
          <div className="side-intro">
            <span className="eyebrow">DARSHAN UNIVERSITY · {COURSE_CODE}</span>
            <p>From JavaScript foundations to tested, database-backed applications.</p>
          </div>

          <a href="/" className="overview-link" onClick={(e) => navigate(null, e)}>
            <Layers size={15} />
            <span>Course Home &amp; One-Shot</span>
            <ChevronRight className="lab-chevron" size={14} />
          </a>

          <label className="search-box">
            <Search size={16} aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a lab, topic, or tool"
              aria-label="Search labs and topics"
            />
            {query ? (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            ) : (
              <kbd>{shortcutHint}</kbd>
            )}
          </label>

          <div className="filter-row" role="group" aria-label="Filter labs by module">
            {groups.map((g) => (
              <button
                type="button"
                key={g}
                className={`filter ${group === g ? 'selected' : ''}`}
                onClick={() => setGroup(g)}
                aria-pressed={group === g}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="lab-list-head">
            <span>LABS</span>
            <span>
              {filtered.length} / {labs.length}
            </span>
          </div>

          <nav className="lab-list" aria-label="Course labs">
            {filtered.map((lab, index) => (
              <a
                key={lab.id}
                href={getLabPath(lab)}
                style={{ animationDelay: `${Math.min(index, 16) * 14}ms` }}
                className={`lab-link ${active.id === lab.id ? 'active' : ''}`}
                onClick={(e) => navigate(lab.id, e)}
                aria-current={active.id === lab.id ? 'page' : undefined}
              >
                <span className="lab-number">{String(lab.id).padStart(2, '0')}</span>
                <span className="lab-link-text">
                  <b>{lab.title}</b>
                  <small>{lab.group}</small>
                </span>
                {done.includes(lab.id) ? (
                  <Check className="done-check" size={15} aria-label="Completed" />
                ) : (
                  <ChevronRight className="lab-chevron" size={15} aria-hidden="true" />
                )}
              </a>
            ))}
            {filtered.length === 0 && <p className="empty">No labs match that search.</p>}
          </nav>

          <div className="sidebar-foot">
            <div className="progress-label">
              <span>Your progress</span>
              <b>
                {done.length} / {labs.length}
              </b>
            </div>
            <div className="progress-track">
              <span style={{ width: `${(done.length / labs.length) * 100}%` }} />
            </div>
            <small>Saved on this device</small>
          </div>

          <div
            className={`sidebar-resizer ${isResizing ? 'active' : ''}`}
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize lab sidebar (double-click to reset)"
            aria-valuemin={MIN_SIDEBAR_WIDTH}
            aria-valuemax={MAX_SIDEBAR_WIDTH}
            aria-valuenow={sidebarWidth}
            tabIndex={0}
            title="Drag to resize sidebar (double-click to reset)"
            onPointerDown={startResizing}
            onKeyDown={handleResizerKeyDown}
            onDoubleClick={resetSidebarWidth}
          >
            <span className="resizer-grip" aria-hidden="true" />
          </div>
        </aside>

        <main className="main" id="main-content">
          <div className="lab-hero-stage" key={`hero-${active.id}`}>
            <div className="breadcrumb">
              <a href="/" onClick={(e) => navigate(null, e)}>
                COURSE HOME
              </a>
              <ChevronRight size={13} aria-hidden="true" />
              <span>{active.group.toUpperCase()}</span>
              <ChevronRight size={13} aria-hidden="true" />
              <b>LAB {String(active.id).padStart(2, '0')}</b>
            </div>

            <section className="hero">
            <div className="hero-copy">
              <div className="hero-meta">
                <span className="pill">LAB {String(active.id).padStart(2, '0')}</span>
                <span>{active.group}</span>
                <span className="meta-dot">·</span>
                <span>{active.level}</span>
              </div>
              <h1>{active.title}</h1>
              <p className="hero-summary">{active.summary}</p>
              <div className="hero-actions">
                <button
                  type="button"
                  className={`complete-button ${done.includes(active.id) ? 'is-done' : ''}`}
                  onClick={toggleDone}
                >
                  {done.includes(active.id) ? (
                    <>
                      <Check size={16} /> Completed
                    </>
                  ) : (
                    <>
                      Mark as complete <ArrowUpRight size={15} />
                    </>
                  )}
                </button>
                <CopyButton
                  value={`https://bewt-ta.pages.dev${getLabPath(active)}`}
                  label="Share link"
                  copiedLabel="Link copied"
                  className="share-pill-btn"
                />
                <span className="exercise-count">{active.exercises.length} practical exercises</span>
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="art-window">
                <div className="art-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="art-code">
                  <span>
                    <i>01</i> <em>{active.art[0]}</em>
                  </span>
                  <span>
                    <i>02</i> <strong>{active.art[1]}</strong>
                  </span>
                  <span>
                    <i>03</i> <em>{active.art[2]}</em>
                  </span>
                  <span>
                    <i>04</i> <strong>{active.art[3]}</strong>
                  </span>
                  <span>
                    <i>05</i> <em>{active.art[4]}</em>
                  </span>
                </div>
              </div>
              <div className="art-caption">
                <span className="art-indicator" /> BUILDING BLOCK {String(active.id).padStart(2, '0')}
              </div>
            </div>
          </section>
          </div>

          <div className="lesson-tabs" role="tablist" aria-label="Lab sections">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'Guide'}
              className={tab === 'Guide' ? 'current' : ''}
              onClick={() => setTab('Guide')}
            >
              <BookOpen size={15} /> Teaching guide
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'Exercises'}
              className={tab === 'Exercises' ? 'current' : ''}
              onClick={() => setTab('Exercises')}
            >
              Lab exercises <span className="tab-count">{active.exercises.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'Solutions'}
              className={tab === 'Solutions' ? 'current' : ''}
              onClick={() => setTab('Solutions')}
            >
              Step-by-step guide
            </button>
          </div>

          {tab === 'Guide' && (
            <div className="content-grid" key={`guide-${active.id}`}>
              <article className="lesson">
                <div className="section-heading">
                  <span className="eyebrow">01 — UNDERSTAND</span>
                  <h2>Get the mental model right</h2>
                </div>
                <p className="body-copy">{active.lesson}</p>

                <div className="concept-box">
                  <span className="concept-icon" aria-hidden="true">
                    ↗
                  </span>
                  <div>
                    <b>Why this matters outside the lab</b>
                    <p>{active.why}</p>
                  </div>
                </div>

                <div className="section-heading objectives-heading">
                  <span className="eyebrow">02 — TAKE AWAY</span>
                  <h2>By the end, you can</h2>
                </div>
                <ul className="outcomes">
                  {active.outcomes.map((x) => (
                    <li key={x}>
                      <span className="bullet-check" aria-hidden="true">
                        <Check size={12} />
                      </span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>

                <CodeCard
                  title="A small working example"
                  footerLabel="EXAMPLE"
                  language={active.language}
                  code={active.code}
                />

                <div className="teacher-note">
                  <b>Ready to build it yourself?</b>
                  <p>
                    {active.teach} Open the step-by-step guide for setup, worked notes, and an
                    exercise-by-exercise walkthrough.
                  </p>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setTab('Solutions')}
                  >
                    Open Lab {String(active.id).padStart(2, '0')} walkthrough{' '}
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>

              <aside className="right-rail">
                <div className="rail-card">
                  <span className="eyebrow">IN THIS LAB</span>
                  <div className="topic-list">
                    {active.topic.split(', ').map((t, i) => (
                      <div key={t}>
                        <span>{String(i + 1).padStart(2, '0')}</span>
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rail-card use-case">
                  <span className="eyebrow">REAL-WORLD CONNECTION</span>
                  <h3>{active.group}</h3>
                  <p>{active.why}</p>
                  <span className="use-tag">{active.topic.split(', ')[0]}</span>
                </div>
                <div className="next-card">
                  <span className="eyebrow">UP NEXT</span>
                  <b>Lab {String(active.id === 30 ? 1 : active.id + 1).padStart(2, '0')}</b>
                  <p>{labs[active.id % labs.length].title}</p>
                  <a
                    href={getLabPath(labs[active.id % labs.length])}
                    onClick={(e) => navigate(active.id === 30 ? 1 : active.id + 1, e)}
                  >
                    Continue <ArrowUpRight size={14} />
                  </a>
                </div>
              </aside>
            </div>
          )}

          {tab === 'Exercises' && (
            <section className="exercise-panel" key={`ex-${active.id}`}>
              <div className="section-heading">
                <span className="eyebrow">PRACTICE · LAB {String(active.id).padStart(2, '0')}</span>
                <h2>Work through the lab</h2>
                <p className="body-copy">
                  Start with the simplest version. Run it, inspect the output, then change one
                  thing at a time.
                </p>
              </div>
              <div className="exercise-list">
                {active.exercises.map((x, i) => (
                  <div className="exercise-item" key={x}>
                    <span className="exercise-no">{String(i + 1).padStart(2, '0')}</span>
                    <p>{x}</p>
                    <span className="exercise-level">
                      {i < Math.ceil(active.exercises.length * 0.45) ? 'CORE' : 'EXTENSION'}
                    </span>
                  </div>
                ))}
              </div>
              <div className="exercise-tip">
                <b>A good lab habit</b>
                <p>
                  Before writing code, state the input, expected output, and one edge case. This
                  makes debugging far less mysterious.
                </p>
              </div>
            </section>
          )}

          {tab === 'Solutions' && (
            <section className="exercise-panel walkthrough-panel" key={`sol-${active.id}`}>
              <div className="section-heading">
                <span className="eyebrow">
                  LAB {String(active.id).padStart(2, '0')} · STUDENT WALKTHROUGH
                </span>
                <h2>Set up, build, run, and check your work</h2>
                <p className="body-copy">
                  Follow the README-based guide below, then open each exercise for a focused
                  solution approach. Try each task before revealing its hint.
                </p>
              </div>
              <div className="walkthrough-steps">
                <span>
                  <b>1</b> Set up
                </span>
                <span>
                  <b>2</b> Build one task
                </span>
                <span>
                  <b>3</b> Run it
                </span>
                <span>
                  <b>4</b> Check edge cases
                </span>
              </div>

              <CodeCard
                title={`Starter example · ${active.title}`}
                footerLabel={active.language.toUpperCase()}
                language={`LAB ${String(active.id).padStart(2, '0')}`}
                code={active.code}
              />

              <div className="readme-card">
                <div className="readme-card-head">
                  <div>
                    <span className="eyebrow">FROM THE LAB README</span>
                    <h3>Setup and practical notes</h3>
                  </div>
                  <span className="readme-badge">
                    Lab {String(active.id).padStart(2, '0')}
                  </span>
                </div>
                <GuideMarkdown source={labGuides[active.id] || ''} />
              </div>

              <div className="solution-hints-head">
                <span className="eyebrow">TRY FIRST, THEN REVEAL</span>
                <h3>Exercise-by-exercise solution approach</h3>
              </div>

              <div className="solution-exercise-list">
                {active.exercises.map((exercise, index) => (
                  <details key={exercise}>
                    <summary>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {exercise}
                    </summary>
                    <p>
                      {solutions[active.id]?.[index] ||
                        'Break the task into a small input, the operation requested, and a visible output. Run the example with one normal value and one boundary case, then compare the result with the lab requirement.'}
                    </p>
                  </details>
                ))}
              </div>

              <div className="teacher-note">
                <b>Work through it like a real lab</b>
                <p>
                  Run each task yourself, compare the result with the expected behavior, and note
                  one edge case. The guide stays available here so students can follow the full
                  sequence without switching folders.
                </p>
              </div>
            </section>
          )}

          <nav className="lab-pager" aria-label="Lab pagination" data-reveal="visible">
            {prevLab ? (
              <a
                href={getLabPath(prevLab)}
                className="pager-card"
                onClick={(e) => navigate(prevLab.id, e)}
              >
                <span className="pager-dir">
                  <ArrowLeft size={14} /> Previous lab
                </span>
                <b>
                  Lab {String(prevLab.id).padStart(2, '0')} — {prevLab.title}
                </b>
              </a>
            ) : (
              <a href="/" className="pager-card" onClick={(e) => navigate(null, e)}>
                <span className="pager-dir">
                  <ArrowLeft size={14} /> Course home
                </span>
                <b>Back to Landing Page</b>
              </a>
            )}

            {nextLab ? (
              <a
                href={getLabPath(nextLab)}
                className="pager-card pager-next"
                onClick={(e) => navigate(nextLab.id, e)}
              >
                <span className="pager-dir">
                  Next lab <ArrowRight size={14} />
                </span>
                <b>
                  Lab {String(nextLab.id).padStart(2, '0')} — {nextLab.title}
                </b>
              </a>
            ) : (
              <a
                href="/"
                className="pager-card pager-next"
                onClick={(e) => navigate(null, e)}
              >
                <span className="pager-dir">
                  Finish course <ArrowRight size={14} />
                </span>
                <b>Back to Landing Page</b>
              </a>
            )}
          </nav>

          <footer className="main-footer">
            <span>
              {COURSE_NAME} · {COURSE_CODE} · {UNIVERSITY_NAME} ({UNIVERSITY_SHORT})
            </span>
            <span className="prepared-by">Prepared by {AUTHOR_NAME}</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
