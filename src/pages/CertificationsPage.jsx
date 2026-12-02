import React from 'react';
import { Award, ExternalLink, CheckCircle2 } from 'lucide-react';
import { CERTIFICATION_PROVIDERS } from '../data/platformsAndSubjectsData';
import { BrandLogo } from '../components/BrandIcons';

export default function CertificationsPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 08 · Verified Credentials</div>
        <h1 className="chapter-title">Industry Certifications</h1>
        <p className="chapter-subtitle">
          How to select respected cloud and software certifications, understand how recruiters
          evaluate them, and register through verified official portals.
        </p>
      </header>

      {/* Why Certifications Matter */}
      <section className="section-block">
        <h2 className="section-heading">
          <Award size={20} color="#B69B76" />
          <span>Why Certifications Matter &amp; How Recruiters Evaluate Them</span>
        </h2>

        <div className="card-grid-2">
          <div className="handbook-card tinted">
            <h3 className="card-title">How Certifications Improve Knowledge</h3>
            <p className="card-text" style={{ marginBottom: 0 }}>
              Structured certification tracks force you to learn real-world security, architecture,
              cost management, and cloud services systematically—filling practical gaps between
              university theory and production engineering.
            </p>
          </div>
          <div className="handbook-card tinted">
            <h3 className="card-title">How Recruiters Evaluate Them</h3>
            <p className="card-text" style={{ marginBottom: 0 }}>
              Recruiters value recognized vendor exams (like AWS, Azure, Google Cloud, Oracle) and
              hands-on lab assessments far more than passive video-completion certificates. Always
              pair a certification with a real project using those skills.
            </p>
          </div>
          <div className="handbook-card">
            <h3 className="card-title">Free vs. Paid Certifications</h3>
            <p className="card-text" style={{ marginBottom: 0 }}>
              Free platforms like <strong>IBM SkillsBuild</strong>, <strong>Infosys Springboard</strong>,
              and <strong>Oracle Foundations</strong> tracks offer legitimate learning at zero cost.
              Paid proctored exams (AWS, Azure, GCP) carry higher industry weight—and students can
              often get 50% academic discounts or institutional vouchers.
            </p>
          </div>
          <div className="handbook-card">
            <h3 className="card-title">Importance of Practical Assessments</h3>
            <p className="card-text" style={{ marginBottom: 0 }}>
              Lab-based challenges (like AWS Cloud Quest or Qwiklabs) prove you can actually
              configure servers, IAM roles, and databases—not just memorize multiple-choice answers.
            </p>
          </div>
        </div>
      </section>

      {/* Providers */}
      <section className="section-block">
        <h2 className="section-heading">Top Official Certification Providers</h2>
        <div className="card-grid-2">
          {CERTIFICATION_PROVIDERS.map((prov) => (
            <div key={prov.name} className="handbook-card clickable">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.75rem' }}>
                <a
                  href={prov.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-icon-badge"
                  style={{ marginBottom: 0 }}
                  title={`Visit ${prov.name}`}
                >
                  <BrandLogo brand={prov.brand} size={22} />
                </a>
                <h3 className="card-title" style={{ marginBottom: 0 }}>{prov.name}</h3>
              </div>

              <p className="card-text">{prov.intro}</p>

              <div style={{ marginBottom: '0.75rem' }}>
                <strong style={{ fontSize: '0.86rem', color: 'var(--color-dark-brown)' }}>
                  Popular Current Certifications:
                </strong>
                <ul className="handbook-list" style={{ fontSize: '0.86rem', marginBottom: 0 }}>
                  {prov.certifications.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.75rem' }}>
                {prov.skills.map((s) => (
                  <span key={s} className="tag">
                    <CheckCircle2 size={11} />
                    <span>{s}</span>
                  </span>
                ))}
              </div>

              <p className="card-text" style={{ fontSize: '0.86rem' }}>
                <strong>Career Relevance:</strong> {prov.relevance}
              </p>

              <div className="card-actions">
                <a
                  href={prov.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-primary"
                >
                  <span>Official Portal</span>
                  <ExternalLink size={13} />
                </a>
                <a
                  href={prov.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm"
                >
                  <span>Registration &amp; Paths</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
