import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, Sun, Moon, ArrowUpRight, Check, BookOpen, Menu, X, ChevronRight, Copy } from 'lucide-react';
import { labs } from './labs.js';
import { solutions } from './solutions.js';
import './style.css';

function App() {
  const [activeId, setActiveId] = useState(1);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All labs');
  const [tab, setTab] = useState('Guide');
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('bewt-theme') || 'light');
  const [done, setDone] = useState(() => JSON.parse(localStorage.getItem('bewt-done') || '[]'));
  const searchRef = useRef(null);
  const active = labs.find((lab) => lab.id === activeId) || labs[0];
  const groups = ['All labs', ...new Set(labs.map((lab) => lab.group))];
  const filtered = useMemo(() => labs.filter((lab) => (group === 'All labs' || lab.group === group) && `${lab.title} ${lab.summary} ${lab.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase())), [group, query]);
  useEffect(() => {
    const onShortcut = (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); searchRef.current?.focus(); } };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);
  const setColorMode = () => { const next = theme === 'light' ? 'dark' : 'light'; setTheme(next); localStorage.setItem('bewt-theme', next); };
  const toggleDone = () => { const next = done.includes(activeId) ? done.filter((id) => id !== activeId) : [...done, activeId]; setDone(next); localStorage.setItem('bewt-done', JSON.stringify(next)); };
  const choose = (id) => { setActiveId(id); setTab('Guide'); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const copy = async (value) => { await navigator.clipboard.writeText(value); };

  return <div className="app" data-theme={theme}>
    <header className="topbar">
      <a className="brand" href="#top" onClick={() => choose(1)}><span className="brand-mark">b.</span><span>backend<span className="brand-light">web</span><small>BACKEND WEB TECHNOLOGY · 2501CS402</small></span></a>
      <div className="topbar-right"><span className="course-label">Backend Web Technology · 2501CS402</span><button className="icon-button" onClick={setColorMode} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>{theme === 'light' ? <Moon size={17}/> : <Sun size={17}/>}</button><button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle lab menu">{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button></div>
    </header>
    <div className="layout" id="top">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="side-intro"><span className="eyebrow">THE COURSE</span><p>From JavaScript foundations to tested, database-backed applications.</p></div>
        <label className="search-box"><Search size={16}/><input ref={searchRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a lab or topic" /><kbd>⌘ K</kbd></label>
        <div className="filter-row">{groups.map((g) => <button key={g} className={`filter ${group === g ? 'selected' : ''}`} onClick={() => setGroup(g)}>{g}</button>)}</div>
        <div className="lab-list-head"><span>LABS</span><span>{filtered.length} / 30</span></div>
        <nav className="lab-list" aria-label="Course labs">{filtered.map((lab, index) => <button key={lab.id} style={{ animationDelay: `${Math.min(index, 16) * 14}ms` }} className={`lab-link ${activeId === lab.id ? 'active' : ''}`} onClick={() => choose(lab.id)}><span className="lab-number">{String(lab.id).padStart(2,'0')}</span><span className="lab-link-text"><b>{lab.title}</b><small>{lab.group}</small></span>{done.includes(lab.id) ? <Check className="done-check" size={15}/> : <ChevronRight className="lab-chevron" size={15}/>}</button>)}{filtered.length === 0 && <p className="empty">No labs match that search.</p>}</nav>
        <div className="sidebar-foot"><div className="progress-label"><span>Your progress</span><b>{done.length} / 30</b></div><div className="progress-track"><span style={{width:`${done.length / 30 * 100}%`}}/></div><small>Saved on this device</small></div>
      </aside>
      <main className="main">
        <div className="breadcrumb"><span>COURSE</span><ChevronRight size={13}/><span>{active.group.toUpperCase()}</span><ChevronRight size={13}/><b>LAB {String(active.id).padStart(2,'0')}</b></div>
        <section className="hero"><div className="hero-copy"><div className="hero-meta"><span className="pill">LAB {String(active.id).padStart(2,'0')}</span><span>{active.group}</span><span className="meta-dot">·</span><span>{active.level}</span></div><h1>{active.title}</h1><p className="hero-summary">{active.summary}</p><div className="hero-actions"><button className={`complete-button ${done.includes(active.id) ? 'is-done' : ''}`} onClick={toggleDone}>{done.includes(active.id) ? <><Check size={16}/> Completed</> : <>Mark as complete <ArrowUpRight size={15}/></>}</button><span className="exercise-count">{active.exercises.length} practical exercises</span></div></div><div className="hero-art" aria-hidden="true"><div className="art-window"><div className="art-dots"><i/><i/><i/></div><div className="art-code"><span><i>01</i> <em>{active.art[0]}</em></span><span><i>02</i> <strong>{active.art[1]}</strong></span><span><i>03</i> <em>{active.art[2]}</em></span><span><i>04</i> <strong>{active.art[3]}</strong></span><span><i>05</i> <em>{active.art[4]}</em></span></div></div><div className="art-caption"><span className="art-indicator"/> BUILDING BLOCK {String(active.id).padStart(2,'0')}</div></div></section>
        <div className="lesson-tabs" role="tablist"><button className={tab === 'Guide' ? 'current' : ''} onClick={() => setTab('Guide')}><BookOpen size={15}/> Teaching guide</button><button className={tab === 'Exercises' ? 'current' : ''} onClick={() => setTab('Exercises')}>Lab exercises <span className="tab-count">{active.exercises.length}</span></button><button className={tab === 'Solutions' ? 'current' : ''} onClick={() => setTab('Solutions')}>Hints &amp; demo</button></div>
        {tab === 'Guide' && <div className="content-grid"><article className="lesson"><div className="section-heading"><span className="eyebrow">01 — UNDERSTAND</span><h2>Get the mental model right</h2></div><p className="body-copy">{active.lesson}</p><div className="concept-box"><span className="concept-icon">↗</span><div><b>Why this matters outside the lab</b><p>{active.why}</p></div></div><div className="section-heading objectives-heading"><span className="eyebrow">02 — TAKE AWAY</span><h2>By the end, you can</h2></div><ul className="outcomes">{active.outcomes.map((x) => <li key={x}><span className="bullet-check"><Check size={12}/></span>{x}</li>)}</ul><div className="code-card"><div className="code-head"><span><span className="code-dot"/> A small working example</span><button onClick={() => copy(active.code)}><Copy size={14}/> Copy</button></div><pre><code>{active.code}</code></pre><div className="code-foot"><span>EXAMPLE</span><span>{active.language}</span></div></div><div className="teacher-note"><b>Teach it this way</b><p>{active.teach}</p></div></article><aside className="right-rail"><div className="rail-card"><span className="eyebrow">IN THIS LAB</span><div className="topic-list">{active.topic.split(', ').map((t, i) => <div key={t}><span>{String(i+1).padStart(2,'0')}</span>{t}</div>)}</div></div><div className="rail-card use-case"><span className="eyebrow">REAL-WORLD CONNECTION</span><h3>{active.group}</h3><p>{active.why}</p><span className="use-tag">{active.topic.split(', ')[0]}</span></div><div className="next-card"><span className="eyebrow">UP NEXT</span><b>Lab {String(active.id === 30 ? 1 : active.id+1).padStart(2,'0')}</b><p>{labs[active.id % labs.length].title}</p><button onClick={() => choose(active.id === 30 ? 1 : active.id+1)}>Continue <ArrowUpRight size={14}/></button></div></aside></div>}
        {tab === 'Exercises' && <section className="exercise-panel"><div className="section-heading"><span className="eyebrow">PRACTICE · LAB {String(active.id).padStart(2,'0')}</span><h2>Work through the lab</h2><p className="body-copy">Start with the simplest version. Run it, inspect the output, then change one thing at a time.</p></div><div className="exercise-list">{active.exercises.map((x,i)=><div className="exercise-item" key={x}><span className="exercise-no">{String(i+1).padStart(2,'0')}</span><p>{x}</p><span className="exercise-level">{i < Math.ceil(active.exercises.length*.45) ? 'CORE' : 'EXTENSION'}</span></div>)}</div><div className="exercise-tip"><b>A good lab habit</b><p>Before writing code, state the input, expected output, and one edge case. This makes debugging far less mysterious.</p></div></section>}
        {tab === 'Solutions' && <section className="exercise-panel"><div className="section-heading"><span className="eyebrow">DEMO + EXERCISE HINTS</span><h2>A small demo, then a hint for each exercise</h2><p className="body-copy">The companion folder <code>bewt-solutions/Lab-{String(active.id).padStart(2,'0')}</code> contains worked notes and code examples for this lab.</p></div><div className="solution-callout"><span>01</span><div><b>Start with the core idea</b><p>{active.lesson}</p></div></div><div className="code-card"><div className="code-head"><span><span className="code-dot"/> {active.title}</span><button onClick={() => copy(active.code)}><Copy size={14}/> Copy</button></div><pre><code>{active.code}</code></pre><div className="code-foot"><span>{active.language.toUpperCase()}</span><span>LAB {String(active.id).padStart(2,'0')}</span></div></div><div className="solution-exercise-list">{active.exercises.map((exercise, index) => <details key={exercise}><summary><span>{String(index + 1).padStart(2, '0')}</span>{exercise}</summary><p>{solutions[active.id][index]}</p></details>)}</div><div className="teacher-note"><b>Need the complete worked notes?</b><p>Open this lab’s guide in the separate bewt-solutions folder. The website keeps the code to short demos and uses hints to help you solve each practical.</p></div></section>}
        <footer className="main-footer"><span>Backend Web Technology · 2501CS402</span><span className="prepared-by">Prepared by Manas Borisagar</span></footer>
      </main>
    </div>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);
