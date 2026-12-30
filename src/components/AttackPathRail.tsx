import React from 'react';
import { CHAPTERS } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';

export const AttackPathRail: React.FC = () => {
  const { currentChapter, chapterProgress, seekToChapter, presenterMode } = usePlayback();

  const overallRatio = (currentChapter + chapterProgress) / CHAPTERS.length;
  const isDefence = currentChapter >= 5;

  if (presenterMode) return null;

  return (
    <nav
      aria-label="Attack path progress"
      className="fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center md:flex lg:left-6"
    >
      <div className="relative flex flex-col items-center gap-5 py-2">
        {/* Background track */}
        <div className="absolute bottom-3 top-3 w-[2px] bg-slate-800/80" />

        {/* Glowing progress line */}
        <div
          className={`absolute top-3 w-[2px] transition-colors duration-700 ${
            isDefence
              ? 'bg-teal-400 shadow-[0_0_12px_rgba(20,184,166,0.9)]'
              : 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.9)]'
          }`}
          style={{ height: `calc(${Math.min(100, Math.max(4, overallRatio * 100))}% - 12px)` }}
        />

        {CHAPTERS.map((ch) => {
          const active = ch.index === currentChapter;
          const passed = ch.index < currentChapter;
          const chDefence = ch.phase === 'defence';

          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => seekToChapter(ch.index)}
              className="group relative z-10 flex items-center focus:outline-none"
              aria-label={`Jump to chapter ${ch.index}: ${ch.shortTitle}`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                  active
                    ? chDefence
                      ? 'scale-125 border-teal-300 bg-teal-400 shadow-[0_0_12px_rgba(20,184,166,0.9)]'
                      : 'scale-125 border-red-300 bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.9)]'
                    : passed
                      ? chDefence
                        ? 'border-teal-500/70 bg-teal-500/60'
                        : 'border-red-500/70 bg-red-500/60'
                      : 'border-slate-600 bg-slate-900 group-hover:border-slate-400'
                }`}
              />
              <span className="pointer-events-none absolute left-5 whitespace-nowrap rounded-md border border-slate-800 bg-slate-950/90 px-2 py-0.5 font-mono text-[10px] text-slate-300 opacity-0 transition group-hover:opacity-100">
                {ch.index}. {ch.shortTitle}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
