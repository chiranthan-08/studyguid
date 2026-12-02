import React, { useState, useEffect } from 'react';
import { Zap, Trophy, Edit3, Check, ExternalLink, Rocket } from 'lucide-react';
import { BUILD_DOMAINS } from '../data/platformsAndSubjectsData';

const CHALLENGE_STORAGE_KEY = 'handbook_build_challenge_config_v1';

const DEFAULT_CONFIG = {
  prize1: '[Prize Amount / Goodies Placeholder – To Be Updated]',
  prize2: '[Prize Amount / Goodies Placeholder – To Be Updated]',
  prize3: '[Prize Amount / Goodies Placeholder – To Be Updated]',
  registrationUrl: '',
};

export default function BuildInAMinutePage() {
  const [config, setConfig] = useState(() => {
    try {
      const raw = localStorage.getItem(CHALLENGE_STORAGE_KEY);
      if (!raw) return DEFAULT_CONFIG;
      return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_CONFIG;
    }
  });

  const [editingPrizes, setEditingPrizes] = useState(false);
  const [editingRegUrl, setEditingRegUrl] = useState(false);
  const [regNotice, setRegNotice] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CHALLENGE_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage errors
    }
  }, [config]);

  const handleRegisterClick = () => {
    const url = config.registrationUrl.trim();
    if (url && /^https?:\/\//i.test(url)) {
      window.open(url, '_blank', 'noopener,noreferrer');
      setRegNotice('');
    } else {
      setEditingRegUrl(true);
      setRegNotice('Registration URL placeholder is not set yet. Enter your official event registration URL below (starting with https://) and save.');
    }
  };

  return (
    <div>
      {/* Competition Cover Banner */}
      <section className="cover-hero" style={{ background: 'linear-gradient(180deg, var(--bg-light-beige) 0%, var(--bg-white) 100%)' }}>
        <span className="cover-badge">Final Chapter · Project Challenge</span>
        <h1 className="cover-title">BUILD IN A MINUTE!!</h1>
        <p className="cover-motto">
          &ldquo;Think Beyond Limits. Build Something Innovative. Win Exciting Prizes!&rdquo;
        </p>
        <p style={{ maxWidth: '68ch', margin: '0 auto 1rem' }}>
          Develop something new based on the domains and problem statements listed below. Convert
          your ideas into working prototypes and showcase your innovation.
        </p>
        <span className="tag accent" style={{ fontSize: '0.84rem', padding: '0.38rem 0.95rem' }}>
          DOMAIN: SOFTWARE &amp; APP DEVELOPMENT
        </span>
      </section>

      {/* 4 Problem Statement Categories */}
      <section className="section-block">
        <h2 className="section-heading">
          <Zap size={20} color="#B69B76" />
          <span>4 Problem Statement Categories</span>
        </h2>

        <div style={{ display: 'grid', gap: '1.35rem' }}>
          {BUILD_DOMAINS.map((dom) => (
            <div key={dom.id} className="handbook-card">
              <h3 className="card-title" style={{ fontSize: '1.25rem' }}>{dom.title}</h3>
              <p className="card-text">{dom.intro}</p>

              <div className="card-grid-2" style={{ gap: '1rem' }}>
                <div className="callout-box" style={{ margin: 0 }}>
                  <strong style={{ display: 'block', marginBottom: '0.35rem' }}>Example Real-World Problems</strong>
                  <ul className="handbook-list" style={{ marginBottom: 0, fontSize: '0.87rem' }}>
                    {dom.problems.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>

                <div className="callout-box" style={{ margin: 0 }}>
                  <strong style={{ display: 'block', marginBottom: '0.35rem' }}>Innovative Project Ideas</strong>
                  <ul className="handbook-list" style={{ marginBottom: 0, fontSize: '0.87rem' }}>
                    {dom.ideas.map((idea) => (
                      <li key={idea}>{idea}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{ marginTop: '0.95rem', display: 'grid', gap: '0.5rem', fontSize: '0.9rem' }}>
                <div>
                  <strong>Suggested Technologies:</strong>{' '}
                  <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.35rem', verticalAlign: 'middle' }}>
                    {dom.technologies.map((tech) => (
                      <span key={tech} className="tag">{tech}</span>
                    ))}
                  </span>
                </div>
                <div>
                  <strong>Expected Solution:</strong> {dom.expectedSolution}
                </div>
                <div>
                  <strong>Prototype Development Guidance:</strong> {dom.guidance}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Prize Distribution with Editable Placeholders */}
      <section className="section-block">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '1rem' }}>
          <h2 className="section-heading" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>
            <Trophy size={20} color="#B69B76" />
            <span>PRIZE DISTRIBUTION – TOP 3 PROJECTS</span>
          </h2>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setEditingPrizes((prev) => !prev)}
          >
            {editingPrizes ? <Check size={14} /> : <Edit3 size={14} />}
            <span>{editingPrizes ? 'Done Editing Prizes' : 'Edit Prize Placeholders'}</span>
          </button>
        </div>

        <div className="card-grid">
          {[
            { rank: '1st Place – Winner', key: 'prize1', badge: 'Gold Tier' },
            { rank: '2nd Place – Runner-up', key: 'prize2', badge: 'Silver Tier' },
            { rank: '3rd Place – Second Runner-up', key: 'prize3', badge: 'Bronze Tier' },
          ].map((item) => (
            <div key={item.key} className="handbook-card tinted" style={{ textAlign: 'center' }}>
              <span className="tag accent" style={{ alignSelf: 'center', marginBottom: '0.6rem' }}>
                {item.badge}
              </span>
              <h3 className="card-title">{item.rank}</h3>
              {editingPrizes ? (
                <input
                  className="input"
                  value={config[item.key]}
                  onChange={(e) => setConfig((prev) => ({ ...prev, [item.key]: e.target.value }))}
                  placeholder="Enter prize details"
                />
              ) : (
                <p className="card-text" style={{ marginBottom: 0, fontWeight: 600, color: 'var(--color-dark-brown)' }}>
                  {config[item.key]}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final Call to Action + Editable Registration URL */}
      <section className="section-block">
        <div className="callout-box dark" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
          <Rocket size={28} color="#B69B76" style={{ marginBottom: '0.5rem' }} />
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.55rem' }}>WHAT ARE YOU WAITING FOR?</h2>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.12rem', maxWidth: '60ch', margin: '0 auto 1.35rem' }}>
            &ldquo;Identify a problem. Develop an innovative solution. Build your prototype. Present
            your idea. Win exciting goodies and prizes!&rdquo;
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.7rem' }}>
            <button
              type="button"
              className="btn btn-accent"
              style={{ fontSize: '0.96rem', padding: '0.68rem 1.45rem' }}
              onClick={handleRegisterClick}
            >
              <span>Register / Participate</span>
              <ExternalLink size={15} />
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => setEditingRegUrl((prev) => !prev)}
            >
              <Edit3 size={14} />
              <span>{editingRegUrl ? 'Close URL Editor' : 'Set Registration URL'}</span>
            </button>
          </div>

          {regNotice && (
            <p style={{ marginTop: '0.9rem', marginBottom: 0, fontSize: '0.85rem', color: '#F5F0E6' }}>
              {regNotice}
            </p>
          )}

          {editingRegUrl && (
            <div style={{ maxWidth: 520, margin: '1rem auto 0', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <input
                type="url"
                className="input"
                placeholder="https://example.com/register (Registration URL placeholder)"
                value={config.registrationUrl}
                onChange={(e) => setConfig((prev) => ({ ...prev, registrationUrl: e.target.value }))}
              />
              <button
                type="button"
                className="btn btn-accent"
                onClick={() => {
                  setEditingRegUrl(false);
                  setRegNotice('');
                }}
              >
                Save URL
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
