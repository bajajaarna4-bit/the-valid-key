import React from 'react';
import { BookOpen, CalendarClock, KeyRound } from 'lucide-react';
import { CORE_LINE, SCENE_7_DECISION, SITE_META, SOURCES, type SourceId } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';

interface SceneProps {
  progress: number;
}

const SOURCE_ORDER: SourceId[] = [
  'cert-in-0046',
  'cert-in-0058',
  'delhi-police-ifso',
  'rbi-trend-2025-26',
];

export const Scene7Decision: React.FC<SceneProps> = ({ progress: _progress }) => {
  const { openSource } = usePlayback();

  return (
    <div className="relative mx-auto flex min-h-[82vh] w-full max-w-5xl flex-col justify-center px-4 py-16 sm:px-6">
      <div className="text-center">
        <span className="inline-block rounded-full border border-teal-500/40 bg-teal-950/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-teal-300">
          {SCENE_7_DECISION.roadmapBadge}
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
          “{SCENE_7_DECISION.headline}”
        </h2>
      </div>

      {/* Three-Step Proposed Roadmap */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {SCENE_7_DECISION.roadmap.map((step) => (
          <div
            key={step.horizon}
            className="glass-panel rounded-2xl border-teal-500/35 p-5"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-teal-300">
              <CalendarClock className="h-4 w-4" />
              <span>{step.horizon}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">{step.items}</p>
          </div>
        ))}
      </div>

      {/* Final Line */}
      <div className="mt-8 flex items-center justify-center gap-2.5 rounded-2xl border border-teal-500/40 bg-teal-950/20 px-6 py-4 text-center glow-teal">
        <KeyRound className="h-5 w-5 text-teal-300" />
        <p className="font-display text-xl font-bold text-white sm:text-2xl">
          “{CORE_LINE}”
        </p>
      </div>

      {/* Sources Quick List */}
      <div className="mt-8 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-5">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
          <BookOpen className="h-4 w-4 text-teal-400" />
          <span>Sources</span>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SOURCE_ORDER.map((id) => {
            const src = SOURCES[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => openSource(id)}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-left text-xs text-slate-200 transition hover:border-teal-500/50 hover:text-teal-200"
              >
                <span className="font-medium">{src.shortLabel}</span>
                <span className="font-mono text-[10px] text-teal-400">Inspect →</span>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-center font-mono text-[11px] text-slate-500">
          {SITE_META.footerDisclaimer}
        </p>
      </div>
    </div>
  );
};
