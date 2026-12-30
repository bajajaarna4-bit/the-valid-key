import React from 'react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_META, SOURCES, type SourceId } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';

const ORDERED_SOURCES: SourceId[] = [
  'cert-in-0046',
  'cert-in-0058',
  'delhi-police-ifso',
  'rbi-trend-2025-26',
  'our-analysis',
];

export const ReferencePanel: React.FC = () => {
  const { sourcesDrawerOpen, setSourcesDrawerOpen, activeSourceId } = usePlayback();

  return (
    <AnimatePresence>
      {sourcesDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSourcesDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-[#070b16]/95 p-6 shadow-2xl backdrop-blur-xl"
            aria-label="Sources and References"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-teal-400">
                  Reference Panel
                </p>
                <h2 className="font-display text-xl font-semibold text-white">
                  Verified Sources
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSourcesDrawerOpen(false)}
                className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-slate-600 hover:text-white"
                aria-label="Close references"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
              {ORDERED_SOURCES.map((id) => {
                const src = SOURCES[id];
                const isActive = activeSourceId === id;
                return (
                  <div
                    key={id}
                    className={`rounded-xl border p-4 transition ${
                      isActive
                        ? 'border-teal-400/70 bg-teal-950/25 shadow-[0_0_20px_rgba(20,184,166,0.15)]'
                        : 'border-slate-800/80 bg-slate-900/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                        {src.shortLabel}
                      </span>
                      {isActive && (
                        <span className="rounded bg-teal-500/20 px-1.5 py-0.5 font-mono text-[10px] text-teal-300">
                          SELECTED
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 font-display text-sm font-semibold text-white">
                      {src.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">{src.publisher}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{src.note}</p>
                    {src.url && (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-teal-400 underline-offset-4 hover:text-teal-300 hover:underline"
                      >
                        <span>Open official document</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 border-t border-slate-800 pt-4 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <p>{SITE_META.footerDisclaimer}</p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
