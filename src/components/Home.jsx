import { chapters } from '../data/chapters.js';
import ProgressBar from './ProgressBar.jsx';

export default function Home({ completedChapters, onSelectChapter }) {
  return (
    <div className="max-w-[1000px] mx-auto px-8 sm:px-12 py-10 sm:py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-primary tracking-tight mb-2">
          LIBERTY DEFINED
        </h1>
        <p className="font-mono text-xs text-text-dim tracking-widest uppercase">
          Ron Paul / 50 Essential Issues
        </p>
      </div>

      {/* Progress - centered */}
      <div className="max-w-sm mx-auto mb-12">
        <ProgressBar completed={completedChapters.length} total={50} />
      </div>

      {/* Chapter Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {chapters.map((ch) => {
          const isComplete = completedChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              onClick={() => onSelectChapter(ch.id)}
              className={`group relative text-left px-4 py-5 min-h-[80px] rounded-lg border transition-all duration-200 hover:border-gold/40 hover:bg-dark-hover ${
                isComplete
                  ? 'bg-gold/5 border-gold/20'
                  : 'bg-dark-card border-dark-border'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-mono text-[10px] text-text-dim tracking-wider">
                  {String(ch.id).padStart(2, '0')}
                </span>
                {isComplete && (
                  <svg className="w-3.5 h-3.5 text-gold" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" />
                  </svg>
                )}
              </div>
              <p className={`text-sm font-heading font-medium leading-snug ${
                isComplete ? 'text-gold' : 'text-text-primary'
              }`}>
                {ch.title}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
