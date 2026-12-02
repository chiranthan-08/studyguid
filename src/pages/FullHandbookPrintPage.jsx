import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft } from 'lucide-react';
import HomePage from './HomePage';
import InterviewPrepPage from './InterviewPrepPage';
import AIToolsPage from './AIToolsPage';
import CodingToolsPage from './CodingToolsPage';
import GitGithubPage from './GitGithubPage';
import LinkedInNetworkingPage from './LinkedInNetworkingPage';
import ResumePrepPage from './ResumePrepPage';
import CertificationsPage from './CertificationsPage';
import EventsPage from './EventsPage';
import HackathonsPage from './HackathonsPage';
import PaperPublicationsPage from './PaperPublicationsPage';
import StartupEntrepreneurshipPage from './StartupEntrepreneurshipPage';
import ProjectsPage from './ProjectsPage';
import CodingPracticePage from './CodingPracticePage';
import VTUSubjectsPage from './VTUSubjectsPage';
import CgpaSgpaPage from './CgpaSgpaPage';
import TodoCalendarPage from './TodoCalendarPage';
import EmailCommunicationPage from './EmailCommunicationPage';
import BuildInAMinutePage from './BuildInAMinutePage';

const CHAPTERS = [
  HomePage,
  InterviewPrepPage,
  AIToolsPage,
  CodingToolsPage,
  GitGithubPage,
  LinkedInNetworkingPage,
  ResumePrepPage,
  CertificationsPage,
  EventsPage,
  HackathonsPage,
  PaperPublicationsPage,
  StartupEntrepreneurshipPage,
  ProjectsPage,
  CodingPracticePage,
  VTUSubjectsPage,
  CgpaSgpaPage,
  TodoCalendarPage,
  EmailCommunicationPage,
  BuildInAMinutePage,
];

export default function FullHandbookPrintPage() {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: 'var(--bg-beige)', minHeight: '100vh', padding: '1.5rem 1rem 3rem' }}>
      <div
        className="no-print"
        style={{
          maxWidth: 1000,
          margin: '0 auto 1.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          backgroundColor: 'var(--bg-white)',
          padding: '0.9rem 1.25rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div>
          <strong style={{ color: 'var(--color-dark-brown)' }}>Complete Handbook PDF Export</strong>
          <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
            All 19 chapters compiled sequentially. Choose &ldquo;Save as PDF&rdquo; in the print dialog.
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="button" className="btn btn-sm" onClick={() => navigate('/')}>
            <ArrowLeft size={14} />
            <span>Back to Handbook</span>
          </button>
          <button type="button" className="btn btn-sm btn-primary" onClick={() => window.print()}>
            <Printer size={14} />
            <span>Print / Save Complete PDF</span>
          </button>
        </div>
      </div>

      <div className="pdf-page-container" style={{ margin: '0 auto' }}>
        <div className="pdf-sheet">
          <div className="pdf-sheet-body">
            {CHAPTERS.map((ChapterComponent, idx) => (
              <div key={idx} className={idx > 0 ? 'print-chapter-break' : ''} style={{ marginBottom: '3rem' }}>
                <div className="page-number-badge" style={{ marginBottom: '1rem', display: 'inline-block' }}>
                  Page {String(idx + 1).padStart(2, '0')} of {String(CHAPTERS.length).padStart(2, '0')}
                </div>
                <ChapterComponent />
                {idx < CHAPTERS.length - 1 && (
                  <hr style={{ border: 'none', borderTop: '2px solid var(--bg-light-beige)', margin: '2.5rem 0 0' }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
