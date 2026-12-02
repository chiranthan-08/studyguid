import React from 'react';
import { GraduationCap } from 'lucide-react';
import { VTU_SUBJECTS } from '../data/platformsAndSubjectsData';

export default function VTUSubjectsPage() {
  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 15 · Core Engineering Curriculum</div>
        <h1 className="chapter-title">Important VTU Subjects</h1>
        <p className="chapter-subtitle">
          Every engineering student should build deep conceptual clarity in these 8 foundational
          subjects—not only for university exams, but for technical interviews and real software
          engineering.
        </p>
      </header>

      <section className="section-block">
        <div style={{ display: 'grid', gap: '1.35rem' }}>
          {VTU_SUBJECTS.map((subj) => (
            <div key={subj.name} className="handbook-card">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.7rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div className="card-icon-badge" style={{ marginBottom: 0, width: 38, height: 38 }}>
                    <GraduationCap size={19} />
                  </div>
                  <h2 className="card-title" style={{ marginBottom: 0, fontSize: '1.25rem' }}>
                    {subj.name}
                  </h2>
                </div>
                <span className="tag accent">{subj.code}</span>
              </div>

              <p className="card-text">{subj.intro}</p>

              <div className="card-grid-2" style={{ gap: '1rem' }}>
                <div className="callout-box" style={{ margin: 0 }}>
                  <strong style={{ display: 'block', marginBottom: '0.35rem' }}>Important Concepts</strong>
                  <ul className="handbook-list" style={{ marginBottom: 0, fontSize: '0.87rem' }}>
                    {subj.concepts.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="callout-box" style={{ margin: 0 }}>
                  <strong style={{ display: 'block', marginBottom: '0.35rem' }}>Important Interview Topics</strong>
                  <ul className="handbook-list" style={{ marginBottom: 0, fontSize: '0.87rem' }}>
                    {subj.interviewTopics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{ marginTop: '0.9rem', display: 'grid', gap: '0.45rem', fontSize: '0.9rem' }}>
                <div>
                  <strong>Why It Is Important:</strong> {subj.whyImportant}
                </div>
                <div>
                  <strong>Real-World Applications:</strong> {subj.applications.join(' · ')}
                </div>
                <div>
                  <strong>Recommended Learning Approach:</strong> {subj.approach}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
