import React from 'react';
import { FileText, ExternalLink, CheckCircle2, XCircle } from 'lucide-react';
import { PROFILE_LINKS } from '../data/profileLinks';

const RESUME_SECTIONS = [
  { name: '1. Personal Information', detail: 'Full name, phone, professional email, city, plus clickable LinkedIn, GitHub, and portfolio links.' },
  { name: '2. Career Objective / About Me', detail: '2–3 focused lines stating your branch, primary tech stack, and the role you target.' },
  { name: '3. Education', detail: 'Degree, branch, university/college name, graduation year, and CGPA/percentage.' },
  { name: '4. Technical Skills', detail: 'Grouped clearly: Languages, Web/Frameworks, Databases, Cloud/DevOps, and Tools.' },
  { name: '5. Projects', detail: '2–3 strong projects with tech stack, GitHub/live link, and action-verb impact bullets.' },
  { name: '6. Internships', detail: 'Role, organization, duration, and measurable deliverables shipped.' },
  { name: '7. Certifications', detail: 'Recognized industry credentials (AWS, Azure, NPTEL, Oracle, Infosys Springboard).' },
  { name: '8. Achievements & Extracurriculars', detail: 'Hackathon placements, coding ranks, positions of responsibility, and club leadership.' },
  { name: '9. GitHub & LinkedIn Links', detail: 'Working hyperlinked URLs in the header so evaluators can verify your code in one click.' },
];

const RESUME_TIPS = [
  'Keep the resume concise (strictly 1 page for freshers and students).',
  'Use clean, professional single-column or structured LaTeX/Overleaf formatting.',
  'Highlight relevant technical skills matching the job description.',
  'Add measurable project achievements using strong action verbs (Built, Engineered, Reduced, Automated).',
  'Zero spelling, capitalization, or grammatical mistakes.',
  'Mirror relevant ATS keywords naturally across skills and project bullets.',
  'Keep every skill, metric, and project strictly truthful—expect deep questioning on anything listed.',
];

export default function ResumePrepPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 07 · Placements &amp; Screening</div>
        <h1 className="chapter-title">Resume Preparation and Screening</h1>
        <p className="chapter-subtitle">
          Learn how recruiters and Applicant Tracking Systems (ATS) evaluate engineering resumes—and
          how to craft a crisp, 1-page document that earns interview shortlists.
        </p>
      </header>

      {/* What is a Resume & ATS */}
      <section className="section-block">
        <div className="card-grid-2">
          <div className="handbook-card tinted">
            <h2 className="card-title">What is a Resume &amp; Why Recruiters Ask for It</h2>
            <p className="card-text">
              A resume is a structured 1-page summary of your education, skills, projects, and
              experience. Recruiters typically spend <strong>6–10 seconds</strong> scanning a resume
              to decide whether to shortlist you for an online assessment or interview.
            </p>
          </div>
          <div className="handbook-card tinted">
            <h2 className="card-title">What is ATS &amp; How Screening Works</h2>
            <p className="card-text">
              An <strong>Applicant Tracking System (ATS)</strong> parses PDF resumes into plain text,
              extracts sections (Education, Skills, Projects), and ranks applicants by keyword match
              against the job description. Fancy graphics, multi-column tables, or text inside images
              can break ATS parsing.
            </p>
          </div>
        </div>
      </section>

      {/* Important Sections */}
      <section className="section-block">
        <h2 className="section-heading">Important Sections in an Engineering Resume</h2>
        <div className="card-grid">
          {RESUME_SECTIONS.map((sec) => (
            <div key={sec.name} className="handbook-card">
              <h3 className="card-title" style={{ fontSize: '1.02rem' }}>{sec.name}</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>{sec.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Good vs Poor Resume */}
      <section className="section-block">
        <h2 className="section-heading">Good Resume vs. Poor Resume</h2>
        <div className="card-grid-2">
          <div className="handbook-card" style={{ borderLeft: '4px solid #587A4A' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: '#3F5D34', marginBottom: '0.6rem' }}>
              <CheckCircle2 size={18} />
              <span>Good Engineering Resume</span>
            </div>
            <ul className="handbook-list" style={{ marginBottom: 0 }}>
              <li>Clean 1-page LaTeX/ATS-friendly layout with consistent spacing.</li>
              <li>Action-oriented bullets: &ldquo;Engineered role-based access control for 3 user roles using Node.js &amp; MongoDB.&rdquo;</li>
              <li>Clickable GitHub, LinkedIn, and live demo links verified before submitting.</li>
              <li>Tailored technical skills grouped logically (Languages, Frameworks, Cloud).</li>
            </ul>
          </div>

          <div className="handbook-card" style={{ borderLeft: '4px solid #9E4735' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: '#8A3828', marginBottom: '0.6rem' }}>
              <XCircle size={18} />
              <span>Poor Resume (Common Mistakes)</span>
            </div>
            <ul className="handbook-list" style={{ marginBottom: 0 }}>
              <li>3-page document filled with generic high-school hobbies or full address/father’s name.</li>
              <li>Heavy Canva icons, skill percentage bars (e.g., &ldquo;Java: 85%&rdquo;), or unreadable tables.</li>
              <li>Vague project line: &ldquo;Made a website using HTML.&rdquo;</li>
              <li>Broken links, typos, or listing technologies you cannot explain in an interview.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="section-block">
        <h2 className="section-heading">7 Golden Resume Preparation Tips</h2>
        <div className="callout-box">
          <ol className="handbook-list" style={{ marginBottom: 0 }}>
            {RESUME_TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* Clickable Resume Icon & CTA */}
      <section className="section-block">
        <div className="callout-box dark" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a
              href={PROFILE_LINKS.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-icon-badge"
              style={{ marginBottom: 0, width: 52, height: 52, backgroundColor: '#FFFFFF', color: '#45392F' }}
              title="MY RESUME – VIEW RESUME"
            >
              <FileText size={26} />
            </a>
            <div>
              <div style={{ fontSize: '0.76rem', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.8 }}>
                Reference LaTeX Template &amp; Live Resume
              </div>
              <h3 style={{ marginBottom: '0.15rem' }}>MY RESUME – VIEW RESUME</h3>
              <p style={{ marginBottom: 0, fontSize: '0.86rem', opacity: 0.85 }}>
                Click the icon or button to open the Overleaf resume directly in a new tab.
              </p>
            </div>
          </div>

          <a
            href={PROFILE_LINKS.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent"
          >
            <FileText size={16} />
            <span>MY RESUME – VIEW RESUME</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </section>
    </div>
  );
}
