import { chapters } from '../data/chapters.js';

export default function Sidebar({ isOpen, onClose, completedChapters, onSelectChapter }) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar panel */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-dark-surface border-r border-dark-border z-50 transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-dark-border">
          <h2 className="font-heading text-sm font-bold text-text-primary tracking-wide">
            CHAPTERS
          </h2>
          <button
            onClick={onClose}
            className="text-text-dim hover:text-text-primary transition-colors w-8 h-8 flex items-center justify-center"
            aria-label="Close sidebar"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100%-65px)] py-2">
          {chapters.map((ch) => {
            const isComplete = completedChapters.includes(ch.id);
            return (
              <button
                key={ch.id}
                onClick={() => {
                  onSelectChapter(ch.id);
                  onClose();
                }}
                className="w-full text-left px-5 py-2.5 flex items-center gap-3 hover:bg-dark-hover transition-colors duration-150"
              >
                <span className="text-text-dim text-[10px] font-mono w-5 text-right shrink-0">
                  {String(ch.id).padStart(2, '0')}
                </span>
                <span className={`text-xs truncate ${isComplete ? 'text-gold' : 'text-text-secondary'}`}>
                  {ch.title}
                </span>
                {isComplete && (
                  <svg className="w-3 h-3 text-gold shrink-0 ml-auto" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
