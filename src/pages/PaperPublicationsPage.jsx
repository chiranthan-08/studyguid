import React, { useState, useEffect } from 'react';
import { BookMarked, Upload, FileText, Trash2, AlertTriangle } from 'lucide-react';

const PAPER_SECTIONS = [
  { title: '1. Identifying a Research Problem', desc: 'Look for measurable limitations in existing projects, datasets, or campus workflows—something specific you can benchmark and improve.' },
  { title: '2. Literature Review', desc: 'Read 10–15 peer-reviewed papers (IEEE, Springer, arXiv, ACM) to understand current methods, datasets, and gaps before designing your solution.' },
  { title: '3. Methodology & System Design', desc: 'Explain your proposed architecture, algorithms, preprocessing steps, and mathematical/logical workflow clearly enough for another researcher to reproduce.' },
  { title: '4. Results & Comparative Analysis', desc: 'Present quantitative metrics (accuracy, latency, F1 score, memory usage) using clean tables and charts compared against baseline methods.' },
  { title: '5. Conclusion & Future Scope', desc: 'Summarize key findings concisely, acknowledge limitations honestly, and propose realistic next research directions.' },
  { title: '6. References & Citations', desc: 'Cite every external dataset, figure, equation, and prior work strictly using IEEE or APA formatting.' },
  { title: '7. Plagiarism Awareness', desc: 'Never copy sentences from papers or AI outputs verbatim. Paraphrase in your own technical voice, cite original authors, and verify similarity scores (<15%).' },
  { title: '8. Conference Presentations', desc: 'Submitting to AICTE-sponsored, IEEE, or university conferences lets you defend your work, receive expert critique, and earn published proceedings.' },
];

export default function PaperPublicationsPage() {
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfName, setPdfName] = useState('');
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setUploadError('');
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setUploadError('Please select a valid PDF (.pdf) file.');
      return;
    }
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    const objectUrl = URL.createObjectURL(file);
    setPdfUrl(objectUrl);
    setPdfName(file.name);
  };

  const clearPdf = () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setPdfUrl(null);
    setPdfName('');
    setUploadError('');
  };

  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 11 · Research &amp; Academic Publishing</div>
        <h1 className="chapter-title">PRESENT YOUR IDEAS. PUBLISH YOUR RESEARCH.</h1>
        <p className="chapter-subtitle">
          Learn what a research paper is, why publishing matters for engineering careers and higher
          studies, and how to turn your innovative student projects into conference publications.
        </p>
      </header>

      {/* What & Why */}
      <section className="section-block">
        <div className="card-grid-2">
          <div className="handbook-card tinted">
            <h2 className="card-title">What is a Research Paper?</h2>
            <p className="card-text" style={{ marginBottom: 0 }}>
              A research paper is a formal, peer-reviewed document presenting an original technical
              study, comparative benchmark, or novel engineering prototype—backed by reproducible
              methodology and verifiable results.
            </p>
          </div>
          <div className="handbook-card tinted">
            <h2 className="card-title">Why Paper Publication Matters</h2>
            <p className="card-text" style={{ marginBottom: 0 }}>
              Publishing demonstrates deep analytical rigor to top product recruiters, boosts Master’s
              / MS / PhD admissions, and trains you to evaluate engineering claims with evidence.
            </p>
          </div>
        </div>

        <div className="callout-box highlight">
          <strong>Turn Your Projects Into Publications:</strong> Your final-year major project or
          innovative hackathon solution doesn’t have to end after demo day! If you benchmark your
          model, measure performance gains, and document your architecture rigorously, you can
          submit it to student symposiums or IEEE/AICTE-sponsored international conferences.
        </div>
      </section>

      {/* Anatomy */}
      <section className="section-block">
        <h2 className="section-heading">
          <BookMarked size={20} color="#B69B76" />
          <span>Structure &amp; Ethics of a Research Paper</span>
        </h2>
        <div className="card-grid-2">
          {PAPER_SECTIONS.map((sec) => (
            <div key={sec.title} className="handbook-card">
              <h3 className="card-title">{sec.title}</h3>
              <p className="card-text" style={{ marginBottom: 0 }}>{sec.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dedicated MY RESEARCH PAPER Viewer */}
      <section className="section-block">
        <h2 className="section-heading">
          <FileText size={20} color="#B69B76" />
          <span>MY RESEARCH PAPER</span>
        </h2>

        <div className="handbook-card tinted">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div className="card-icon-badge" style={{ marginBottom: 0 }}>
                <FileText size={22} />
              </div>
              <div>
                <h3 className="card-title" style={{ marginBottom: '0.15rem' }}>MY RESEARCH PAPER</h3>
                <p style={{ marginBottom: 0, fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
                  {pdfName ? `Loaded Document: ${pdfName}` : 'I will provide my research paper PDF later.'}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <label className="btn btn-sm btn-primary" style={{ cursor: 'pointer' }}>
                <Upload size={14} />
                <span>{pdfUrl ? 'Replace PDF' : 'Upload Research Paper PDF'}</span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
              </label>

              {pdfUrl && (
                <button type="button" className="btn btn-sm" onClick={clearPdf}>
                  <Trash2 size={14} />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>

          {uploadError && (
            <div className="callout-box" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderLeftColor: '#9E4735' }}>
              <AlertTriangle size={16} color="#9E4735" />
              <span>{uploadError}</span>
            </div>
          )}

          {pdfUrl ? (
            <div style={{ border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-md)', overflow: 'hidden', backgroundColor: '#FFFFFF' }}>
              <iframe
                src={pdfUrl}
                title="Research Paper PDF Viewer"
                style={{ width: '100%', height: '560px', border: 'none', display: 'block' }}
              />
            </div>
          ) : (
            <div
              style={{
                border: '2px dashed var(--border-strong)',
                borderRadius: 'var(--radius-md)',
                padding: '2.25rem 1.25rem',
                textAlign: 'center',
                backgroundColor: 'var(--bg-white)',
              }}
            >
              <FileText size={34} color="#B69B76" style={{ marginBottom: '0.6rem' }} />
              <div style={{ fontWeight: 600, color: 'var(--color-dark-brown)', marginBottom: '0.35rem' }}>
                No Research Paper PDF Uploaded Yet
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', maxWidth: '50ch', margin: '0 auto' }}>
                I will provide my research paper PDF later. When ready, click{' '}
                <strong>Upload Research Paper PDF</strong> above to view and read the document
                directly inside this handbook page.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
