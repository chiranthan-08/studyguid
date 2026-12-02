import React from 'react';
import { ExternalLink, LogIn, Sparkles } from 'lucide-react';
import { AI_TOOL_CATEGORIES } from '../data/aiAndCodingData';
import { BrandLogo } from '../components/BrandIcons';

export default function AIToolsPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 03 · Modern AI Ecosystem</div>
        <h1 className="chapter-title">Best AI Tools for Students</h1>
        <p className="chapter-subtitle">
          A curated, verified directory of modern AI assistants, research notebooks, writing aids,
          design suites, and video editors. Click any tool card or button to visit its official
          destination.
        </p>
      </header>

      <div className="callout-box">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, marginBottom: '0.35rem' }}>
          <Sparkles size={17} color="#B69B76" />
          <span>Academic Integrity Note</span>
        </div>
        <p style={{ marginBottom: 0, fontSize: '0.92rem' }}>
          Use AI tools as study multipliers—to clarify concepts, check grammar, structure ideas,
          and build prototypes faster—while always verifying facts and understanding every line of
          code or research you submit.
        </p>
      </div>

      {AI_TOOL_CATEGORIES.map((category) => (
        <section key={category.id} className="section-block">
          <h2 className="section-heading">{category.title}</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.15rem' }}>
            {category.description}
          </p>

          <div className="card-grid-2">
            {category.tools.map((tool) => (
              <div key={tool.name} className="handbook-card clickable">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
                  <a
                    href={tool.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-icon-badge"
                    style={{ marginBottom: 0 }}
                    title={`Visit ${tool.name} official website`}
                  >
                    <BrandLogo brand={tool.brand} size={22} />
                  </a>
                  <div>
                    <h3 className="card-title" style={{ marginBottom: '0.15rem' }}>
                      {tool.name}
                    </h3>
                    <span className="tag">{tool.purpose.split(',')[0]}</span>
                  </div>
                </div>

                <p className="card-text">{tool.intro}</p>

                <p className="card-text" style={{ fontSize: '0.88rem' }}>
                  <strong>Main Purpose:</strong> {tool.purpose}
                </p>

                <div style={{ marginBottom: '0.75rem' }}>
                  <strong style={{ fontSize: '0.86rem', color: 'var(--color-dark-brown)' }}>
                    Key Features:
                  </strong>
                  <ul className="handbook-list" style={{ fontSize: '0.86rem', marginBottom: 0 }}>
                    {tool.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>

                <p className="card-text" style={{ fontSize: '0.87rem' }}>
                  <strong>How Students Can Use It:</strong> {tool.studentUse}
                </p>

                <div className="callout-box" style={{ padding: '0.65rem 0.85rem', fontSize: '0.83rem', margin: '0.25rem 0 0.85rem' }}>
                  <strong>Free / Paid Availability:</strong> {tool.availability}
                </div>

                <div className="card-actions">
                  <a
                    href={tool.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    <span>Visit Official Website</span>
                    <ExternalLink size={13} />
                  </a>
                  <a
                    href={tool.accessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm"
                  >
                    <LogIn size={13} />
                    <span>{tool.accessLabel}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
