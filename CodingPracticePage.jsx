import React from 'react';
import { Code2, ExternalLink, CheckCircle2 } from 'lucide-react';
import { PROFILE_LINKS } from '../data/profileLinks';
import { BrandLogo } from '../components/BrandIcons';

export default function CodingPracticePage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 14 · Algorithmic Fluency</div>
        <h1 className="chapter-title">HackerRank and LeetCode</h1>
        <p className="chapter-subtitle">
          Consistent coding practice turns syntax familiarity into calm, structured problem-solving
          during timed campus placements and technical interviews.
        </p>
      </header>

      <section className="section-block">
        <h2 className="section-heading">
          <Code2 size={20} color="#B69B76" />
          <span>Why Consistent Coding Practice Matters</span>
        </h2>
        <p>
          Solving 1–2 problems daily for 6 months beats cramming 100 problems the week before
          placements. Daily practice builds pattern recognition (Two Pointers, Sliding Window,
          HashMaps, Trees, Graphs) and sharpens debugging under time limits.
        </p>
      </section>

      {/* Platform Cards */}
      <section className="section-block">
        <div className="card-grid-2">
          {/* HackerRank */}
          <div className="handbook-card clickable">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
              <a
                href={PROFILE_LINKS.hackerrankUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-icon-badge"
                style={{ marginBottom: 0 }}
                title="Open HackerRank"
              >
                <BrandLogo brand="hackerrank" size={24} />
              </a>
              <div>
                <h3 className="card-title" style={{ marginBottom: '0.1rem' }}>HackerRank</h3>
                <span className="tag">Language Basics &amp; Skill Badges</span>
              </div>
            </div>

            <p className="card-text">
              Ideal starting ground for engineering students to master language syntax (Python,
              Java, C++, SQL) and earn verified domain badges.
            </p>
            <ul className="handbook-list">
              <li>Structured language tracks &amp; coding challenges</li>
              <li>Dedicated SQL &amp; Database query practice</li>
              <li>Verified Skill Certifications (Problem Solving, Python, Java, SQL)</li>
              <li>Standard campus assessment environment used by recruiters</li>
            </ul>

            <div className="card-actions">
              <a
                href={PROFILE_LINKS.hackerrankUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-primary"
              >
                <BrandLogo brand="hackerrank" size={15} />
                <span>Visit HackerRank</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* LeetCode */}
          <div className="handbook-card clickable">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.85rem' }}>
              <a
                href={PROFILE_LINKS.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-icon-badge"
                style={{ marginBottom: 0 }}
                title="Open LeetCode"
              >
                <BrandLogo brand="leetcode" size={24} />
              </a>
              <div>
                <h3 className="card-title" style={{ marginBottom: '0.1rem' }}>LeetCode</h3>
                <span className="tag">DSA &amp; Technical Interviews</span>
              </div>
            </div>

            <p className="card-text">
              The industry gold standard for Data Structures &amp; Algorithms preparation and
              product-company coding interviews.
            </p>
            <ul className="handbook-list">
              <li>Topic-curated DSA study plans (Arrays, Trees, Graphs, DP)</li>
              <li>Weekly &amp; Biweekly timed contests for speed training</li>
              <li>Real company-tagged interview problem discussions</li>
              <li>Time and space complexity benchmarking</li>
            </ul>

            <div className="card-actions">
              <a
                href={PROFILE_LINKS.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-primary"
              >
                <BrandLogo brand="leetcode" size={15} />
                <span>Visit LeetCode</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Consistency Roadmap */}
      <section className="section-block">
        <h2 className="section-heading">Practical 3-Phase Student Practice Plan</h2>
        <div className="callout-box">
          <ul className="handbook-list" style={{ marginBottom: 0 }}>
            <li><CheckCircle2 size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} /><strong>Month 1 (Foundation):</strong> Earn 4–5 stars in Python/Java and SQL on HackerRank.</li>
            <li><CheckCircle2 size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} /><strong>Months 2–4 (Patterns):</strong> Solve ~100 curated Easy &amp; Medium problems on LeetCode (Arrays, Strings, HashMap, Two Pointers, Stacks, Trees).</li>
            <li><CheckCircle2 size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} /><strong>Ongoing (Interview Readiness):</strong> Re-solve tough problems without hints and explain your time/space complexity aloud.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
