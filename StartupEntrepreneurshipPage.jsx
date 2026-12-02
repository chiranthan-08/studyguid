import React from 'react';
import { Rocket, ExternalLink, Lightbulb } from 'lucide-react';
import { BrandLogo } from '../components/BrandIcons';

const STARTUP_CONCEPTS = [
  { title: '1. What is a Startup?', desc: 'A young, innovative organization designed to solve a real, scalable problem rapidly under conditions of uncertainty—typically powered by technology.' },
  { title: '2. Identifying Real-World Problems', desc: 'Great startups begin with painful, frequent problems—talk to 20 potential users before writing a single line of code.' },
  { title: '3. Idea Validation', desc: 'Test whether users actually want your solution using landing pages, clickable mockups, or manual concierge pilots before over-engineering.' },
  { title: '4. Market Research', desc: 'Analyze Total Addressable Market (TAM), existing competitors, pricing willingness, and why your approach is 10x simpler, faster, or cheaper.' },
  { title: '5. Prototype Development & MVP', desc: 'Build a Minimum Viable Product (MVP)—the smallest working version that delivers core value to early adopters so you can collect real feedback.' },
  { title: '6. Business Model', desc: 'Define clearly how your startup sustains itself: SaaS subscriptions, marketplace commissions, B2B licensing, or freemium upgrades.' },
  { title: '7. Pitch Deck Essentials', desc: 'A crisp 8–10 slide story: Problem, Solution, Live Demo, Market Size, Business Model, Traction, Competition, Team, and Ask.' },
  { title: '8. Co-Founders, Mentors & Investors', desc: 'Seek complementary co-founders (builder + domain/growth), learn from campus/incubator mentors, and earn user traction before pitching angel investors.' },
];

const STARTUP_PLATFORMS = [
  {
    name: 'Startup India',
    brand: 'SI',
    offer: 'Government of India flagship portal providing DPIIT startup recognition, tax exemptions, learning programs, and seed fund schemes.',
    url: 'https://www.startupindia.gov.in/',
  },
  {
    name: 'Y Combinator',
    brand: 'YC',
    offer: 'World’s premier startup accelerator offering Startup School (free online curriculum), Co-Founder Matching, and early-stage seed funding.',
    url: 'https://www.ycombinator.com/',
  },
  {
    name: 'Wellfound',
    brand: 'WF',
    offer: 'Connect directly with early-stage startup founders, explore emerging startup roles, and study how high-growth startups recruit.',
    url: 'https://wellfound.com/',
  },
  {
    name: 'LinkedIn',
    brand: 'linkedin',
    offer: 'Discover founders, startup mentors, angel networks, and campus alumni building companies in your domain.',
    url: 'https://www.linkedin.com/',
  },
  {
    name: 'TiE (The Indus Entrepreneurs)',
    brand: 'TE',
    offer: 'Global nonprofit entrepreneurship network offering mentoring, pitch competitions (TiE University), and founder chapters.',
    url: 'https://tie.org/',
  },
  {
    name: 'NSRCEL at IIM Bangalore',
    brand: 'NS',
    offer: 'IIM Bangalore’s renowned startup hub supporting student, social, and tech entrepreneurs with incubation, mentorship, and grants.',
    url: 'https://nsrcel.org/',
  },
];

export default function StartupEntrepreneurshipPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 12 · Innovation &amp; Ventures</div>
        <h1 className="chapter-title">DO YOU HAVE AN INNOVATIVE IDEA?</h1>
        <p className="chapter-subtitle">
          A practical student roadmap from observing an everyday problem to validating an MVP,
          crafting a pitch deck, and connecting with startup ecosystems.
        </p>
      </header>

      {/* Motivational Callout */}
      <div className="callout-box dark" style={{ textAlign: 'center', padding: '1.6rem' }}>
        <Lightbulb size={26} color="#B69B76" style={{ marginBottom: '0.5rem' }} />
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontStyle: 'italic', marginBottom: 0 }}>
          &ldquo;Don&apos;t just think about an idea. Build a prototype, validate your solution, pitch
          your innovation, and turn your idea into reality.&rdquo;
        </p>
      </div>

      {/* Startup Roadmap */}
      <section className="section-block">
        <h2 className="section-heading">
          <Rocket size={20} color="#B69B76" />
          <span>From Idea to Startup: Core Building Blocks</span>
        </h2>
        <div className="card-grid-2">
          {STARTUP_CONCEPTS.map((item) => (
            <div key={item.title} className="handbook-card">
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Platforms */}
      <section className="section-block">
        <h2 className="section-heading">Startup Communities, Mentors &amp; Incubators</h2>
        <div className="card-grid">
          {STARTUP_PLATFORMS.map((plat) => (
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
              <p className="card-text">{plat.offer}</p>
              <div className="card-actions">
                <a
                  href={plat.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-primary"
                >
                  <span>Visit Official Site</span>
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
