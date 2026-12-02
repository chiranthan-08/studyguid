import React from 'react';
import { ExternalLink, Terminal, CheckCircle2, AlertCircle } from 'lucide-react';
import { CODING_TOOLS, CODING_COMPARISON_ROWS } from '../data/aiAndCodingData';
import { BrandLogo } from '../components/BrandIcons';

export default function CodingToolsPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 04 · AI-Assisted Engineering</div>
        <h1 className="chapter-title">Coding &amp; Software Development Tools</h1>
        <p className="chapter-subtitle">
          Understand modern AI-powered software development environments—how they work, their
          advantages, limitations, and when to choose each tool as a student developer.
        </p>
      </header>

      <section className="section-block">
        <h2 className="section-heading">
          <Terminal size={20} color="#B69B76" />
          <span>Detailed Tool Profiles</span>
        </h2>

        <div style={{ display: 'grid', gap: '1.35rem' }}>
          {CODING_TOOLS.map((tool) => (
            <div key={tool.name} className="handbook-card">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <a
                    href={tool.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-icon-badge"
                    style={{ marginBottom: 0 }}
                    title={`Visit ${tool.name}`}
                  >
                    <BrandLogo brand={tool.brand} size={22} />
                  </a>
                  <h3 className="card-title" style={{ marginBottom: 0, fontSize: '1.3rem' }}>
                    {tool.name}
                  </h3>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <a
                    href={tool.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    <span>Official Website</span>
                    <ExternalLink size={13} />
                  </a>
                  <a
                    href={tool.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm"
                  >
                    <span>{tool.setupLabel}</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              <div className="card-grid-2" style={{ gap: '1rem' }}>
                <div>
                  <p><strong>What is this tool?</strong> {tool.what}</p>
                  <p><strong>Why was it developed?</strong> {tool.why}</p>
                  <p style={{ marginBottom: 0 }}><strong>How does it work?</strong> {tool.how}</p>
                </div>
                <div>
                  <p style={{ marginBottom: '0.35rem' }}><strong>Important Features:</strong></p>
                  <ul className="handbook-list">
                    {tool.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <p style={{ marginBottom: 0 }}>
                    <strong>How Developers Use It:</strong> {tool.howDevelopersUse}
                  </p>
                </div>
              </div>

              <div className="card-grid-2" style={{ marginTop: '1rem', gap: '1rem' }}>
                <div className="callout-box" style={{ margin: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    <CheckCircle2 size={16} color="#587A4A" />
                    <span>Advantages</span>
                  </div>
                  <ul className="handbook-list" style={{ marginBottom: 0, fontSize: '0.88rem' }}>
                    {tool.advantages.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>

                <div className="callout-box" style={{ margin: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    <AlertCircle size={16} color="#9E6235" />
                    <span>Limitations</span>
                  </div>
                  <ul className="handbook-list" style={{ marginBottom: 0, fontSize: '0.88rem' }}>
                    {tool.limitations.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-block">
        <h2 className="section-heading">Side-by-Side Comparison Matrix</h2>
        <div className="table-wrapper">
          <table className="handbook-table">
            <thead>
              <tr>
                <th>Dimension</th>
                <th>Google Antigravity</th>
                <th>OpenCode</th>
                <th>Cursor</th>
                <th>GitHub Copilot</th>
              </tr>
            </thead>
            <tbody>
              {CODING_COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td><strong>{row.feature}</strong></td>
                  <td>{row.antigravity}</td>
                  <td>{row.opencode}</td>
                  <td>{row.cursor}</td>
                  <td>{row.copilot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
