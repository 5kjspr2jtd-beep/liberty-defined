import { chapters } from '../data/chapters.js';
import QuoteCard from './QuoteCard.jsx';
import ConstitutionRef from './ConstitutionRef.jsx';
import Quiz from './Quiz.jsx';

export default function ChapterView({
  chapterId,
  completedChapters,
  onComplete,
  onNavigate,
  onGoHome,
}) {
  const chapter = chapters.find((c) => c.id === chapterId);
  if (!chapter) return null;

  const isCompleted = completedChapters.includes(chapterId);
  const hasPrev = chapterId > 1;
  const hasNext = chapterId < 50;

  const handleQuizComplete = (score, total) => {
    onComplete(chapterId);
  };

  return (
    <div className="max-w-[800px] mx-auto px-8 sm:px-12 py-12">
      {/* Top nav */}
      <div className="flex items-center justify-between mb-10">
        <button
          onClick={onGoHome}
          className="text-text-dim hover:text-text-primary transition-colors font-mono text-xs tracking-wider flex items-center gap-2"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10 12L6 8l4-4" />
          </svg>
          HOME
        </button>
        <span className="font-mono text-xs text-text-dim">
          {String(chapterId).padStart(2, '0')}{' '}
          <span className="text-dark-border">/</span> 50
        </span>
      </div>

      {/* Chapter header */}
      <div className="mb-12">
        <span className="font-mono text-gold text-[11px] tracking-widest block mb-3">
          CHAPTER {String(chapterId).padStart(2, '0')}
        </span>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-text-primary mb-1">
          {chapter.title}
        </h1>
        {isCompleted && (
          <span className="inline-flex items-center gap-1.5 text-gold text-[10px] font-mono tracking-widest mt-3">
            <svg className="w-3 h-3" viewBox="0 0 16 16" fill="currentColor">
              <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" />
            </svg>
            COMPLETED
          </span>
        )}
      </div>

      {/* Section 1: Summary */}
      <section className="mb-12">
        <SectionLabel>Summary</SectionLabel>
        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <p className="text-text-primary text-[15px] leading-relaxed font-body">
            {chapter.summary}
          </p>
        </div>
      </section>

      {/* Section 2: Key Quotes */}
      <section className="mb-12">
        <SectionLabel>Key Ideas</SectionLabel>
        {chapter.quotes.map((q, i) => (
          <QuoteCard key={i} quote={q} />
        ))}
      </section>

      {/* Section 3: Constitutional References */}
      <section className="mb-12">
        <SectionLabel>Constitutional References</SectionLabel>
        {chapter.constitutionalRefs.map((r, i) => (
          <ConstitutionRef key={i} data={r} />
        ))}
      </section>

      {/* Section 4: Quiz */}
      <section className="mb-12">
        <SectionLabel>Quiz</SectionLabel>
        <Quiz
          questions={chapter.quiz}
          chapterId={chapterId}
          onComplete={handleQuizComplete}
        />
      </section>

      {/* Bottom nav */}
      <div className="flex justify-between items-center pt-8 border-t border-dark-border">
        {hasPrev ? (
          <button
            onClick={() => onNavigate(chapterId - 1)}
            className="text-text-dim hover:text-gold transition-colors font-mono text-xs flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 12L6 8l4-4" />
            </svg>
            PREV
          </button>
        ) : (
          <div />
        )}
        {hasNext ? (
          <button
            onClick={() => onNavigate(chapterId + 1)}
            className="text-text-dim hover:text-gold transition-colors font-mono text-xs flex items-center gap-2"
          >
            NEXT
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 4l4 4-4 4" />
            </svg>
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <h2 className="font-heading text-[11px] font-bold text-text-dim tracking-widest uppercase mb-6 flex items-center gap-4">
      <span className="h-px flex-1 bg-dark-border" />
      {children}
      <span className="h-px flex-1 bg-dark-border" />
    </h2>
  );
}
