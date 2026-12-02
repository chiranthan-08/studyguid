import React, { useState } from 'react';
import { Mail, Copy, Check, AlertTriangle } from 'lucide-react';
import { EMAIL_TEMPLATES } from '../data/platformsAndSubjectsData';

const ANATOMY = [
  { part: '1. Subject Line', desc: 'Specific, scannable, and action-oriented (6–9 words). Always include the role/topic and your name.' },
  { part: '2. Greeting', desc: 'Use "Dear [Name]," or "Dear Hiring Team,"—avoid casual "Hey" or "Hi guys".' },
  { part: '3. Main Message', desc: 'Lead with purpose in paragraph 1, state concise evidence/skills in paragraph 2, and end with a clear next step.' },
  { part: '4. Closing', desc: 'Polite sign-offs: "Best regards,", "Sincerely,", or "Warm regards,".' },
  { part: '5. Professional Signature', desc: 'Full Name, Degree/College, Phone Number, and clickable LinkedIn/GitHub links.' },
];

const MISTAKES = [
  'Using unprofessional email addresses (e.g., cooldude99@...) instead of firstname.lastname@gmail.com.',
  'Leaving the Subject Line blank or writing just "Resume" / "Urgent".',
  'Forgetting to attach the PDF resume after writing "Please find attached...".',
  'Sending unedited copy-pasted templates with another company’s name or `[Placeholder]` still visible.',
  'Writing a 400-word wall of text instead of concise, scannable paragraphs.',
];

export default function EmailCommunicationPage() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (tpl) => {
    const fullText = `Subject: ${tpl.subject}\n\n${tpl.body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedId(tpl.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 18 · Workplace Readiness</div>
        <h1 className="chapter-title">Professional Email Communication</h1>
        <p className="chapter-subtitle">
          Clear, respectful email writing opens internship doors, earns mentorship replies, and
          sets you apart from thousands of generic applicants.
        </p>
      </header>

      {/* Importance & Anatomy */}
      <section className="section-block">
        <h2 className="section-heading">
          <Mail size={20} color="#B69B76" />
          <span>Anatomy of a Professional Email &amp; Etiquette</span>
        </h2>
        <div className="card-grid">
          {ANATOMY.map((item) => (
            <div key={item.part} className="handbook-card tinted">
              <h3 className="card-title">{item.part}</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7 Ready-to-Use Templates */}
      <section className="section-block">
        <h2 className="section-heading">7 Ready-to-Use Student Email Templates</h2>
        <div style={{ display: 'grid', gap: '1.15rem' }}>
          {EMAIL_TEMPLATES.map((tpl) => {
            const isCopied = copiedId === tpl.id;
            return (
              <div key={tpl.id} className="handbook-card">
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', marginBottom: '0.65rem' }}>
                  <h3 className="card-title" style={{ marginBottom: 0 }}>{tpl.title}</h3>
                  <button
                    type="button"
                    className={`btn btn-sm ${isCopied ? 'btn-accent' : 'btn-primary'}`}
                    onClick={() => handleCopy(tpl)}
                  >
                    {isCopied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{isCopied ? 'Copied!' : 'Copy Template'}</span>
                  </button>
                </div>

                <div className="callout-box" style={{ padding: '0.6rem 0.9rem', margin: '0 0 0.75rem' }}>
                  <strong>Subject:</strong> <code className="inline-code">{tpl.subject}</code>
                </div>

                <pre
                  style={{
                    whiteSpace: 'pre-wrap',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.88rem',
                    lineHeight: 1.6,
                    backgroundColor: 'var(--bg-paper-tint)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '1rem 1.15rem',
                    margin: 0,
                  }}
                >
                  {tpl.body}
                </pre>
              </div>
            );
          })}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="section-block">
        <h2 className="section-heading">
          <AlertTriangle size={20} color="#9E6235" />
          <span>Common Email Mistakes to Avoid</span>
        </h2>
        <div className="callout-box" style={{ borderLeftColor: '#9E6235' }}>
          <ul className="handbook-list" style={{ marginBottom: 0 }}>
            {MISTAKES.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
