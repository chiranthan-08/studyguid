import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, FileText, Mail, Phone, MapPin } from 'lucide-react';
import { PAGES } from '../data/pagesConfig';
import { PROFILE_LINKS } from '../data/profileLinks';
import { BrandLogo } from './BrandIcons';

export default function HandbookFooter() {
  return (
    <footer className="handbook-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="sidebar-brand-tag" style={{ marginBottom: '0.3rem' }}>
              Digital Edition
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.15rem',
                marginBottom: '0.4rem',
              }}
            >
              STUDENT CAREER &amp; TECHNOLOGY HANDBOOK
            </h3>
            <p
              style={{
                fontStyle: 'italic',
                fontFamily: 'var(--font-serif)',
                color: 'var(--color-accent)',
                fontWeight: 600,
                marginBottom: '0.85rem',
              }}
            >
              &ldquo;Learn. Build. Innovate. Connect. Grow.&rdquo;
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <a
                href={PROFILE_LINKS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
                title={`GitHub: ${PROFILE_LINKS.githubHandle}`}
              >
                <BrandLogo brand="github" size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
                title="LinkedIn Profile"
              >
                <BrandLogo brand="linkedin" size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE_LINKS.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-primary"
                title="MY RESUME – VIEW RESUME"
              >
                <FileText size={14} />
                <span>MY RESUME</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '0.65rem' }}>
              All Handbook Sections
            </h4>
            <div className="footer-links-cols">
              {PAGES.map((p) => (
                <Link key={p.id} to={p.path} className="footer-link">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-accent)' }}>
                    {String(p.num).padStart(2, '0')}
                  </span>
                  <span>{p.title}</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '0.65rem' }}>
              Contact &amp; Author Info
            </h4>
            <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', display: 'grid', gap: '0.45rem' }}>
              <div style={{ fontWeight: 600, color: 'var(--color-dark-brown)' }}>
                {PROFILE_LINKS.ownerName}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Mail size={14} />
                <a href={`mailto:${PROFILE_LINKS.email}`} className="footer-link">
                  {PROFILE_LINKS.email}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Phone size={14} />
                <span>{PROFILE_LINKS.phone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                <MapPin size={14} style={{ marginTop: '3px', flexShrink: 0 }} />
                <span>{PROFILE_LINKS.college}</span>
              </div>
              <div style={{ fontSize: '0.76rem', fontStyle: 'italic', marginTop: '0.25rem' }}>
                Contact placeholder: Institutional / personal contact details can be updated in profile settings.
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} Student Career &amp; Technology Handbook. Crafted for Engineering Students.
          </span>
          <span>Learn. Build. Innovate. Connect. Grow.</span>
        </div>
      </div>
    </footer>
  );
}
