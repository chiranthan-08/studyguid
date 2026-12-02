import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Bookmark,
  CheckCircle2,
  Circle,
  Printer,
  BookOpen,
  Menu,
  X,
  FileDown,
} from 'lucide-react';
import { PAGES, getPageByPath } from '../data/pagesConfig';
import { useHandbook } from '../context/HandbookContext';
import PageNavStrip from './PageNavStrip';
import HandbookFooter from './HandbookFooter';
import SearchModal from './SearchModal';

export default function HandbookLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPage = getPageByPath(location.pathname);

  const {
    completedPages,
    bookmarkedPages,
    validCompletedCount,
    totalPages,
    setSearchOpen,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    markVisited,
    toggleCompleted,
    toggleBookmark,
  } = useHandbook();

  const [tocFilter, setTocFilter] = useState('all'); // 'all' | 'bookmarks'

  // Update SEO document title, scroll top, and mark visited
  useEffect(() => {
    document.title =
      currentPage.id === 'home'
        ? 'Student Career & Technology Handbook | Learn. Build. Innovate. Connect. Grow.'
        : `${currentPage.sectionTitle} — Student Career & Technology Handbook`;
    markVisited(currentPage.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileSidebarOpen(false);
  }, [currentPage.id, currentPage.sectionTitle, markVisited, setMobileSidebarOpen]);

  const progressPct = Math.round((validCompletedCount / totalPages) * 100);
  const isBookmarked = bookmarkedPages.includes(currentPage.id);
  const isCompleted = completedPages.includes(currentPage.id);

  const visibleTocPages =
    tocFilter === 'bookmarks'
      ? PAGES.filter((p) => bookmarkedPages.includes(p.id))
      : PAGES;

  return (
    <div className="handbook-shell">
      {/* Mobile Sidebar Backdrop */}
      <div
        className={`sidebar-backdrop ${mobileSidebarOpen ? 'open' : ''}`}
        onClick={() => setMobileSidebarOpen(false)}
      />

      {/* Collapsible Sidebar / Table of Contents */}
      <aside
        className={`handbook-sidebar ${mobileSidebarOpen ? 'open' : ''}`}
        aria-label="Handbook Table of Contents"
      >
        <div className="sidebar-brand">
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
            <div>
              <div className="sidebar-brand-tag">Interactive Digital PDF</div>
              <h2 className="sidebar-brand-title">STUDENT CAREER &amp; TECH HANDBOOK</h2>
            </div>
            <button
              type="button"
              className="btn btn-sm mobile-only-close"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close sidebar"
              style={{
                display: mobileSidebarOpen ? 'inline-flex' : 'none',
                padding: '0.25rem 0.45rem',
              }}
            >
              <X size={16} />
            </button>
          </div>
          <p className="sidebar-brand-subtitle">Learn. Build. Innovate. Connect. Grow.</p>
        </div>

        {/* Reading Progress Tracker */}
        <div className="sidebar-progress-box">
          <div className="progress-header">
            <span>Reading Progress</span>
            <span>
              {validCompletedCount} / {totalPages} ({progressPct}%)
            </span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        {/* Search & Bookmark Filter */}
        <div className="sidebar-controls">
          <button
            type="button"
            className="sidebar-search-btn"
            onClick={() => setSearchOpen(true)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Search size={14} />
              <span>Search handbook...</span>
            </span>
            <span className="kbd-shortcut">Ctrl K</span>
          </button>

          <div className="sidebar-filter-tabs">
            <button
              type="button"
              className={`filter-tab-btn ${tocFilter === 'all' ? 'active' : ''}`}
              onClick={() => setTocFilter('all')}
            >
              <BookOpen size={13} />
              <span>All ({PAGES.length})</span>
            </button>
            <button
              type="button"
              className={`filter-tab-btn ${tocFilter === 'bookmarks' ? 'active' : ''}`}
              onClick={() => setTocFilter('bookmarks')}
            >
              <Bookmark size={13} />
              <span>Saved ({bookmarkedPages.length})</span>
            </button>
          </div>
        </div>

        {/* Chapter TOC */}
        <nav className="sidebar-toc">
          {visibleTocPages.length === 0 ? (
            <div style={{ padding: '1.25rem 0.75rem', fontSize: '0.82rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
              No bookmarked chapters yet. Click &ldquo;Bookmark&rdquo; on any page to save it here.
            </div>
          ) : (
            visibleTocPages.map((page) => {
              const active = page.id === currentPage.id;
              const done = completedPages.includes(page.id);
              const saved = bookmarkedPages.includes(page.id);
              return (
                <Link
                  key={page.id}
                  to={page.path}
                  className={`toc-item ${active ? 'active' : ''}`}
                >
                  <span className="toc-num">{String(page.num).padStart(2, '0')}</span>
                  <span className="toc-label">{page.title}</span>
                  <span className="toc-status-icons">
                    {saved && (
                      <Bookmark
                        size={12}
                        fill={active ? '#EAE0D0' : '#B69B76'}
                        color={active ? '#EAE0D0' : '#B69B76'}
                      />
                    )}
                    {done ? (
                      <CheckCircle2
                        size={13}
                        color={active ? '#EAE0D0' : '#6A8E5B'}
                      />
                    ) : (
                      <Circle size={12} opacity={0.35} />
                    )}
                  </span>
                </Link>
              );
            })
          )}
        </nav>

        {/* PDF Download Options */}
        <div className="sidebar-pdf-actions">
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => window.print()}
          >
            <Printer size={14} />
            <span>Save Current Page as PDF</span>
          </button>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => navigate('/print-handbook')}
          >
            <FileDown size={14} />
            <span>Complete Handbook PDF</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="handbook-main">
        {/* Mobile Header */}
        <header className="mobile-topbar">
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open table of contents"
          >
            <Menu size={16} />
            <span>Contents</span>
          </button>
          <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-dark-brown)' }}>
            Page {String(currentPage.num).padStart(2, '0')} / {PAGES.length}
          </div>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setSearchOpen(true)}
            aria-label="Search handbook"
          >
            <Search size={16} />
          </button>
        </header>

        {/* Quick Toolbar above PDF Page */}
        <div className="handbook-toolbar">
          <div className="toolbar-group">
            <span className="tag">{currentPage.category}</span>
            <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
              {validCompletedCount} of {totalPages} sections viewed
            </span>
          </div>

          <div className="toolbar-group">
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={14} />
              <span>Search</span>
            </button>

            <button
              type="button"
              className={`btn btn-sm ${isBookmarked ? 'btn-accent' : ''}`}
              onClick={() => toggleBookmark(currentPage.id)}
              title="Bookmark this section"
            >
              <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>

            <button
              type="button"
              className={`btn btn-sm ${isCompleted ? 'btn-primary' : ''}`}
              onClick={() => toggleCompleted(currentPage.id)}
              title="Toggle section completion"
            >
              <CheckCircle2 size={14} />
              <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
            </button>

            <button
              type="button"
              className="btn btn-sm"
              onClick={() => window.print()}
              title="Download or print this section as PDF"
            >
              <Printer size={14} />
              <span>PDF</span>
            </button>
          </div>
        </div>

        {/* Main PDF Page Sheet */}
        <main className="pdf-page-container">
          <article className="pdf-sheet" key={currentPage.id}>
            <PageNavStrip currentPage={currentPage} position="top" />
            <div className="pdf-sheet-body">{children}</div>
            <PageNavStrip currentPage={currentPage} position="bottom" />
          </article>
        </main>

        <HandbookFooter />
      </div>

      <SearchModal />
    </div>
  );
}
