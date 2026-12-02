import React from 'react';
import { ExternalLink, Users, CheckCircle2, Briefcase } from 'lucide-react';
import { PROFILE_LINKS } from '../data/profileLinks';
import { BrandLogo } from '../components/BrandIcons';

const LINKEDIN_PILLARS = [
  {
    title: 'Profile Picture & Headline',
    desc: 'Use a clear, well-lit headshot with a plain background. Craft a keyword-rich headline beyond "Student at XYZ" — e.g., "Information Science Engineering Student | Full-Stack Developer (React, Node.js) | AWS Cloud Enthusiast".',
  },
  {
    title: 'About Section',
    desc: 'Write 2–3 concise paragraphs summarizing your core domain, technical stack, flagship projects, and the internship or full-time engineering roles you are targeting.',
  },
  {
    title: 'Skills & Endorsements',
    desc: 'Add specific technical skills (Java, Python, React.js, MongoDB, SQL, Git, AWS) so recruiter keyword searches surface your profile.',
  },
  {
    title: 'Experience & Projects',
    desc: 'List internships, club leadership (like AWS Cloud Champ Club), and academic projects with measurable bullet points, live links, and GitHub repositories.',
  },
  {
    title: 'Connecting with Recruiters & Networking',
    desc: 'Send personalized connection notes when reaching out to alumni, engineers, and technical recruiters—keep messages polite, concise, and specific.',
  },
  {
    title: 'Applying for Jobs & Building a Brand',
    desc: 'Enable job alerts, share thoughtful posts about hackathon builds, certifications, and engineering lessons learned to build visible credibility over time.',
  },
];

const JOB_PLATFORMS = [
  {
    name: 'Wellfound',
    brand: 'WF',
    desc: 'Premier job board for high-growth startups, offering transparent salary/equity ranges and direct outreach to founders and hiring engineers.',
    url: 'https://wellfound.com/',
  },
  {
    name: 'Naukri',
    brand: 'NK',
    desc: 'India’s largest recruitment portal widely used by enterprise IT companies, product firms, and campus/fresher hiring drives.',
    url: 'https://www.naukri.com/',
  },
  {
    name: 'Indeed',
    brand: 'IN',
    desc: 'Global job search aggregator indexing software engineering internships, graduate trainee roles, and company reviews.',
    url: 'https://in.indeed.com/',
  },
  {
    name: 'Glassdoor',
    brand: 'GD',
    desc: 'Essential for researching verified interview questions, employee reviews, work culture, and fresher salary benchmarks.',
    url: 'https://www.glassdoor.com/',
  },
  {
    name: 'Internshala',
    brand: 'IS',
    desc: 'Student-focused platform in India specializing in beginner-friendly technical internships, remote projects, and fresher roles.',
    url: 'https://internshala.com/',
  },
];

export default function LinkedInNetworkingPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 06 · Career Growth</div>
        <h1 className="chapter-title">LinkedIn and Professional Networking</h1>
        <p className="chapter-subtitle">
          Turn your online profile into a living engineering portfolio that attracts recruiters,
          alumni mentors, and internship opportunities.
        </p>
      </header>

      {/* What & Why LinkedIn */}
      <section className="section-block">
        <h2 className="section-heading">
          <Users size={20} color="#B69B76" />
          <span>What is LinkedIn &amp; Why It Matters</span>
        </h2>
        <p>
          <strong>LinkedIn</strong> is the world’s largest professional networking platform where
          students, engineers, founders, and recruiters connect. More than an online resume, it
          validates your real-world activity—your projects, hackathons, certifications, and peer
          community.
        </p>
        <div className="callout-box">
          <strong>Why it is essential for engineering students:</strong> Over 80% of recruiters
          cross-check a candidate’s LinkedIn profile before scheduling interviews. Starting in your
          second or third year builds compounding visibility long before placement season arrives.
        </div>
      </section>

      {/* How to Build a Standout Profile */}
      <section className="section-block">
        <h2 className="section-heading">How to Create a Professional LinkedIn Profile</h2>
        <div className="card-grid-2">
          {LINKEDIN_PILLARS.map((item) => (
            <div key={item.title} className="handbook-card tinted">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.4rem' }}>
                <CheckCircle2 size={16} color="#B69B76" />
                <h3 className="card-title" style={{ marginBottom: 0 }}>{item.title}</h3>
              </div>
              <p className="card-text" style={{ marginBottom: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Author LinkedIn Profile Card */}
      <section className="section-block">
        <h2 className="section-heading">Featured LinkedIn Profile</h2>
        <div className="callout-box dark" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a
              href={PROFILE_LINKS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-icon-badge"
              style={{ marginBottom: 0, width: 52, height: 52, backgroundColor: '#FFFFFF', color: '#0A66C2' }}
              title="Open Chiranthan Siddu K S on LinkedIn"
            >
              <BrandLogo brand="linkedin" size={30} />
            </a>
            <div>
              <h3 style={{ marginBottom: '0.2rem', fontSize: '1.2rem' }}>{PROFILE_LINKS.ownerName}</h3>
              <p style={{ marginBottom: '0.15rem', fontSize: '0.9rem', opacity: 0.9 }}>
                {PROFILE_LINKS.degree}
              </p>
              <p style={{ marginBottom: 0, fontSize: '0.82rem', opacity: 0.8 }}>
                {PROFILE_LINKS.college}
              </p>
            </div>
          </div>

          <a
            href={PROFILE_LINKS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent"
          >
            <BrandLogo brand="linkedin" size={16} />
            <span>View LinkedIn Profile</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </section>

      {/* Similar Professional & Job Platforms */}
      <section className="section-block">
        <h2 className="section-heading">
          <Briefcase size={20} color="#B69B76" />
          <span>Essential Job &amp; Networking Platforms</span>
        </h2>
        <div className="card-grid">
          {JOB_PLATFORMS.map((plat) => (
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
                  <span>Visit {plat.name}</span>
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
