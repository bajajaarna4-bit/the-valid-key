import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { usePlayback } from '../context/PlaybackContext';
import { SourceChip } from './SourceChip';

export const ExploreInspector: React.FC = () => {
  const { mode, inspectedNode, setInspectedNode } = usePlayback();

  if (mode !== 'explore') return null;

  return (
    <AnimatePresence>
      {inspectedNode && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-slate-700/80 bg-[#080d1c]/95 p-4 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              {inspectedNode.badge && (
                <span className="mb-1 inline-block rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  {inspectedNode.badge}
                </span>
              )}
              <h3 className="font-display text-sm font-semibold text-white">
                {inspectedNode.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setInspectedNode(null)}
              className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              aria-label="Close detail"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">{inspectedNode.body}</p>
          {inspectedNode.sourceId && (
            <div className="mt-3">
              <SourceChip sourceId={inspectedNode.sourceId} />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
