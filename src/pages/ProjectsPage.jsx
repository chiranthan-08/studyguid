import React from 'react';
import { Layers, CheckCircle2, Presentation } from 'lucide-react';

const PROJECT_TYPES = [
  { name: 'Academic Projects', desc: 'Coursework projects demonstrating core CS concepts cleanly with well-documented reports and viva readiness.' },
  { name: 'Mini Projects', desc: 'Focused 2–4 week builds solving one sharp workflow—ideal for learning a new framework like React or FastAPI.' },
  { name: 'Major Projects', desc: 'Capstone final-year engineering systems combining full-stack software, databases, cloud deployment, or ML models.' },
  { name: 'Real-World Problem-Solving', desc: 'Tools built for genuine local users (campus portals, hostel utilities, clinic queues, college cutoff explorers).' },
  { name: 'AI-Based Projects', desc: 'RAG study assistants, smart planners, computer vision detectors, and predictive analytics dashboards.' },
  { name: 'Web Development Projects', desc: 'Responsive SaaS platforms, role-based event portals, e-commerce apps, and interactive educational web apps.' },
  { name: 'Mobile Application Projects', desc: 'Cross-platform Flutter or React Native utilities featuring offline storage, GPS maps, and push alerts.' },
  { name: 'Cloud Projects', desc: 'Containerized microservices (Docker), serverless APIs (AWS Lambda), CI/CD pipelines, and scalable object storage.' },
  { name: 'IoT Projects', desc: 'Sensor-driven smart campus/agriculture monitors streaming live telemetry via ESP32/MQTT to web dashboards.' },
];

const LIFECYCLE_STEPS = [
  { step: '1. Problem Statement', detail: 'Define WHO faces the problem and WHY existing solutions fall short.' },
  { step: '2. Proposed Solution', detail: 'Describe the core user journey and measurable value your app delivers.' },
  { step: '3. Technology Stack', detail: 'Pick reliable tools you can debug confidently (e.g., React, Node.js, PostgreSQL/MongoDB).' },
  { step: '4. System Architecture', detail: 'Sketch client, API layer, authentication, database schema, and external integrations.' },
  { step: '5. Development', detail: 'Build iteratively in Git branches with clean folder structure and environment variables.' },
  { step: '6. Testing', detail: 'Verify edge cases, invalid inputs, mobile responsiveness, and API error handling.' },
  { step: '7. Deployment', detail: 'Host live on Vercel, Netlify, Render, or AWS so recruiters and judges can test it in one click.' },
  { step: '8. Documentation', detail: 'Write a crisp README.md with screenshots, architecture diagram, and local setup commands.' },
];

export default function ProjectsPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 13 · Engineering Craft</div>
        <h1 className="chapter-title">Project Development Guide</h1>
        <p className="chapter-subtitle">
          Projects are the strongest proof of your engineering ability. Learn how to choose
          high-impact ideas, execute them systematically, and showcase them on resumes and in
          interviews.
        </p>
      </header>

      <div className="callout-box highlight">
        <strong>Why Projects Matter:</strong> Grades open the door; real deployed projects win the
        technical interview. A student with 2–3 genuinely understood, live-hosted projects stands
        far ahead of someone with 10 copied to-do clones.
      </div>

      {/* Categories */}
      <section className="section-block">
        <h2 className="section-heading">
          <Layers size={20} color="#B69B76" />
          <span>Types of Engineering Projects</span>
        </h2>
        <div className="card-grid">
          {PROJECT_TYPES.map((p) => (
            <div key={p.name} className="handbook-card">
              <h3 className="card-title">{p.name}</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lifecycle */}
      <section className="section-block">
        <h2 className="section-heading">How to Select &amp; Build a Great Project (8 Steps)</h2>
        <div className="card-grid-2">
          {LIFECYCLE_STEPS.map((item) => (
            <div key={item.step} className="handbook-card tinted">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
                <CheckCircle2 size={16} color="#B69B76" />
                <h3 className="card-title" style={{ marginBottom: 0 }}>{item.step}</h3>
              </div>
              <p className="card-text" style={{ marginBottom: 0 }}>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Resume & Interview Presentation */}
      <section className="section-block">
        <h2 className="section-heading">
          <Presentation size={20} color="#B69B76" />
          <span>Adding Projects to Resumes &amp; Presenting Them</span>
        </h2>
        <div className="callout-box">
          <ul className="handbook-list" style={{ marginBottom: 0 }}>
            <li><strong>On Your Resume:</strong> Use 3 concise bullets per project: (1) What you built &amp; why, (2) Key technical architecture/stack, (3) Measurable outcome or role-based/real-time capability, plus clickable GitHub/Live links.</li>
            <li><strong>In Interviews:</strong> Keep a 90-second architecture pitch ready and expect follow-up questions on database schema choices, authentication, and one hard bug you solved.</li>
            <li><strong>In Hackathons:</strong> Show the live running app within the first 30 seconds of your pitch—working demos always beat static slide decks.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
