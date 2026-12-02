import React, { useState } from 'react';
import { Calculator, AlertCircle, Plus, Trash2 } from 'lucide-react';

export default function CgpaSgpaPage() {
  const [courses, setCourses] = useState([
    { id: 1, name: 'Core Subject 1', credits: 4, gradePoint: 9 },
    { id: 2, name: 'Core Subject 2', credits: 4, gradePoint: 8 },
    { id: 3, name: 'Lab / Mini Project', credits: 2, gradePoint: 10 },
  ]);
  const [semesters, setSemesters] = useState([
    { id: 1, label: 'Sem 1', sgpa: 7.8, credits: 20 },
    { id: 2, label: 'Sem 2', sgpa: 8.1, credits: 20 },
  ]);

  const totalCredits = courses.reduce((acc, c) => acc + (Number(c.credits) || 0), 0);
  const totalWeighted = courses.reduce(
    (acc, c) => acc + (Number(c.credits) || 0) * (Number(c.gradePoint) || 0),
    0
  );
  const sgpa = totalCredits > 0 ? (totalWeighted / totalCredits).toFixed(2) : '0.00';

  const cgpaCredits = semesters.reduce((acc, s) => acc + (Number(s.credits) || 0), 0);
  const cgpaWeighted = semesters.reduce(
    (acc, s) => acc + (Number(s.credits) || 0) * (Number(s.sgpa) || 0),
    0
  );
  const cgpa = cgpaCredits > 0 ? (cgpaWeighted / cgpaCredits).toFixed(2) : '0.00';

  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 16 · Academic Excellence</div>
        <h1 className="chapter-title">CGPA and SGPA</h1>
        <p className="chapter-subtitle">
          Understand how university grades are calculated, why academic consistency unlocks
          placement shortlists, and how to balance GPA with hands-on projects.
        </p>
      </header>

      {/* Prominent GPA Message */}
      <div className="callout-box dark" style={{ textAlign: 'center', padding: '1.6rem' }}>
        <AlertCircle size={26} color="#B69B76" style={{ marginBottom: '0.45rem' }} />
        <h2 style={{ fontSize: '1.35rem', letterSpacing: '0.03em', marginBottom: '0.4rem' }}>
          &ldquo;DON&apos;T NEGLECT YOUR GPA. YOUR ACADEMIC PERFORMANCE MATTERS!&rdquo;
        </h2>
        <p style={{ marginBottom: 0, opacity: 0.9, fontSize: '0.92rem' }}>
          Consistent academic focus keeps every campus drive, scholarship, and higher-education
          door wide open.
        </p>
      </div>

      {/* Definitions & Differences */}
      <section className="section-block">
        <div className="card-grid-2">
          <div className="handbook-card tinted">
            <h2 className="card-title">SGPA – Semester Grade Point Average</h2>
            <p className="card-text">
              Measures your academic performance in a <strong>single semester</strong>, weighted by
              the credit value of each subject in that semester.
            </p>
            <div className="code-block" style={{ marginBottom: 0 }}>
              SGPA = Σ (Course Credits × Grade Point) / Σ (Course Credits)
            </div>
          </div>

          <div className="handbook-card tinted">
            <h2 className="card-title">CGPA – Cumulative Grade Point Average</h2>
            <p className="card-text">
              Measures your <strong>overall academic performance</strong> across all completed
              semesters up to the current point in your degree.
            </p>
            <div className="code-block" style={{ marginBottom: 0 }}>
              CGPA = Σ (Semester Credits × SGPA) / Σ (Total Credits)
            </div>
          </div>
        </div>
      </section>

      {/* Why GPA Matters */}
      <section className="section-block">
        <h2 className="section-heading">Why Academic Performance Matters During Placements</h2>
        <div className="card-grid">
          <div className="handbook-card">
            <h3 className="card-title">Eligibility Cutoffs</h3>
            <p className="card-text" style={{ marginBottom: 0 }}>
              Many campus recruiters apply initial shortlisting thresholds (commonly 6.5, 7.0, or
              7.5+ CGPA with zero active backlogs) before reviewing resumes or coding scores.
            </p>
          </div>
          <div className="handbook-card">
            <h3 className="card-title">Consistency Signal</h3>
            <p className="card-text" style={{ marginBottom: 0 }}>
              A steady or upward GPA trajectory signals reliability, time management, and work ethic
              even during heavy project semesters.
            </p>
          </div>
          <div className="handbook-card">
            <h3 className="card-title">Balancing Academics &amp; Skills</h3>
            <p className="card-text" style={{ marginBottom: 0 }}>
              Attend core lectures attentively, start lab records early, and maintain a healthy
              7.5+–8.5+ CGPA while dedicating evenings/weekends to projects, DSA, and hackathons.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="section-block">
        <h2 className="section-heading">
          <Calculator size={20} color="#B69B76" />
          <span>Interactive SGPA &amp; CGPA Calculator</span>
        </h2>

        <div className="card-grid-2">
          {/* SGPA Calc */}
          <div className="handbook-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <h3 className="card-title" style={{ marginBottom: 0 }}>Quick SGPA Estimator</h3>
              <span className="tag accent">SGPA: {sgpa}</span>
            </div>
            <div style={{ display: 'grid', gap: '0.5rem', marginBottom: '0.75rem' }}>
              {courses.map((c) => (
                <div key={c.id} style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.7fr 0.8fr auto', gap: '0.4rem', alignItems: 'center' }}>
                  <input
                    className="input"
                    value={c.name}
                    onChange={(e) =>
                      setCourses((prev) => prev.map((x) => (x.id === c.id ? { ...x, name: e.target.value } : x)))
                    }
                    placeholder="Subject"
                  />
                  <input
                    className="input"
                    type="number"
                    min="1"
                    max="10"
                    value={c.credits}
                    onChange={(e) =>
                      setCourses((prev) => prev.map((x) => (x.id === c.id ? { ...x, credits: e.target.value } : x)))
                    }
                    title="Credits"
                  />
                  <input
                    className="input"
                    type="number"
                    min="0"
                    max="10"
                    step="1"
                    value={c.gradePoint}
                    onChange={(e) =>
                      setCourses((prev) => prev.map((x) => (x.id === c.id ? { ...x, gradePoint: e.target.value } : x)))
                    }
                    title="Grade Point (0-10)"
                  />
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setCourses((prev) => prev.filter((x) => x.id !== c.id))}
                    aria-label="Remove subject"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() =>
                setCourses((prev) => [
                  ...prev,
                  { id: Date.now(), name: `Subject ${prev.length + 1}`, credits: 3, gradePoint: 8 },
                ])
              }
            >
              <Plus size={13} />
              <span>Add Subject</span>
            </button>
          </div>

          {/* CGPA Calc */}
          <div className="handbook-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <h3 className="card-title" style={{ marginBottom: 0 }}>Quick CGPA Estimator</h3>
              <span className="tag accent">CGPA: {cgpa}</span>
            </div>
            <div style={{ display: 'grid', gap: '0.5rem', marginBottom: '0.75rem' }}>
              {semesters.map((s) => (
                <div key={s.id} style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr 0.8fr auto', gap: '0.4rem', alignItems: 'center' }}>
                  <input
                    className="input"
                    value={s.label}
                    onChange={(e) =>
                      setSemesters((prev) => prev.map((x) => (x.id === s.id ? { ...x, label: e.target.value } : x)))
                    }
                    placeholder="Semester"
                  />
                  <input
                    className="input"
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    value={s.sgpa}
                    onChange={(e) =>
                      setSemesters((prev) => prev.map((x) => (x.id === s.id ? { ...x, sgpa: e.target.value } : x)))
                    }
                    title="SGPA"
                  />
                  <input
                    className="input"
                    type="number"
                    min="1"
                    max="40"
                    value={s.credits}
                    onChange={(e) =>
                      setSemesters((prev) => prev.map((x) => (x.id === s.id ? { ...x, credits: e.target.value } : x)))
                    }
                    title="Semester Credits"
                  />
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setSemesters((prev) => prev.filter((x) => x.id !== s.id))}
                    aria-label="Remove semester"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() =>
                setSemesters((prev) => [
                  ...prev,
                  { id: Date.now(), label: `Sem ${prev.length + 1}`, sgpa: 8.0, credits: 20 },
                ])
              }
            >
              <Plus size={13} />
              <span>Add Semester</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
