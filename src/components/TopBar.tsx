import React from 'react';
import { BookOpen, Compass, Film, MonitorPlay, X } from 'lucide-react';
import { CHAPTERS, SITE_META } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';

export const TopBar: React.FC = () => {
  const {
    mode,
    setMode,
    presenterMode,
    setPresenterMode,
    setSourcesDrawerOpen,
    currentChapter,
  } = usePlayback();

  const ch = CHAPTERS[currentChapter] ?? CHAPTERS[0];

  if (presenterMode) {
    return (
      <div className="fixed right-4 top-4 z-40 opacity-20 transition-opacity hover:opacity-100">
        <button
          type="button"
          onClick={() => setPresenterMode(false)}
          className="flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200 backdrop-blur"
        >
          <X className="h-3.5 w-3.5" />
          <span>Exit Presenter (Esc)</span>
        </button>
      </div>
    );
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-slate-800/60 bg-[#05070e]/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              ch.phase === 'defence'
                ? 'bg-teal-400 shadow-[0_0_10px_#14b8a6]'
                : 'bg-red-500 shadow-[0_0_10px_#ef4444]'
            }`}
          />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold tracking-wide text-white">
              {SITE_META.title}
            </p>
            <p className="hidden truncate font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:block">
              {ch.index}. {ch.shortTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Mode Switcher */}
          <div className="flex rounded-lg border border-slate-800 bg-slate-900/90 p-0.5">
            <button
              type="button"
              onClick={() => setMode('film')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs transition ${
                mode === 'film'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Film</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('explore')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs transition ${
                mode === 'explore'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Explore</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPresenterMode(true)}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white sm:inline-flex"
            title="Hide controls and advance scene by scene"
          >
            <MonitorPlay className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Presenter</span>
          </button>

          <button
            type="button"
            onClick={() => setSourcesDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-teal-500/50 hover:text-teal-200"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sources</span>
          </button>
        </div>
      </div>
    </header>
  );
};
