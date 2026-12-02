import React from 'react';
import { Compass, Cpu, Users, Sparkles } from 'lucide-react';

const TECH_EVENTS = [
  { name: 'Technical Workshops', desc: 'Hands-on guided sessions covering Cloud, React, Docker, AI APIs, or Embedded IoT.' },
  { name: 'Coding Competitions', desc: 'Timed algorithmic contests sharpening speed, debugging, and edge-case thinking.' },
  { name: 'College & Inter-College Tech Fests', desc: 'Project expos, robotics challenges, and technical quizzes across engineering campuses.' },
  { name: 'Developer Conferences', desc: 'Flagship summits (AWS Community Day, GDG DevFest, PyCon) featuring industry architects.' },
  { name: 'Technical Seminars & Webinars', desc: 'Focused talks introducing emerging system architectures and research frontiers.' },
  { name: 'Product Demonstrations', desc: 'Live showcases where startups and engineers walk through real production tools.' },
  { name: 'Developer Meetups', desc: 'Local weekend community gatherings in cities like Bengaluru, Mysuru, or Tumkur for peer networking.' },
];

const NON_TECH_EVENTS = [
  { name: 'Leadership Programs', desc: 'Student council, club coordination (e.g., AWS Cloud Champ Club), and volunteer lead roles.' },
  { name: 'Entrepreneurship Events', desc: 'Ideathons, founder fireside chats, and startup E-Cell pitch sessions.' },
  { name: 'Communication Workshops', desc: 'Public speaking, group discussion practice, and technical storytelling bootcamps.' },
  { name: 'Cultural Events', desc: 'Music, debate, anchoring, and campus organizing committees that build confidence and poise.' },
  { name: 'Business Competitions', desc: 'Case-study challenges teaching product thinking, budgeting, and market strategy.' },
  { name: 'Management Fests', desc: 'Cross-functional team games emphasizing negotiation, time pressure, and decision-making.' },
];

const BENEFITS = [
  { title: 'Networking', detail: 'Meet future co-founders, senior mentors, hiring managers, and motivated peers outside your classroom.' },
  { title: 'Learning New Technologies', detail: 'Discover frameworks and real engineering practices months before they enter textbooks.' },
  { title: 'Communication Skills', detail: 'Explaining your project to strangers or presenting on stage removes stage fright before HR interviews.' },
  { title: 'Confidence', detail: 'Every event you attend or help organize builds composure in unfamiliar environments.' },
  { title: 'Teamwork', detail: 'Coordinating logistics, budgets, and volunteers mirrors real cross-team software delivery.' },
  { title: 'Industry Exposure', detail: 'Hear directly from working engineers about production problems, AI trends, and hiring expectations.' },
  { title: 'Career Opportunities', detail: 'Many internships, referrals, and hackathon teams originate from casual conversations at meetups.' },
];

export default function EventsPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 09 · Campus &amp; Beyond</div>
        <h1 className="chapter-title">Tech Events and Non-Tech Events</h1>
        <p className="chapter-subtitle">
          Why stepping out of the classroom into both technical summits and non-technical leadership
          events accelerates your growth into a well-rounded engineer.
        </p>
      </header>

      <div className="callout-box highlight">
        <strong>The Balanced Engineer Mindset:</strong> Technical depth gets you shortlisted;
        communication, leadership, and composure get you hired and promoted. Actively participate
        in <strong>both</strong> technical and non-technical events throughout your four years.
      </div>

      {/* Technical Events */}
      <section className="section-block">
        <h2 className="section-heading">
          <Cpu size={20} color="#B69B76" />
          <span>Technical Events to Attend</span>
        </h2>
        <div className="card-grid">
          {TECH_EVENTS.map((ev) => (
            <div key={ev.name} className="handbook-card">
              <h3 className="card-title">{ev.name}</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>{ev.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Non-Technical Events */}
      <section className="section-block">
        <h2 className="section-heading">
          <Users size={20} color="#B69B76" />
          <span>Non-Technical Events to Embrace</span>
        </h2>
        <div className="card-grid">
          {NON_TECH_EVENTS.map((ev) => (
            <div key={ev.name} className="handbook-card tinted">
              <h3 className="card-title">{ev.name}</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>{ev.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Benefits */}
      <section className="section-block">
        <h2 className="section-heading">
          <Compass size={20} color="#B69B76" />
          <span>7 Career Benefits of Event Participation</span>
        </h2>
        <div className="card-grid-2">
          {BENEFITS.map((b) => (
            <div key={b.title} className="handbook-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
                <Sparkles size={15} color="#B69B76" />
                <h3 className="card-title" style={{ marginBottom: 0 }}>{b.title}</h3>
              </div>
              <p className="card-text" style={{ marginBottom: 0 }}>{b.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
