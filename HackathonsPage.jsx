import React from 'react';
import { Trophy, ExternalLink, Zap } from 'lucide-react';
import { BrandLogo } from '../components/BrandIcons';

const HACKATHON_STAGES = [
  { title: '1. What is a Hackathon & How It Works', desc: 'A focused 24-to-48-hour invention sprint where teams brainstorm a real-world problem, build a working software/hardware prototype from scratch, and pitch it to industry judges.' },
  { title: '2. Why Students Should Participate', desc: 'One weekend hackathon teaches more practical teamwork, API integration, Git collaboration, and product clarity than a month of passive tutorials.' },
  { title: '3. Identifying Problem Statements', desc: 'Choose problems you have personally observed on campus or in daily life—clear, relatable pain points resonate far better than vague buzzwords.' },
  { title: '4. Team Formation', desc: 'Form a balanced 3–4 member squad: 1–2 frontend/UI builders, 1 backend/AI/cloud engineer, and 1 presenter/researcher who also contributes code or testing.' },
  { title: '5. Idea Selection', desc: 'Pick an idea that is achievable in 24 hours with a crisp "wow" demo loop rather than an overly ambitious system that stays half-broken.' },
  { title: '6. Prototype Development', desc: 'Build the core happy path first, connect real data early, deploy to a live URL, and reserve the final 3 hours strictly for bug-fixing and demo rehearsal.' },
  { title: '7. Presentation & Pitching', desc: 'Lead with the problem in 20 seconds, show the live working product (not just slides!), highlight architecture, and finish with real-world impact.' },
  { title: '8. Judging Criteria', desc: 'Judges typically score: Innovation & Originality, Technical Complexity & Execution, Real-World Impact, UI/UX Polish, and Pitch Clarity.' },
];

const SKILLS_GAINED = [
  'Problem-Solving under Real Constraints',
  'Full-Stack & Rapid Coding Speed',
  'Creative Product Innovation',
  'Cross-Role Team Collaboration',
  'Ruthless Time Management & Prioritization',
  'High-Confidence Pitching & Storytelling',
];

const HACKATHON_PLATFORMS = [
  {
    name: 'Devpost',
    brand: 'DP',
    desc: 'The largest global hackathon directory hosting online & university hackathons with public project portfolios.',
    url: 'https://devpost.com/',
  },
  {
    name: 'Unstop',
    brand: 'UN',
    desc: 'India’s leading student competition hub for corporate hackathons, coding challenges, and campus hiring contests.',
    url: 'https://unstop.com/',
  },
  {
    name: 'HackerEarth',
    brand: 'HE',
    desc: 'Hosts global developer sprints, AI/ML challenges, and company-sponsored hiring hackathons.',
    url: 'https://www.hackerearth.com/',
  },
  {
    name: 'MLH (Major League Hacking)',
    brand: 'ML',
    desc: 'Official student hackathon league supporting hundreds of student-run weekend hackathons worldwide.',
    url: 'https://mlh.io/',
  },
  {
    name: 'Smart India Hackathon (SIH)',
    brand: 'SI',
    desc: 'India’s flagship nationwide hackathon solving real ministry and industry problem statements.',
    url: 'https://www.sih.gov.in/',
  },
];

export default function HackathonsPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 10 · Rapid Innovation</div>
        <h1 className="chapter-title">
          PARTICIPATE IN AT LEAST 5 HACKATHONS DURING YOUR ENGINEERING JOURNEY.
        </h1>
        <p className="chapter-subtitle">
          Win or lose, every hackathon transforms you from someone who studies technology into
          someone who ships real products under pressure.
        </p>
      </header>

      <div className="callout-box dark">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.4rem' }}>
          <Trophy size={18} color="#B69B76" />
          <strong>Why the &ldquo;5 Hackathons&rdquo; Rule Works</strong>
        </div>
        <p style={{ marginBottom: 0 }}>
          Hackathon #1 teaches you how fast time flies. #2 teaches you Git teamwork. #3 sharpens your
          UI &amp; architecture. By #4 and #5, you know how to scope, build, and pitch winning
          prototypes with confidence.
        </p>
      </div>

      {/* Playbook */}
      <section className="section-block">
        <h2 className="section-heading">Complete Hackathon Playbook</h2>
        <div className="card-grid-2">
          {HACKATHON_STAGES.map((stage) => (
            <div key={stage.title} className="handbook-card">
              <h3 className="card-title">{stage.title}</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>{stage.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Improved */}
      <section className="section-block">
        <h2 className="section-heading">
          <Zap size={20} color="#B69B76" />
          <span>6 Core Skills Hackathons Supercharge</span>
        </h2>
        <div className="card-grid">
          {SKILLS_GAINED.map((skill) => (
            <div key={skill} className="handbook-card tinted" style={{ padding: '1rem' }}>
              <strong style={{ color: 'var(--color-dark-brown)' }}>{skill}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* Platforms */}
      <section className="section-block">
        <h2 className="section-heading">Top Hackathon Platforms — Register Today</h2>
        <div className="card-grid">
          {HACKATHON_PLATFORMS.map((plat) => (
            <div key={plat.name} className="handbook-card clickable">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.7rem' }}>
                <a
                  href={plat.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-icon-badge"
                  style={{ marginBottom: 0 }}
                >
                  <BrandLogo brand={plat.brand} size={22} />
                </a>
                <h3 className="card-title" style={{ marginBottom: 0 }}>{plat.name}</h3>
              </div>
              <p className="card-text">{plat.desc}</p>
              <div className="card-actions">
                <a
                  href={plat.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-primary"
                >
                  <span>Explore &amp; Register</span>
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
