import { useState, useEffect } from 'react';
import Home from './Home.jsx';
import ChapterView from './ChapterView.jsx';
import Sidebar from './Sidebar.jsx';

const STORAGE_KEY = 'liberty-defined-completed';

function loadCompleted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCompleted(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export default function App() {
  const [view, setView] = useState('home'); // 'home' | 'chapter'
  const [chapterId, setChapterId] = useState(null);
  const [completedChapters, setCompletedChapters] = useState(loadCompleted);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    saveCompleted(completedChapters);
  }, [completedChapters]);

  const goHome = () => {
    setView('home');
    setChapterId(null);
    window.scrollTo(0, 0);
  };

  const goToChapter = (id) => {
    setChapterId(id);
    setView('chapter');
    window.scrollTo(0, 0);
  };

  const markComplete = (id) => {
    setCompletedChapters((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Top bar */}
      <header className="sticky top-0 z-30 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-text-dim hover:text-text-primary transition-colors w-8 h-8 flex items-center justify-center"
            aria-label="Open menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 5h12M3 9h12M3 13h12" />
            </svg>
          </button>

          <button
            onClick={goHome}
            className="font-heading text-xs font-bold text-text-primary tracking-widest"
          >
            LIBERTY DEFINED
          </button>

          <div className="w-8" />
        </div>
      </header>

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        completedChapters={completedChapters}
        onSelectChapter={goToChapter}
      />

      {/* Main content */}
      <main>
        {view === 'home' && (
          <Home
            completedChapters={completedChapters}
            onSelectChapter={goToChapter}
          />
        )}
        {view === 'chapter' && chapterId && (
          <ChapterView
            chapterId={chapterId}
            completedChapters={completedChapters}
            onComplete={markComplete}
            onNavigate={goToChapter}
            onGoHome={goHome}
          />
        )}
      </main>
    </div>
  );
}
