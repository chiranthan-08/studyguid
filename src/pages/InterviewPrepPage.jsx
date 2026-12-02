import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Briefcase, Code, Database, FolderGit2, Layers, Terminal } from 'lucide-react';
import {
  HR_QUESTIONS,
  TECH_TOPICS,
  JAVA_QUESTIONS,
  PYTHON_QUESTIONS,
  CODING_PROBLEMS,
  SQL_DBMS_TOPICS,
  PROJECT_EXPLANATION_GUIDE,
} from '../data/interviewData';

const TABS = [
  { id: 'all', label: 'All Sections (A–G)' },
  { id: 'hr', label: 'A. HR Questions' },
  { id: 'tech', label: 'B. Technical CS' },
  { id: 'java', label: 'C. Java' },
  { id: 'python', label: 'D. Python' },
  { id: 'coding', label: 'E. Coding Problems' },
  { id: 'sql', label: 'F. SQL & DBMS' },
  { id: 'project', label: 'G. Project Explanation' },
];

export default function InterviewPrepPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [openItems, setOpenItems] = useState({ 'hr-0': true, 'code-0': true });

  const toggleItem = (key) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const show = (tabId) => activeTab === 'all' || activeTab === tabId;

  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 02 · Placements &amp; Technical Mastery</div>
        <h1 className="chapter-title">Interview Preparation</h1>
        <p className="chapter-subtitle">
          A complete, beginner-friendly guide covering HR rounds, core Computer Science concepts,
          Java, Python, coding problem solutions, SQL/DBMS queries, and how to explain projects
          confidently.
        </p>
      </header>

      {/* Filter Tabs */}
      <div className="pill-tabs no-print" role="tablist" aria-label="Interview preparation sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`pill-tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* A. HR Interview Questions */}
      {show('hr') && (
        <section className="section-block">
          <h2 className="section-heading">
            <Briefcase size={20} color="#B69B76" />
            <span>A. HR Interview Questions</span>
          </h2>
          <p>
            HR rounds assess your clarity, honesty, teamwork, and cultural fit. Keep answers
            structured, concise, and backed by concrete student examples.
          </p>
          {HR_QUESTIONS.map((item, idx) => {
            const key = `hr-${idx}`;
            const isOpen = activeTab === 'hr' ? openItems[key] !== false : Boolean(openItems[key]);
            return (
              <div key={key} className="qa-item">
                <button type="button" className="qa-header" onClick={() => toggleItem(key)}>
                  <span>{item.q}</span>
                  {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                </button>
                {isOpen && (
                  <div className="qa-body">
                    <p><strong>Explanation:</strong> {item.explanation}</p>
                    <div className="callout-box" style={{ margin: '0.75rem 0' }}>
                      <strong>Sample Answer:</strong> {item.example}
                    </div>
                    <p style={{ marginBottom: '0.35rem', fontWeight: 600 }}>Key Interview Tips:</p>
                    <ul className="handbook-list" style={{ marginBottom: 0 }}>
                      {item.tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* B. Technical Interview Preparation */}
      {show('tech') && (
        <section className="section-block">
          <h2 className="section-heading">
            <Layers size={20} color="#B69B76" />
            <span>B. Technical Interview Preparation</span>
          </h2>
          <div className="card-grid-2">
            {TECH_TOPICS.map((topic) => (
              <div key={topic.title} className="handbook-card tinted">
                <h3 className="card-title">{topic.title}</h3>
                <p className="card-text"><strong>Simple Explanation:</strong> {topic.concept}</p>
                <p className="card-text"><strong>Example:</strong> {topic.example}</p>
                <div style={{ marginTop: 'auto', paddingTop: '0.5rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-dark-brown)', marginBottom: '0.35rem' }}>
                    Common Interview Questions:
                  </div>
                  <ul className="handbook-list" style={{ fontSize: '0.85rem', marginBottom: 0 }}>
                    {topic.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* C. Java Interview Questions */}
      {show('java') && (
        <section className="section-block">
          <h2 className="section-heading">
            <Code size={20} color="#B69B76" />
            <span>C. Java Interview Questions</span>
          </h2>
          <div className="card-grid-2">
            {JAVA_QUESTIONS.map((item) => (
              <div key={item.title} className="handbook-card">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-text">{item.explanation}</p>
                <p className="card-text" style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
                  <strong>Example:</strong> {item.example}
                </p>
                <div className="callout-box" style={{ margin: 'auto 0 0', padding: '0.7rem 0.9rem', fontSize: '0.85rem' }}>
                  <strong>Ask Yourself:</strong> {item.question}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* D. Python Interview Questions */}
      {show('python') && (
        <section className="section-block">
          <h2 className="section-heading">
            <Terminal size={20} color="#B69B76" />
            <span>D. Python Interview Questions</span>
          </h2>
          {PYTHON_QUESTIONS.map((item) => (
            <div key={item.title} className="handbook-card" style={{ marginBottom: '1rem' }}>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.explanation}</p>
              <pre className="code-block"><code>{item.code}</code></pre>
              <p style={{ marginBottom: 0, fontSize: '0.88rem' }}>
                <strong>Interview Check:</strong> {item.question}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* E. Programming Questions */}
      {show('coding') && (
        <section className="section-block">
          <h2 className="section-heading">
            <Code size={20} color="#B69B76" />
            <span>E. Beginner-to-Advanced Programming Questions</span>
          </h2>
          {CODING_PROBLEMS.map((prob, idx) => {
            const key = `code-${idx}`;
            const isOpen = activeTab === 'coding' ? openItems[key] !== false : Boolean(openItems[key]);
            return (
              <div key={key} className="qa-item">
                <button type="button" className="qa-header" onClick={() => toggleItem(key)}>
                  <span>{prob.title}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span className="tag">{prob.complexity}</span>
                    {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </div>
                </button>
                {isOpen && (
                  <div className="qa-body">
                    <p><strong>Approach:</strong> {prob.approach}</p>
                    <pre className="code-block"><code>{prob.code}</code></pre>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* F. SQL and DBMS */}
      {show('sql') && (
        <section className="section-block">
          <h2 className="section-heading">
            <Database size={20} color="#B69B76" />
            <span>F. SQL and DBMS</span>
          </h2>
          <div className="card-grid-2">
            {SQL_DBMS_TOPICS.map((topic) => (
              <div key={topic.title} className="handbook-card">
                <h3 className="card-title">{topic.title}</h3>
                <p className="card-text">{topic.explanation}</p>
                <pre className="code-block" style={{ marginTop: 'auto', marginBottom: 0 }}>
                  <code>{topic.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* G. Project Explanation */}
      {show('project') && (
        <section className="section-block">
          <h2 className="section-heading">
            <FolderGit2 size={20} color="#B69B76" />
            <span>G. How to Present a Project During an Interview</span>
          </h2>
          <p>
            Follow this 8-point storytelling framework so your interviewer clearly understands the
            problem, architecture, and your individual engineering contribution.
          </p>
          <div className="table-wrapper">
            <table className="handbook-table">
              <thead>
                <tr>
                  <th style={{ width: '22%' }}>Dimension</th>
                  <th style={{ width: '34%' }}>How to Explain It</th>
                  <th>Example Pitch</th>
                </tr>
              </thead>
              <tbody>
                {PROJECT_EXPLANATION_GUIDE.map((row) => (
                  <tr key={row.step}>
                    <td><strong>{row.step}</strong></td>
                    <td>{row.guide}</td>
                    <td>{row.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
