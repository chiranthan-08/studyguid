import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { PAGES } from '../data/pagesConfig';

export default function PageNavStrip({ currentPage, position = 'top' }) {
  const navigate = useNavigate();
  const currentIndex = PAGES.findIndex((p) => p.id === currentPage.id);
  const prevPage = currentIndex > 0 ? PAGES[currentIndex - 1] : null;
  const nextPage = currentIndex < PAGES.length - 1 ? PAGES[currentIndex + 1] : null;

  const formattedNum = String(currentPage.num).padStart(2, '0');
  const totalStr = String(PAGES.length).padStart(2, '0');

  return (
    <nav
      className={`page-nav-strip ${position}`}
      aria-label={`${position === 'top' ? 'Top' : 'Bottom'} handbook navigation`}
    >
      <div className="page-meta-group">
        <span className="page-number-badge">
          Page {formattedNum} of {totalStr}
        </span>
        <span className="page-section-label">{currentPage.sectionTitle}</span>
      </div>

      <div className="nav-buttons-group">
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => navigate('/')}
          title="Go to Handbook Home"
        >
          <Home size={14} />
          <span>Home</span>
        </button>

        <button
          type="button"
          className="btn btn-sm"
          onClick={() => {
            if (window.history.length > 1) {
              navigate(-1);
            } else {
              navigate('/');
            }
          }}
          title="Go Back"
        >
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>

        <button
          type="button"
          className="btn btn-sm"
          disabled={!prevPage}
          onClick={() => prevPage && navigate(prevPage.path)}
          title={prevPage ? `Previous: ${prevPage.title}` : 'First page'}
        >
          <ChevronLeft size={14} />
          <span>Previous</span>
        </button>

        <button
          type="button"
          className="btn btn-sm btn-primary"
          disabled={!nextPage}
          onClick={() => nextPage && navigate(nextPage.path)}
          title={nextPage ? `Next: ${nextPage.title}` : 'Last page'}
        >
          <span>Next</span>
          <ChevronRight size={14} />
        </button>
      </div>
    </nav>
  );
}
