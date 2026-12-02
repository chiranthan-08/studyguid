import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PAGES } from '../data/pagesConfig';
import { useHandbook } from '../context/HandbookContext';
import { SectionIcon } from './BrandIcons';

const EXTRA_SEARCH_ENTRIES = [
  { title: 'Tell me about yourself & HR Questions', path: '/interview-preparation', section: 'Interview Preparation', snippet: '10 HR interview questions with sample answers and framing tips.' },
  { title: 'Java Interview Questions (JVM, JRE, JDK, OOP, Java 8)', path: '/interview-preparation', section: 'Interview Preparation', snippet: 'Platform independence, collections, multithreading, overloading vs overriding.' },
  { title: 'Python Interview Questions & Data Structures', path: '/interview-preparation', section: 'Interview Preparation', snippet: 'Lists, tuples, sets, dicts, OOP, file handling, and coding exercises.' },
  { title: 'Coding Problems (Palindrome, Fibonacci, Armstrong, Sorting)', path: '/interview-preparation', section: 'Interview Preparation', snippet: '11 beginner-to-advanced coding questions with solutions.' },
  { title: 'SQL & DBMS (Joins, Keys, Normalization, Queries)', path: '/interview-preparation', section: 'Interview Preparation', snippet: 'CRUD operations, 1NF/2NF/3NF/BCNF, and practical SQL queries.' },
  { title: 'ChatGPT, Google Gemini, Claude, Perplexity, Notion AI, NotebookLM', path: '/ai-tools', section: 'Best AI Tools for Students', snippet: 'Verified free/paid tiers, features, and official links.' },
  { title: 'Grammarly, Jasper, Canva Magic Studio, Adobe Firefly, CapCut, Luma', path: '/ai-tools', section: 'Best AI Tools for Students', snippet: 'Writing, image generation, and video editing AI tools.' },
  { title: 'Google Antigravity, OpenCode, Cursor, GitHub Copilot', path: '/coding-tools', section: 'Coding & Software Development', snippet: 'AI-powered IDEs, agentic coding tools, and comparison table.' },
  { title: 'Git Commands & Workflow Diagram', path: '/git-github', section: 'Git & GitHub', snippet: 'init, add, commit, push, pull, clone, branch, merge, fork, Actions.' },
  { title: 'AWS, Microsoft Azure, IBM, Google Cloud, Oracle, Infosys Springboard', path: '/certifications', section: 'Certifications', snippet: 'Foundational & associate certifications with official registration links.' },
  { title: 'VTU Subjects: OS, CN, DBMS, DSA, Python, Java, AI, ML', path: '/vtu-subjects', section: 'Important VTU Subjects', snippet: 'Core engineering syllabus concepts, applications, and interview focus.' },
  { title: 'SGPA & CGPA Formula and Calculator', path: '/cgpa-sgpa', section: 'CGPA & SGPA', snippet: 'Calculate semester & cumulative GPA and understand placement cutoffs.' },
  { title: 'Email Templates (Job Application, Internship, Follow-Up, Thank You)', path: '/email-communication', section: 'Professional Email Communication', snippet: '7 ready-to-copy professional student email templates.' },
  { title: 'Build in a Minute!! Domains & Registration', path: '/build-in-a-minute', section: 'Build in a Minute!!', snippet: 'AI/ML, Education, Civic Safety, AR/VR challenges and prize tiers.' },
];

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useHandbook();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return PAGES.slice(0, 8).map((p) => ({
        title: p.title,
        path: p.path,
        section: `Page ${String(p.num).padStart(2, '0')} · ${p.category}`,
        snippet: p.description,
        icon: p.icon,
      }));
    }

    const pageMatches = PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.sectionTitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q))
    ).map((p) => ({
      title: p.title,
      path: p.path,
      section: `Page ${String(p.num).padStart(2, '0')} · ${p.category}`,
      snippet: p.description,
      icon: p.icon,
    }));

    const topicMatches = EXTRA_SEARCH_ENTRIES.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.snippet.toLowerCase().includes(q) ||
        e.section.toLowerCase().includes(q)
    ).map((e) => ({
      ...e,
      icon: 'BookOpen',
    }));

    return [...topicMatches, ...pageMatches].slice(0, 12);
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search handbook"
      onClick={() => setSearchOpen(false)}
    >
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Search size={18} color="#665C53" />
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search Java, Python, AI tools, certifications, SQL, Git, VTU..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setSearchOpen(false);
              if (e.key === 'Enter' && results.length > 0) {
                navigate(results[0].path);
                setSearchOpen(false);
              }
            }}
          />
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            <X size={15} />
          </button>
        </div>

        <div className="search-results">
          {results.length === 0 ? (
            <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              No matching topics found for &ldquo;{query}&rdquo;. Try searching for &ldquo;Java&rdquo;, &ldquo;AI&rdquo;, &ldquo;AWS&rdquo;, or &ldquo;Resume&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={`${item.path}-${idx}`}
                type="button"
                className="search-result-item"
                onClick={() => {
                  navigate(item.path);
                  setSearchOpen(false);
                }}
              >
                <div className="card-icon-badge" style={{ width: 34, height: 34, marginBottom: 0 }}>
                  <SectionIcon name={item.icon} size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: 'var(--color-dark-brown)', fontSize: '0.92rem' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--color-accent)', fontWeight: 600 }}>
                    {item.section}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '0.15rem' }}>
                    {item.snippet}
                  </div>
                </div>
                <ArrowRight size={15} color="#B69B76" style={{ alignSelf: 'center' }} />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
