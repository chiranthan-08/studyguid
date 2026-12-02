import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Layers, Sparkles } from 'lucide-react';
import { PAGES } from '../data/pagesConfig';
import { useHandbook } from '../context/HandbookContext';
import { SectionIcon } from '../components/BrandIcons';

export default function HomePage() {
  const { completedPages, validCompletedCount, totalPages } = useHandbook();
  const sectionCards = PAGES.filter((p) => p.id !== 'home');

  return (
    <div>
      {/* Cover Hero */}
      <section className="cover-hero">
        <span className="cover-badge">Interactive Engineering Student Edition</span>
        <h1 className="cover-title">STUDENT CAREER &amp; TECHNOLOGY HANDBOOK</h1>
        <p className="cover-motto">&ldquo;Learn. Build. Innovate. Connect. Grow.&rdquo;</p>
        <p style={{ maxWidth: '68ch', margin: '0 auto 1.5rem', color: 'var(--color-text)' }}>
          This handbook is designed to help engineering students explore modern technologies, prepare
          for placements, improve technical knowledge, participate in competitions, and develop
          industry-ready skills.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
          <Link to="/interview-preparation" className="btn btn-primary">
            <BookOpenCheck size={16} />
            <span>Start Reading Chapter 02</span>
            <ArrowRight size={15} />
          </Link>
          <a href="#table-of-contents" className="btn">
            <Layers size={16} />
            <span>Browse Table of Contents</span>
          </a>
        </div>
      </section>

      {/* Welcome & How to Use This Handbook */}
      <section className="section-block">
        <h2 className="section-heading">
          <Sparkles size={20} color="#B69B76" />
          <span>Welcome to Your Digital Engineering Guide</span>
        </h2>
        <div className="callout-box highlight">
          <p style={{ marginBottom: '0.6rem' }}>
            <strong>How to read this handbook:</strong> Think of this website as an interactive,
            living digital PDF. Every topic lives on its own dedicated page with consistent{' '}
            <strong>Home</strong>, <strong>Back</strong>, <strong>Previous</strong>, and{' '}
            <strong>Next</strong> controls at the top and bottom, plus a live reading progress
            tracker ({validCompletedCount} of {totalPages} sections viewed).
          </p>
          <p style={{ marginBottom: 0 }}>
            Use <strong>Ctrl + K</strong> (or the Search button) to jump directly to Java interview
            questions, AI tools, Git commands, VTU subjects, or email templates, bookmark chapters
            to revisit later, and export any page or the entire handbook as a clean PDF.
          </p>
        </div>
      </section>

      {/* Table of Contents Overview */}
      <section id="table-of-contents" className="section-block">
        <h2 className="section-heading">Table of Contents &amp; Major Sections</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
          Select any chapter card below to open its dedicated handbook page.
        </p>

        <div className="card-grid">
          {sectionCards.map((page) => {
            const isDone = completedPages.includes(page.id);
            return (
              <div key={page.id} className="handbook-card clickable">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div className="card-icon-badge" style={{ marginBottom: 0 }}>
                    <SectionIcon name={page.icon} size={20} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span className="tag">Page {String(page.num).padStart(2, '0')}</span>
                    {isDone && <span className="tag accent">Viewed</span>}
                  </div>
                </div>

                <h3 className="card-title">{page.title}</h3>
                <p className="card-text">{page.description}</p>

                <div className="card-actions">
                  <Link to={page.path} className="btn btn-sm btn-primary" style={{ width: '100%' }}>
                    <span>Explore Section</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
